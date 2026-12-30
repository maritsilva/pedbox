/**
 * Motor local de Pressão Arterial Pediátrica (baseado nos modelos oficiais AAP 2017 e NIH 2004).
 * - AAP 2017 (Flynn et al., Pediatrics 2017; Rosner et al. 2008): regressão quantílica P1–P99
 *   com splines cúbicos restritos em idade, estatura e interação idade × estatura (2–18 anos).
 * - NIH Fourth Report 2004 (NHLBI, Pediatrics 2004): regressão polinomial de 4ª ordem com escore Z (1–18 anos).
 */

import { BP_2017_DATA, BP_2004_DATA } from './anthroBpData.js';
import { ANTHRO_DATA_CORE } from './anthroDataCore.js';
import {
  normalCDF,
  normalInvCDF,
  valueFromZ,
  evaluateSingleMeasure,
  computeExactAge,
} from './anthroEngine.js';

export const BP_STANDARDS = [
  {
    id: 'aap2017',
    label: 'AAP 2017 (Recomendada · 2–18 anos)',
    shortLabel: 'AAP 2017',
    minAge: 2,
    maxAge: 18,
    heightRef: 'cdc',
    hasZScore: false,
    source: 'Flynn JT et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics. 2017;140(3):e20171904 (regressão quantílica P1–P99 de Rosner et al. com estatura CDC 2000).',
  },
  {
    id: 'nih2004',
    label: 'NIH Fourth Report 2004 (1–18 anos · com Escore Z)',
    shortLabel: 'NIH 2004',
    minAge: 1,
    maxAge: 18,
    heightRef: 'who',
    hasZScore: true,
    source: 'National High Blood Pressure Education Program Working Group (Fourth Report). Pediatrics. 2004;114(2 Suppl 2):555–576 (regressão polinomial de 4ª ordem com estatura OMS).',
  },
];

export function getBpStandardMeta(standardId) {
  return BP_STANDARDS.find(s => s.id === standardId) || BP_STANDARDS[0];
}

function pos3(v) {
  return v > 0 ? v * v * v : 0;
}

function rcsBasis(x, k, scale) {
  const d43 = k[4] - k[3];
  const out = [0, 0, 0];
  for (let j = 0; j < 3; j++) {
    const val =
      pos3(x - k[j]) -
      (pos3(x - k[3]) * (k[4] - k[j])) / d43 +
      (pos3(x - k[4]) * (k[3] - k[j])) / d43;
    out[j] = val / scale;
  }
  return out;
}

/** Lookup height in cm for a given reference ('cdc'|'who'), sex, ageMonths, and height Z-score */
export function heightCmFromZ(heightRef, sex, ageMonths, zHeight) {
  const segs = ANTHRO_DATA_CORE[heightRef]?.[sex]?.height;
  if (!segs || !segs.length) return null;
  let seg = segs[0];
  if (segs.length > 1) {
    const boundary = segs[0][segs[0].length - 1][0];
    seg = ageMonths < boundary - 1e-6 ? segs[0] : segs[1];
  }
  const first = seg[0][0];
  const last = seg[seg.length - 1][0];
  const clamped = Math.max(first, Math.min(last, ageMonths));

  let r0 = seg[0];
  let r1 = seg[seg.length - 1];
  for (let i = 0; i < seg.length - 1; i++) {
    if (clamped >= seg[i][0] && clamped <= seg[i + 1][0]) {
      r0 = seg[i];
      r1 = seg[i + 1];
      break;
    }
  }
  const frac = r1[0] === r0[0] ? 0 : (clamped - r0[0]) / (r1[0] - r0[0]);
  const L = r0[1] + frac * (r1[1] - r0[1]);
  const M = r0[2] + frac * (r1[2] - r0[2]);
  const S = r0[3] + frac * (r1[3] - r0[3]);
  return valueFromZ(zHeight, L, M, S);
}

/**
 * Evaluate AAP 2017 BP value (mmHg) at an integer centile (1..99)
 * using Rosner's restricted cubic spline quantile regression.
 */
export function evalBp2017AtCentile(sex, kind, centile, ageYears, heightCm) {
  const idx = Math.max(0, Math.min(98, Math.round(centile) - 1));
  const coefs = BP_2017_DATA[sex]?.[kind]?.[idx];
  const knots = BP_2017_DATA.knots[sex];
  if (!coefs || !knots) return null;

  const [b0, ba1, ba2, ba3, ba4, b1, b2, b3, b4, bb1, bb2, bb3, bb4] = coefs;
  const [a2, a3, a4] = rcsBasis(ageYears, knots.ta, 100);
  const [h2, h3, h4] = rcsBasis(heightCm, knots.t, 100);
  const w = (ageYears - 10) * (heightCm - 150);
  const [w2, w3, w4] = rcsBasis(w, knots.tb, 10000);

  return (
    b0 +
    ba1 * ageYears +
    ba2 * a2 +
    ba3 * a3 +
    ba4 * a4 +
    b1 * heightCm +
    b2 * h2 +
    b3 * h3 +
    b4 * h4 +
    bb1 * w +
    bb2 * w2 +
    bb3 * w3 +
    bb4 * w4
  );
}

/**
 * Compute exact AAP 2017 percentile (1..99) and reference thresholds (P5, P50, P90, P95, P95+12, P99)
 */
export function evalBp2017(sex, kind, ageYears, heightCm, measuredBp) {
  const vals = new Array(99);
  for (let c = 1; c <= 99; c++) {
    vals[c - 1] = evalBp2017AtCentile(sex, kind, c, ageYears, heightCm);
  }

  const ref = {
    p5: Math.round(vals[4]),
    p50: Math.round(vals[49]),
    p90: Math.round(vals[89]),
    p95: Math.round(vals[94]),
    p95plus12: Math.round(vals[94]) + 12,
    p99: Math.round(vals[98]),
    p90Exact: vals[89],
    p95Exact: vals[94],
  };

  let percentile = null;
  let percentileLabel = '—';
  if (Number.isFinite(measuredBp) && measuredBp > 0) {
    if (measuredBp <= vals[0]) {
      percentile = 0.5;
      percentileLabel = '< P1';
    } else if (measuredBp >= vals[98]) {
      percentile = 99.5;
      percentileLabel = '> P99';
    } else {
      // Find upper bracket cleanly (handling rare minor non-monotonicity in quantile splines)
      let found = null;
      for (let i = 0; i < 98; i++) {
        if (measuredBp >= vals[i] && measuredBp <= vals[i + 1]) {
          const span = vals[i + 1] - vals[i];
          const frac = span > 0 ? (measuredBp - vals[i]) / span : 0.5;
          found = i + 1 + frac;
          break;
        }
      }
      if (found == null) {
        // Fallback: closest centile
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < 99; i++) {
          const d = Math.abs(vals[i] - measuredBp);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        found = bestIdx + 1;
      }
      percentile = Math.round(found * 10) / 10;
      percentileLabel = `P${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(percentile)}`;
    }
  }

  return { percentile, percentileLabel, z: null, ref };
}

/**
 * Evaluate NIH Fourth Report 2004 (ages 1–18y, exact Z-score + percentile)
 */
export function evalBp2004(sex, kind, ageYears, zHeight, measuredBp) {
  const p = BP_2004_DATA[sex]?.[kind];
  if (!p) return null;
  const dy = ageYears - 10;
  const zH = Math.max(-3.09, Math.min(3.09, zHeight));
  const mu =
    p.alpha +
    p.beta[0] * dy +
    p.beta[1] * dy ** 2 +
    p.beta[2] * dy ** 3 +
    p.beta[3] * dy ** 4 +
    p.gamma[0] * zH +
    p.gamma[1] * zH ** 2 +
    p.gamma[2] * zH ** 3 +
    p.gamma[3] * zH ** 4;

  const valAtP = pct => mu + normalInvCDF(pct / 100) * p.sigma;
  const p95Exact = valAtP(95);
  const p90Exact = valAtP(90);
  const ref = {
    p5: Math.round(valAtP(5)),
    p50: Math.round(mu),
    p90: Math.round(p90Exact),
    p95: Math.round(p95Exact),
    p95plus12: Math.round(p95Exact) + 12,
    p99: Math.round(valAtP(99)),
    p90Exact,
    p95Exact,
  };

  let z = null;
  let percentile = null;
  let percentileLabel = '—';
  if (Number.isFinite(measuredBp) && measuredBp > 0) {
    z = (measuredBp - mu) / p.sigma;
    percentile = Math.round(normalCDF(z) * 1000) / 10;
    if (percentile < 0.1) percentileLabel = '< P0,1';
    else if (percentile > 99.9) percentileLabel = '> P99,9';
    else percentileLabel = `P${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(percentile)}`;
  }

  return { percentile, percentileLabel, z, ref };
}

/**
 * Classificação Clínica de PA Pediátrica (AAP 2017 / SBP)
 */
export function classifyPediatricBP({ ageYears, sys, dias, sysRes, diasRes }) {
  const isChild = ageYears < 13;
  const sysP90 = sysRes?.ref?.p90 ?? 999;
  const sysP95 = sysRes?.ref?.p95 ?? 999;
  const diasP90 = diasRes?.ref?.p90 ?? 999;
  const diasP95 = diasRes?.ref?.p95 ?? 999;

  if (isChild) {
    // Stage 2: >= P95 + 12 mmHg OR >= 140/90 (whichever is lower)
    if (sys >= sysP95 + 12 || dias >= diasP95 + 12 || sys >= 140 || dias >= 90) {
      return {
        level: 'stage2',
        label: 'Hipertensão Estágio 2',
        tone: 'rose',
        badge: 'bg-rose-50 text-rose-800 border-rose-300',
        summary: 'PA ≥ P95 + 12 mmHg ou ≥ 140/90 mmHg.',
        conduta:
          'Confirmar por método auscultatório com manguito adequado. Se assintomático: reavaliar em até 1 semana (ou encaminhar para nefrologia/cardiologia pediátrica). Se sintomático (cefaleia intensa, alterações visuais, convulsão, dor torácica ou PA > 30 mmHg acima do P95): atendimento de urgência imediato. Investigar causas secundárias e lesão de órgão-alvo.',
      };
    }
    // Stage 1: >= P95 to < P95 + 12 mmHg OR 130/80 to 139/89 (whichever is lower)
    if (sys >= sysP95 || dias >= diasP95 || sys >= 130 || dias >= 80) {
      return {
        level: 'stage1',
        label: 'Hipertensão Estágio 1',
        tone: 'orange',
        badge: 'bg-orange-50 text-orange-800 border-orange-300',
        summary: 'PA entre P95 e P95 + 11 mmHg ou 130–139 / 80–89 mmHg.',
        conduta:
          'Repetir por método auscultatório em 1 a 2 semanas (se assintomático). Persistindo elevada em 3 consultas distintas, confirmar diagnóstico de hipertensão, solicitar MAPA (em ≥ 5 anos), exames básicos de rastreio e instituir mudanças de estilo de vida; considerar terapia farmacológica conforme diretriz AAP/SBP.',
      };
    }
    // Elevated BP: >= P90 to < P95 OR 120/80 to < P95 (whichever is lower)
    if (sys >= sysP90 || dias >= diasP90 || sys >= 120) {
      return {
        level: 'elevated',
        label: 'Pressão Arterial Elevada',
        tone: 'amber',
        badge: 'bg-amber-50 text-amber-800 border-amber-300',
        summary: 'PA entre P90 e < P95 (ou 120–129 / < 80 mmHg).',
        conduta:
          'Orientar mudanças de estilo de vida (redução de sódio e ultraprocessados, alimentação DASH/in natura, atividade física diária, controle ponderal) e reavaliar a PA por método auscultatório em 6 meses. Se persistir após 1 ano, considerar MAPA.',
      };
    }
    return {
      level: 'normal',
      label: 'Pressão Arterial Normal',
      tone: 'emerald',
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      summary: 'PA < P90 para sexo, idade e estatura (e < 120/80 mmHg).',
      conduta:
        'Valores dentro da normalidade. Manter aferição anual de rotina na puericultura (a partir dos 3 anos, ou em todas as consultas se houver fatores de risco como obesidade, nefropatia, cardiopatia ou prematuridade).',
    };
  }

  // Adolescents >= 13 years (AAP 2017 / ACC-AHA simplified adult-aligned cutoffs)
  if (sys >= 140 || dias >= 90) {
    return {
      level: 'stage2',
      label: 'Hipertensão Estágio 2',
      tone: 'rose',
      badge: 'bg-rose-50 text-rose-800 border-rose-300',
      summary: 'Adolescente ≥ 13 anos com PA ≥ 140/90 mmHg.',
      conduta:
        'Confirmar por método auscultatório. Se assintomático, reavaliar em até 1 semana e encaminhar para avaliação especializada com investigação de hipertensão secundária, ecocardiograma e MAPA. Se sintomático, avaliação de urgência imediata.',
    };
  }
  if (sys >= 130 || dias >= 80) {
    return {
      level: 'stage1',
      label: 'Hipertensão Estágio 1',
      tone: 'orange',
      badge: 'bg-orange-50 text-orange-800 border-orange-300',
      summary: 'Adolescente ≥ 13 anos com PA 130–139 / 80–89 mmHg.',
      conduta:
        'Reavaliar por método auscultatório em 1 a 2 semanas. Se confirmada em 3 ocasiões distintas, iniciar plano estruturado de mudanças de estilo de vida, solicitar MAPA e avaliar necessidade de tratamento medicamentoso após 3–6 meses ou precocemente se comorbidades/lesão de órgão-alvo.',
    };
  }
  if (sys >= 120) {
    return {
      level: 'elevated',
      label: 'Pressão Arterial Elevada',
      tone: 'amber',
      badge: 'bg-amber-50 text-amber-800 border-amber-300',
      summary: 'Adolescente ≥ 13 anos com PA 120–129 / < 80 mmHg.',
      conduta:
        'Reforçar hábitos saudáveis (dieta rica em frutas/verduras, restrição de sódio, ≥ 60 min/dia de atividade física, higiene do sono) e reavaliar a PA em 6 meses.',
    };
  }
  return {
    level: 'normal',
    label: 'Pressão Arterial Normal',
    tone: 'emerald',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    summary: 'Adolescente ≥ 13 anos com PA < 120/80 mmHg.',
    conduta: 'Pressão arterial normal. Manter aferição anual nas consultas de rotina do adolescente.',
  };
}

/**
 * Evaluate a complete Blood Pressure assessment (matching AnthroCalc BP2017 & BP2004).
 */
export function evaluateBloodPressure({
  standardId = 'aap2017',
  sex = 'M',
  birthDate,
  measureDate,
  ageYearsDirect = null,
  heightCm = null,
  heightPercentileDirect = null,
  systolic,
  diastolic,
}) {
  const std = getBpStandardMeta(standardId);
  let ageYears;
  let ageMonths;

  if (Number.isFinite(ageYearsDirect)) {
    ageYears = ageYearsDirect;
    ageMonths = ageYearsDirect * 12;
  } else {
    const exact = computeExactAge({ birthDate, measureDate });
    ageYears = exact.chronologicalYears;
    ageMonths = exact.chronologicalMonths;
  }

  if (ageYears < std.minAge - 1e-4 || ageYears > std.maxAge + 1e-4) {
    if (standardId === 'aap2017' && ageYears >= 1 && ageYears < 2) {
      throw new Error('O modelo de regressão quantílica AAP 2017 cobre 2 a 18 anos. Para crianças de 1 a 2 anos, selecione a referência NIH 2004 (1–18 anos).');
    }
    throw new Error(`A referência ${std.shortLabel} aceita idades entre ${std.minAge} e ${std.maxAge} anos.`);
  }

  let resolvedHeightCm = null;
  let heightPercentile = null;
  let heightZ = null;

  if (Number.isFinite(heightCm) && heightCm > 0) {
    if (heightCm < 50 || heightCm > 230) {
      throw new Error('Informe uma estatura válida entre 50 e 230 cm.');
    }
    const hRes = evaluateSingleMeasure({
      referenceId: std.heightRef,
      sex,
      measure: 'height',
      axisValue: ageMonths,
      value: heightCm,
    });
    if (hRes.z == null) {
      throw new Error('Não foi possível calcular o percentil de estatura para esta idade.');
    }
    if (hRes.z < -3.09 || hRes.z > 3.09) {
      throw new Error('A estatura informada está fora da faixa de 0,1% a 99,9% (|Z| ≤ 3,09) suportada pelo modelo de PA.');
    }
    resolvedHeightCm = heightCm;
    heightZ = hRes.z;
    heightPercentile = hRes.percentile;
  } else if (Number.isFinite(heightPercentileDirect)) {
    if (heightPercentileDirect < 0.1 || heightPercentileDirect > 99.9) {
      throw new Error('Informe um percentil de estatura entre 0,1 e 99,9.');
    }
    heightPercentile = heightPercentileDirect;
    heightZ = normalInvCDF(heightPercentileDirect / 100);
    resolvedHeightCm = heightCmFromZ(std.heightRef, sex, ageMonths, heightZ);
  } else {
    throw new Error('Informe a estatura em cm ou o percentil de estatura do paciente.');
  }

  if (!Number.isFinite(systolic) || systolic < 40 || systolic > 260) {
    throw new Error('Informe uma PA sistólica válida entre 40 e 260 mmHg.');
  }
  if (!Number.isFinite(diastolic) || diastolic < 20 || diastolic > 180) {
    throw new Error('Informe uma PA diastólica válida entre 20 e 180 mmHg.');
  }
  if (diastolic >= systolic) {
    throw new Error('A PA diastólica deve ser menor que a PA sistólica.');
  }

  const sysRes =
    standardId === 'aap2017'
      ? evalBp2017(sex, 'sys', ageYears, resolvedHeightCm, systolic)
      : evalBp2004(sex, 'sys', ageYears, heightZ, systolic);

  const diasRes =
    standardId === 'aap2017'
      ? evalBp2017(sex, 'dias', ageYears, resolvedHeightCm, diastolic)
      : evalBp2004(sex, 'dias', ageYears, heightZ, diastolic);

  const category = classifyPediatricBP({
    ageYears,
    sys: systolic,
    dias: diastolic,
    sysRes,
    diasRes,
  });

  const map = Math.round((diastolic + (systolic - diastolic) / 3) * 10) / 10;
  const pulsePressure = Math.round((systolic - diastolic) * 10) / 10;

  return {
    standardId,
    standardMeta: std,
    sex,
    ageYears,
    ageMonths,
    heightCm: resolvedHeightCm,
    heightPercentile,
    heightZ,
    systolic,
    diastolic,
    map,
    pulsePressure,
    sysRes,
    diasRes,
    category,
  };
}

/**
 * Generate smooth unified BP reference curve (P50, P90, P95, Stage 2 = P95+12) across age
 * at the patient's fixed height percentile (or P50 height by default).
 */
export function generateAnthroBPCurve({
  standardId = 'aap2017',
  kind = 'sys',
  sex = 'M',
  heightPercentile = 50,
  patientAge = null,
  patientValue = null,
}) {
  const std = getBpStandardMeta(standardId);
  const clampedP = Math.max(0.1, Math.min(99.9, heightPercentile || 50));
  const zH = normalInvCDF(clampedP / 100);

  const ages = [];
  for (let a = std.minAge; a <= std.maxAge; a += 0.5) {
    ages.push(a);
  }

  const evalRow = age => {
    const htCm = heightCmFromZ(std.heightRef, sex, age * 12, zH);
    const res =
      standardId === 'aap2017'
        ? evalBp2017(sex, kind, age, htCm, null)
        : evalBp2004(sex, kind, age, zH, null);
    if (!res?.ref) return null;
    return {
      age,
      p50: Math.round(res.ref.p50 * 10) / 10,
      p90: Math.round(res.ref.p90Exact * 10) / 10,
      p95: Math.round(res.ref.p95Exact * 10) / 10,
      stage2: Math.round((res.ref.p95Exact + 12) * 10) / 10,
    };
  };

  const rows = ages.map(evalRow).filter(Boolean);

  if (Number.isFinite(patientAge) && Number.isFinite(patientValue)) {
    const roundedAge = Math.round(patientAge * 100) / 100;
    const existing = rows.find(r => Math.abs(r.age - roundedAge) < 0.02);
    if (existing) {
      existing.patient = patientValue;
    } else {
      const ptRow = evalRow(roundedAge);
      if (ptRow) {
        ptRow.patient = patientValue;
        rows.push(ptRow);
      }
    }
    rows.sort((a, b) => a.age - b.age);
  }

  return rows;
}
