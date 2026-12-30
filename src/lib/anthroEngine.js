/**
 * Motor antropométrico pediátrico 100% local (sem dependências externas / sem API RCPCH).
 * Baseado em tabelas oficiais LMS e Média/DP compiladas localmente:
 * - OMS / WHO 2006 & 2007 (0–19 anos, com correção SD23 para |Z| > 3 e transição 24 meses)
 * - CDC 2000 & 2022 Extended BMI-for-Age (0–20 anos, Wei et al. 2020 / Hales et al. 2022)
 * - Fenton 2025 (prematuros, 22 3/7 a 50 semanas de IG pós-menstrual)
 * - Rollins 2010 (perímetro cefálico estendido 0–21 anos)
 * - Síndromes: Down (Zemel 2015), Turner (Darendeliler 2015 / Lyon 1985),
 *   Noonan (Malaquias 2012), Prader-Willi (Butler 2011/2015),
 *   Klinefelter (Davis 2025) e Russell-Silver (Wollmann 1995).
 */

import { ANTHRO_DATA_CORE } from './anthroDataCore.js';
import { ANTHRO_DATA_SYNDROMES } from './anthroDataSyndromes.js';

export const DAYS_PER_MONTH = 30.4375; // 365.25 / 12
const Z_P95 = 1.6448536269514722;
const Z_P97 = 1.8807936081512509;

export const ANTHRO_REFERENCES = [
  {
    id: 'who',
    group: 'Padrões Gerais',
    label: 'OMS / WHO (0–19 anos · Padrão SBP/MS)',
    shortLabel: 'OMS / WHO',
    sexes: ['M', 'F'],
    measures: ['bmi', 'height', 'weight', 'wflh', 'ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 228,
    usesSd23: true,
    source: 'WHO Child Growth Standards (2006) e WHO Reference 2007 (revisão estendida 0–19 anos, correção SD23).',
  },
  {
    id: 'cdc',
    group: 'Padrões Gerais',
    label: 'CDC 2000 / 2022 Estendido (0–20 anos)',
    shortLabel: 'CDC 2000/2022',
    sexes: ['M', 'F'],
    measures: ['bmi', 'height', 'weight', 'wflh', 'ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 240,
    usesCdcExtendedBmi: true,
    source: 'CDC 2000 Growth Charts e CDC 2022 Extended BMI-for-Age (Wei et al., Ann Hum Biol 2020; Hales et al., NCHS 2022).',
  },
  {
    id: 'fenton2025',
    group: 'Prematuros',
    label: 'Prematuros · Fenton 2025 (22–50 sem IGc)',
    shortLabel: 'Fenton 2025',
    sexes: ['M', 'F'],
    measures: ['weight', 'height', 'ofc'],
    axis: 'pmaWeeks',
    minPmaWeeks: 22.4286,
    maxPmaWeeks: 50,
    source: 'Fenton TR et al. Paediatr Perinat Epidemiol (2025). Curvas LMS para pré-termos de 22 3/7 a 50 semanas pós-menstruais.',
  },
  {
    id: 'down',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Down (Zemel 2015 · 0–20 anos)',
    shortLabel: 'Síndrome de Down',
    sexes: ['M', 'F'],
    measures: ['bmi', 'height', 'weight', 'wflh', 'ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 240,
    source: 'Zemel BS et al. Growth Charts for Children With Down Syndrome in the United States. Pediatrics. 2015;136(5):e1204–e1211.',
  },
  {
    id: 'turner',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Turner (Darendeliler 2015 · 3–18 anos)',
    shortLabel: 'Turner (Darendeliler)',
    sexes: ['F'],
    measures: ['bmi', 'height', 'weight'],
    axis: 'ageYears',
    minAgeMonths: 36,
    maxAgeMonths: 216,
    source: 'Darendeliler F et al. J Clin Res Pediatr Endocrinol. 2015;7(3):183–191 (estatura, peso e IMC para meninas com síndrome de Turner).',
  },
  {
    id: 'turner-lyon',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Turner — Estatura (Lyon 1985 · 1–20 anos)',
    shortLabel: 'Turner (Lyon)',
    sexes: ['F'],
    measures: ['height'],
    axis: 'ageYears',
    minAgeMonths: 12,
    maxAgeMonths: 240,
    source: 'Lyon AJ, Preece MA, Grant DB. Arch Dis Child. 1985;60(10):932–935 (estatura para meninas com síndrome de Turner).',
  },
  {
    id: 'noonan',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Noonan (Malaquias 2012 · 0–20 anos)',
    shortLabel: 'Síndrome de Noonan',
    sexes: ['M', 'F'],
    measures: ['bmi', 'height', 'weight'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 240,
    source: 'Malaquias AC et al. Am J Med Genet A. 2012;158A(11):2700–2706 (curvas brasileiras de estatura, peso e IMC na síndrome de Noonan).',
  },
  {
    id: 'pws',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Prader-Willi sem GH (Butler 2011/2015 · 0–18a)',
    shortLabel: 'Prader-Willi',
    sexes: ['M', 'F'],
    measures: ['bmi', 'height', 'weight', 'ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 216,
    source: 'Butler MG et al. Pediatrics. 2011;127(4):687–695 e Pediatrics. 2015;135(1):e126–e135 (crianças sem uso de GH).',
  },
  {
    id: 'klinefelter',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Klinefelter (Davis 2025 · 0–18 anos)',
    shortLabel: 'Klinefelter',
    sexes: ['M'],
    measures: ['bmi', 'height', 'weight', 'wflh'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 216,
    source: 'Davis SM et al. Growth Charts for Boys With Klinefelter Syndrome. Pediatrics. 2025;156(6):e2025072193.',
  },
  {
    id: 'rss',
    group: 'Síndromes Genéticas',
    label: 'Síndrome de Russell-Silver (Wollmann 1995 · 0–18 anos)',
    shortLabel: 'Russell-Silver',
    sexes: ['M', 'F'],
    measures: ['height', 'weight', 'ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 216,
    source: 'Wollmann HA et al. Eur J Pediatr. 1995;154(12):958–968 (meninos 0–18 anos, meninas 0–17 anos, PC 1–6 anos).',
  },
  {
    id: 'rollins',
    group: 'Medidas Específicas',
    label: 'Perímetro Cefálico Estendido (Rollins 2010 · 0–21 anos)',
    shortLabel: 'PC Rollins (0–21a)',
    sexes: ['M', 'F'],
    measures: ['ofc'],
    axis: 'ageYears',
    minAgeMonths: 0,
    maxAgeMonths: 252,
    source: 'Rollins JD, Collins JS, Holden KR. United States Head Circumference Growth Reference Charts: Birth to 21 Years. J Pediatr. 2010;156(6):907–913.',
  },
];

export const ANTHRO_CHART_FORMATS = [
  { id: 'who-z', label: 'Escore Z OMS (-3, -2, -1, 0, +1, +2, +3 Z)', isSds: true, values: [-3, -2, -1, 0, 1, 2, 3] },
  { id: 'three-percent-centiles', label: 'Percentis OMS/SBP (P3, P10, P25, P50, P75, P90, P97)', isSds: false, values: [3, 10, 25, 50, 75, 90, 97] },
  { id: 'five-percent-centiles', label: 'Percentis CDC (P5, P10, P25, P50, P75, P85, P95)', isSds: false, values: [5, 10, 25, 50, 75, 85, 95] },
  { id: 'cdc-obesity-extended', label: 'Obesidade Grave (P5–P95 + 120% e 140% do P95)', isSds: false, values: [5, 10, 25, 50, 75, 85, 95], extendedRatios: [1.2, 1.4] },
  { id: 'cole-nine-centiles', label: 'Cole · 9 centis (P0.4 a P99.6)', isSds: false, values: [0.4, 2, 9, 25, 50, 75, 91, 98, 99.6] },
  { id: 'custom', label: 'Valores personalizados', isSds: false, values: [] },
];

export function getReferenceMeta(referenceId) {
  return ANTHRO_REFERENCES.find(r => r.id === referenceId) || ANTHRO_REFERENCES[0];
}

function getDataset(referenceId) {
  return ANTHRO_DATA_CORE[referenceId] || ANTHRO_DATA_SYNDROMES[referenceId] || null;
}

/**
 * Standard Normal Cumulative Distribution Function Φ(z)
 * Abramowitz & Stegun 7.1.26 (max error < 1.5e-7)
 */
export function normalCDF(z) {
  if (!Number.isFinite(z)) return null;
  if (z < -8.5) return 0;
  if (z > 8.5) return 1;
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const sign = z >= 0 ? 1 : -1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1.0 / (1.0 + p * x);
  const erf = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1.0 + sign * erf);
}

/**
 * Inverse Standard Normal CDF Φ⁻¹(p)
 * Peter Acklam's rational approximation (relative error < 1.15e-9)
 */
export function normalInvCDF(p) {
  if (!Number.isFinite(p) || p <= 0 || p >= 1) return null;
  const a = [
    -3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02,
    1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00,
  ];
  const b = [
    -5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02,
    6.680131188771972e+01, -1.328068155288572e+01,
  ];
  const c = [
    -7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00,
    -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00,
  ];
  const d = [
    7.784695709041462e-03, 3.224671290700398e-01,
    2.445134137142996e+00, 3.754408661907416e+00,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= pHigh) {
    const q = p - 0.5;
    const r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

/** Inverse LMS / Mean-SD: returns measurement value X for a given Z-score */
export function valueFromZ(z, L, M, S) {
  if (!Number.isFinite(z) || !Number.isFinite(M) || !Number.isFinite(S)) return null;
  if (L === null) {
    // Parametric Mean & SD table (Turner, Russell-Silver)
    const val = M + z * S;
    return val > 0 ? val : null;
  }
  if (Math.abs(L) < 1e-5) {
    return M * Math.exp(S * z);
  }
  const base = 1 + L * S * z;
  if (base <= 0) return null;
  return M * Math.pow(base, 1 / L);
}

/** Raw LMS / Mean-SD Z-score */
export function rawZFromValue(x, L, M, S) {
  if (!Number.isFinite(x) || x <= 0 || !Number.isFinite(M) || !Number.isFinite(S) || S <= 0) return null;
  if (L === null) {
    return (x - M) / S;
  }
  if (Math.abs(L) < 1e-5) {
    return Math.log(x / M) / S;
  }
  return (Math.pow(x / M, L) - 1) / (L * S);
}

/** WHO SD23 correction for extreme |Z| > 3 on weight-based indicators */
export function applyWhoSd23(x, zRaw, L, M, S) {
  if (zRaw == null || L === null) return { z: zRaw, applied: false };
  if (zRaw > 3) {
    const sd3pos = valueFromZ(3, L, M, S);
    const sd2pos = valueFromZ(2, L, M, S);
    if (sd3pos != null && sd2pos != null && sd3pos > sd2pos) {
      return { z: 3 + (x - sd3pos) / (sd3pos - sd2pos), applied: true };
    }
  } else if (zRaw < -3) {
    const sd3neg = valueFromZ(-3, L, M, S);
    const sd2neg = valueFromZ(-2, L, M, S);
    if (sd3neg != null && sd2neg != null && sd2neg > sd3neg) {
      return { z: -3 + (x - sd3neg) / (sd2neg - sd3neg), applied: true };
    }
  }
  return { z: zRaw, applied: false };
}

/** Inverse WHO SD23 for plotting curves with |Z| > 3 */
function valueFromWhoSd23(z, L, M, S) {
  if (L === null || Math.abs(z) <= 3) return valueFromZ(z, L, M, S);
  if (z > 3) {
    const sd3 = valueFromZ(3, L, M, S);
    const sd2 = valueFromZ(2, L, M, S);
    return sd3 != null && sd2 != null ? sd3 + (z - 3) * (sd3 - sd2) : null;
  }
  const sd3 = valueFromZ(-3, L, M, S);
  const sd2 = valueFromZ(-2, L, M, S);
  return sd3 != null && sd2 != null ? Math.max(0.1, sd3 + (z + 3) * (sd2 - sd3)) : null;
}

/**
 * CDC 2022 Extended BMI-for-Age sigma parameter (Wei et al. 2020)
 * ageYears = ageMonths / 12
 */
export function cdcExtendedBmiSigma(sex, ageMonths) {
  const a = ageMonths / 12;
  if (sex === 'M') {
    return 0.3728 + 0.5196 * a - 0.0091 * a * a;
  }
  return 0.8334 + 0.3712 * a - 0.0011 * a * a;
}

/** CDC 2022 Extended BMI-Z and percentile for BMI >= P95 */
export function computeCdcExtendedBmi(bmi, sex, ageMonths, L, M, S) {
  const p95 = valueFromZ(Z_P95, L, M, S);
  if (p95 == null || bmi < p95) return null;
  const sigma = cdcExtendedBmiSigma(sex, ageMonths);
  if (!Number.isFinite(sigma) || sigma <= 0) return null;
  const cdfVal = normalCDF((bmi - p95) / sigma);
  const extPct = 90 + 10 * cdfVal;
  // Clamp fraction just below 1 so inverse CDF remains finite even at extreme BMI
  const clampedFrac = Math.min(0.9999999, Math.max(0.0000001, extPct / 100));
  const extZ = normalInvCDF(clampedFrac);
  return {
    p95,
    sigma,
    extendedPercentile: extPct,
    extendedZ: extZ,
  };
}

/** Inverse CDC 2022 Extended BMI value for percentile p >= 95 */
function cdcExtendedBmiValueFromPercentile(p, sex, ageMonths, L, M, S) {
  const p95 = valueFromZ(Z_P95, L, M, S);
  if (p95 == null) return null;
  const sigma = cdcExtendedBmiSigma(sex, ageMonths);
  const q = (p - 90) / 10; // in [0.5, 1)
  if (q <= 0 || q >= 1) return null;
  return p95 + sigma * normalInvCDF(q);
}

/** Linear interpolation inside a single segment array of [axis, L, M, S] */
function interpolateSegment(seg, targetAxis) {
  if (!seg || !seg.length) return null;
  const first = seg[0][0];
  const last = seg[seg.length - 1][0];
  if (targetAxis < first - 1e-6 || targetAxis > last + 1e-6) return null;

  const clamped = Math.max(first, Math.min(last, targetAxis));
  // Binary search
  let lo = 0;
  let hi = seg.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const x = seg[mid][0];
    if (Math.abs(x - clamped) < 1e-9) {
      return { L: seg[mid][1], M: seg[mid][2], S: seg[mid][3] };
    }
    if (x < clamped) lo = mid + 1;
    else hi = mid - 1;
  }
  const r0 = seg[Math.max(0, hi)];
  const r1 = seg[Math.min(seg.length - 1, lo)];
  if (!r0 || !r1 || r1[0] === r0[0]) {
    const r = r0 || r1;
    return { L: r[1], M: r[2], S: r[3] };
  }
  const frac = (clamped - r0[0]) / (r1[0] - r0[0]);
  return {
    L: r0[1] === null || r1[1] === null ? null : r0[1] + frac * (r1[1] - r0[1]),
    M: r0[2] + frac * (r1[2] - r0[2]),
    S: r0[3] + frac * (r1[3] - r0[3]),
  };
}

/**
 * Select the right segment for a given reference, sex, measure and axis value.
 * Handles the 24-month recumbent-length vs standing-height split without bridging!
 */
function lookupParams(referenceId, sex, measure, axisValue, preferStanding = null) {
  const ds = getDataset(referenceId);
  const segs = ds?.[sex]?.[measure];
  if (!segs || !segs.length) return null;

  if (segs.length === 1) {
    return interpolateSegment(segs[0], axisValue);
  }
  // Two-segment table (e.g., WHO 0–24m recumbent vs 24–228m standing, or Klinefelter, or CDC height)
  // At exact boundary (24.0 months), default to standing if age >= 24 unless preferStanding === false
  const seg0 = segs[0];
  const seg1 = segs[1];
  const boundary = seg0[seg0.length - 1][0];
  if (axisValue < boundary - 1e-6) {
    return interpolateSegment(seg0, axisValue);
  }
  if (axisValue > boundary + 1e-6) {
    return interpolateSegment(seg1, axisValue);
  }
  // Exactly on boundary (24 months)
  return interpolateSegment(preferStanding === false ? seg0 : seg1, axisValue);
}

/**
 * Exact age calculation in days, months, years, and prematurity-corrected age.
 */
export function computeExactAge({ birthDate, measureDate, gestationWeeks = 40, gestationDays = 0 }) {
  const parseUtc = str => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str || ''))) return NaN;
    const ms = Date.parse(`${str}T12:00:00Z`);
    return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === str ? ms : NaN;
  };
  const bMs = parseUtc(birthDate);
  const mMs = parseUtc(measureDate);
  if (!Number.isFinite(bMs) || !Number.isFinite(mMs)) {
    throw new Error('Informe datas válidas de nascimento e medição.');
  }
  if (mMs < bMs) {
    throw new Error('A data da medição deve ser igual ou posterior à data de nascimento.');
  }
  const chronologicalDays = Math.round((mMs - bMs) / 86400000);
  const chronologicalMonths = chronologicalDays / DAYS_PER_MONTH;
  const chronologicalYears = chronologicalDays / 365.25;

  const gw = Number.isFinite(Number(gestationWeeks)) ? Number(gestationWeeks) : 40;
  const gd = Number.isFinite(Number(gestationDays)) ? Number(gestationDays) : 0;
  const isPreterm = gw < 37;
  const gestTotalDays = gw * 7 + gd;
  const pmaWeeks = (gestTotalDays + chronologicalDays) / 7;

  let correctedDays = chronologicalDays;
  let usedCorrectedAge = false;
  if (isPreterm && chronologicalMonths < 24) {
    const offsetDays = 280 - gestTotalDays;
    correctedDays = chronologicalDays - offsetDays;
    usedCorrectedAge = true;
  }
  const correctedMonths = correctedDays / DAYS_PER_MONTH;
  const correctedYears = correctedDays / 365.25;

  return {
    chronologicalDays,
    chronologicalMonths,
    chronologicalYears,
    correctedDays,
    correctedMonths,
    correctedYears,
    effectiveMonths: usedCorrectedAge ? Math.max(0, correctedMonths) : chronologicalMonths,
    effectiveYears: usedCorrectedAge ? Math.max(0, correctedYears) : chronologicalYears,
    isPreterm,
    usedCorrectedAge,
    pmaWeeks,
  };
}

/**
 * Evaluate a single anthropometric measure against a local reference table.
 */
export function evaluateSingleMeasure({ referenceId, sex, measure, axisValue, value, ageMonthsForCdc = null }) {
  if (!Number.isFinite(value) || value <= 0 || !Number.isFinite(axisValue)) {
    return { z: null, percentile: null, median: null };
  }
  const refMeta = getReferenceMeta(referenceId);
  const params = lookupParams(referenceId, sex, measure, axisValue);
  if (!params) {
    return { z: null, percentile: null, median: null };
  }
  const { L, M, S } = params;
  const zRaw = rawZFromValue(value, L, M, S);
  if (zRaw == null || !Number.isFinite(zRaw)) {
    return { z: null, percentile: null, median: M };
  }

  let z = zRaw;
  let percentile = normalCDF(z) * 100;
  let sd23Applied = false;
  let cdcExtended = null;
  let modifiedZ = null;

  // WHO SD23 correction for weight-based indicators
  if (refMeta.usesSd23 && ['weight', 'bmi', 'wfl', 'wfh'].includes(measure)) {
    const res = applyWhoSd23(value, zRaw, L, M, S);
    z = res.z;
    sd23Applied = res.applied;
    percentile = normalCDF(z) * 100;
  }

  // CDC 2022 Extended BMI-Z and Modified BMI-Z
  if (refMeta.usesCdcExtendedBmi && measure === 'bmi' && Number.isFinite(ageMonthsForCdc)) {
    const sdPos = valueFromZ(2, L, M, S) - M;
    const sdNeg = M - valueFromZ(-2, L, M, S);
    if (sdPos > 0 && sdNeg > 0) {
      modifiedZ = value >= M ? (value - M) / (0.5 * sdPos) : (value - M) / (0.5 * sdNeg);
    }
    const ext = computeCdcExtendedBmi(value, sex, ageMonthsForCdc, L, M, S);
    if (ext) {
      cdcExtended = ext;
      z = ext.extendedZ;
      percentile = ext.extendedPercentile;
    }
  }

  // Extended obesity metrics for BMI
  let obesityMetrics = null;
  if (measure === 'bmi') {
    const p95 = valueFromZ(Z_P95, L, M, S);
    const p97 = valueFromZ(Z_P97, L, M, S);
    const isWho = referenceId === 'who';
    const ulnBmi = isWho ? p97 : p95;
    const ulnLabel = isWho ? 'P97' : 'P95';
    obesityMetrics = {
      medianBmi: M,
      pctMedian: (value / M) * 100,
      pctDistMedian: 100 * Math.log(value / M),
      p95Bmi: p95,
      pctP95: p95 ? (value / p95) * 100 : null,
      p97Bmi: p97,
      pctP97: p97 ? (value / p97) * 100 : null,
      ulnLabel,
      ulnBmi,
      pctUln: ulnBmi ? (value / ulnBmi) * 100 : null,
      zRaw,
      modifiedZ,
      cdcExtendedZ: cdcExtended?.extendedZ ?? null,
      cdcExtendedPercentile: cdcExtended?.extendedPercentile ?? null,
      sd23Applied,
    };
  }

  return {
    z,
    zRaw,
    percentile,
    median: M,
    sd23Applied,
    cdcExtendedApplied: Boolean(cdcExtended),
    modifiedZ,
    obesityMetrics,
  };
}

/**
 * Evaluate a complete pediatric visit (height, weight, BMI, WfL/WfH, OFC) locally.
 */
export function evaluateAnthroVisit({
  referenceId,
  sex,
  birthDate,
  measureDate,
  gestationWeeks = 40,
  gestationDays = 0,
  pmaWeeksDirect = null,
  measurement = 'combined',
  height = null,
  weight = null,
  bmi = null,
  ofc = null,
}) {
  const refMeta = getReferenceMeta(referenceId);
  if (!refMeta.sexes.includes(sex)) {
    throw new Error(`A referência "${refMeta.shortLabel}" é exclusiva para o sexo ${refMeta.sexes[0] === 'F' ? 'feminino' : 'masculino'}.`);
  }

  let ageInfo;
  let axisValue;
  let plotAge;

  if (refMeta.axis === 'pmaWeeks') {
    let pmaW;
    if (Number.isFinite(pmaWeeksDirect)) {
      pmaW = pmaWeeksDirect;
      ageInfo = {
        chronologicalDays: 0,
        chronologicalMonths: 0,
        chronologicalYears: 0,
        effectiveMonths: 0,
        effectiveYears: 0,
        isPreterm: true,
        usedCorrectedAge: true,
        pmaWeeks: pmaW,
      };
    } else {
      ageInfo = computeExactAge({ birthDate, measureDate, gestationWeeks, gestationDays });
      pmaW = ageInfo.pmaWeeks;
    }
    if (pmaW < refMeta.minPmaWeeks - 0.05 || pmaW > refMeta.maxPmaWeeks + 0.05) {
      throw new Error('A referência Fenton 2025 aceita idade pós-menstrual entre 22 semanas e 3 dias e 50 semanas.');
    }
    axisValue = pmaW;
    plotAge = pmaW;
  } else {
    ageInfo = computeExactAge({ birthDate, measureDate, gestationWeeks, gestationDays });
    if (ageInfo.usedCorrectedAge && ageInfo.correctedDays < 0) {
      throw new Error('Para pré-termos com idade pós-menstrual abaixo de 40 semanas, utilize a referência Prematuros · Fenton 2025.');
    }
    axisValue = ageInfo.effectiveMonths;
    plotAge = ageInfo.effectiveYears;
    if (axisValue < refMeta.minAgeMonths - 0.05 || axisValue > refMeta.maxAgeMonths + 0.05) {
      const minY = Math.round((refMeta.minAgeMonths / 12) * 10) / 10;
      const maxY = Math.round((refMeta.maxAgeMonths / 12) * 10) / 10;
      throw new Error(`A referência "${refMeta.shortLabel}" aceita idades entre ${minY} e ${maxY} anos.`);
    }
  }

  let h = Number.isFinite(height) && height > 0 ? height : null;
  let w = Number.isFinite(weight) && weight > 0 ? weight : null;
  let b = Number.isFinite(bmi) && bmi > 0 ? bmi : null;
  let o = Number.isFinite(ofc) && ofc > 0 ? ofc : null;

  if (h != null && (h < 20 || h > 240)) throw new Error('Informe estatura/comprimento entre 20 e 240 cm.');
  if (w != null && (w < 0.3 || w > 250)) throw new Error('Informe peso entre 0,3 e 250 kg.');
  if (b != null && (b < 5 || b > 80)) throw new Error('Informe IMC entre 5 e 80 kg/m².');
  if (o != null && (o < 15 || o > 70)) throw new Error('Informe perímetro cefálico entre 15 e 70 cm.');

  if (b == null && h != null && w != null) {
    b = w / ((h / 100) ** 2);
  }

  const scores = {};

  if (h != null) {
    scores.height = evaluateSingleMeasure({ referenceId, sex, measure: 'height', axisValue, value: h });
  }
  if (w != null) {
    scores.weight = evaluateSingleMeasure({ referenceId, sex, measure: 'weight', axisValue, value: w });
  }
  if (b != null) {
    scores.bmi = evaluateSingleMeasure({
      referenceId,
      sex,
      measure: 'bmi',
      axisValue,
      value: b,
      ageMonthsForCdc: refMeta.axis === 'ageYears' ? axisValue : null,
    });
  }
  if (o != null) {
    scores.ofc = evaluateSingleMeasure({ referenceId, sex, measure: 'ofc', axisValue, value: o });
  }

  // Weight-for-Length (< 24 months) or Weight-for-Height (24–60 months) when both weight & height exist
  let wflhSubType = null;
  if (h != null && w != null && refMeta.measures.includes('wflh') && refMeta.axis === 'ageYears') {
    const ds = getDataset(referenceId);
    const hasWfl = Boolean(ds?.[sex]?.wfl?.length);
    const hasWfh = Boolean(ds?.[sex]?.wfh?.length);
    if (axisValue < 24 && hasWfl) {
      const res = evaluateSingleMeasure({ referenceId, sex, measure: 'wfl', axisValue: h, value: w });
      if (res.z != null) {
        scores.wflh = { ...res, subType: 'wfl', subLabel: 'Peso para comprimento (< 2 anos)' };
        wflhSubType = 'wfl';
      }
    } else if (axisValue >= 24 && axisValue <= 60.5 && hasWfh) {
      const res = evaluateSingleMeasure({ referenceId, sex, measure: 'wfh', axisValue: h, value: w });
      if (res.z != null) {
        scores.wflh = { ...res, subType: 'wfh', subLabel: 'Peso para estatura (2–5 anos)' };
        wflhSubType = 'wfh';
      }
    }
  }

  // Ensure at least one requested metric produced a valid score
  const hasAnyScore = Object.values(scores).some(s => s && s.z != null);
  if (!hasAnyScore) {
    if (b != null && referenceId === 'cdc' && axisValue < 24) {
      throw new Error('Na referência CDC, o IMC é definido a partir de 2 anos (24 meses). Para menores de 2 anos, utilize OMS/WHO ou avalie Peso/Comprimento.');
    }
    if (b != null && (referenceId === 'down' || referenceId === 'klinefelter') && axisValue < 24) {
      throw new Error(`Na referência ${refMeta.shortLabel}, o IMC está disponível a partir de 2 anos (24 meses). Para menores de 2 anos, avalie Estatura, Peso ou Peso/Comprimento.`);
    }
    if (o != null && referenceId === 'who' && axisValue > 60) {
      throw new Error('Na OMS, o perímetro cefálico é definido de 0 a 5 anos. Para idades maiores (0–21 anos), utilize a referência PC Rollins 2010.');
    }
    if (o != null && referenceId === 'cdc' && axisValue > 36) {
      throw new Error('No CDC, o perímetro cefálico é definido de 0 a 3 anos. Para idades maiores (0–21 anos), utilize a referência PC Rollins 2010.');
    }
    throw new Error('A idade ou medida informada está fora da faixa suportada por esta referência.');
  }

  return {
    id: `${measureDate}-${measurement}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    referenceId,
    birthDate,
    date: measureDate,
    sex,
    measurement,
    age: plotAge, // years (or PMA weeks for Fenton 2025)
    ageMonths: axisValue,
    ageInfo,
    height: h,
    weight: w,
    bmi: b,
    ofc: o,
    wflhSubType,
    scores,
  };
}

/**
 * Parse custom centiles or SDS string like "3;10;25;50;75;90;97" or "-3;-2;-1;0;1;2;3"
 */
export function parseCustomLevels(raw, isSds) {
  const parts = String(raw || '')
    .split(/[;,\s]+/)
    .map(s => Number(s.trim().replace(',', '.')))
    .filter(n => Number.isFinite(n));
  const filtered = isSds
    ? parts.filter(z => z >= -4 && z <= 4)
    : parts.filter(p => p >= 0.1 && p <= 99.9);
  const unique = [...new Set(filtered)].sort((a, b) => a - b);
  return unique.length ? unique : (isSds ? [-3, -2, -1, 0, 1, 2, 3] : [3, 10, 25, 50, 75, 90, 97]);
}

/**
 * Generate smooth, segment-preserving local curve series for Recharts.
 * Never bridges across reference transitions (e.g., WHO 24m recumbent -> standing).
 */
export function generateAnthroChartSeries({
  referenceId,
  sex,
  measure, // 'bmi' | 'height' | 'weight' | 'ofc' | 'wflh'
  wflhVariant = 'wfl', // 'wfl' | 'wfh'
  formatId = 'who-z',
  customValues = '',
  customIsSds = false,
  ageWindow = null, // optional [minX, maxX] to filter points cleanly
}) {
  const refMeta = getReferenceMeta(referenceId);
  const ds = getDataset(referenceId);
  const effectiveMeasure = measure === 'wflh' ? wflhVariant : measure;
  let segs = ds?.[sex]?.[effectiveMeasure];
  if (!segs && measure === 'wflh') {
    segs = ds?.[sex]?.wfl || ds?.[sex]?.wfh;
  }
  if (!segs || !segs.length) return { series: [], xDomain: [0, 19], xUnit: 'anos' };

  const formatMeta = ANTHRO_CHART_FORMATS.find(f => f.id === formatId) || ANTHRO_CHART_FORMATS[0];
  const isSds = formatId === 'custom' ? customIsSds : formatMeta.isSds;
  const levels = formatId === 'custom' ? parseCustomLevels(customValues, customIsSds) : formatMeta.values;
  const extendedRatios = formatId === 'cdc-obesity-extended' && measure === 'bmi' ? (formatMeta.extendedRatios || []) : [];

  const isLengthAxis = measure === 'wflh';
  const isPmaAxis = refMeta.axis === 'pmaWeeks';
  const toX = rawAxis => (isLengthAxis || isPmaAxis ? rawAxis : rawAxis / 12);

  const series = [];
  let minX = Infinity;
  let maxX = -Infinity;

  // Build standard percentile / SDS lines
  segs.forEach((seg, segIdx) => {
    if (!seg || !seg.length) return;
    // Downsample very dense segments slightly for fast crisp SVG rendering (keep endpoints & every ~2-3 points if > 160)
    const step = seg.length > 180 ? 2 : 1;
    const sampled = seg.filter((_, i) => i === 0 || i === seg.length - 1 || i % step === 0);

    for (const lvl of levels) {
      const zTarget = isSds ? lvl : normalInvCDF(lvl / 100);
      if (zTarget == null) continue;
      const pctEquivalent = isSds ? normalCDF(lvl) * 100 : lvl;
      const label = isSds ? `${lvl > 0 ? `+${lvl}` : lvl} Z` : `P${lvl}`;
      const isMedian = isSds ? lvl === 0 : lvl === 50;
      const isWarning = isSds ? (Math.abs(lvl) === 2) : (lvl === 3 || lvl === 97 || lvl === 5 || lvl === 95 || lvl === 85);
      const isExtreme = isSds ? (Math.abs(lvl) >= 3) : (lvl <= 2 || lvl >= 98);

      const data = [];
      for (const row of sampled) {
        const [rawAxis, L, M, S] = row;
        const x = toX(rawAxis);
        if (ageWindow && (x < ageWindow[0] - 0.5 || x > ageWindow[1] + 0.5)) continue;

        let val;
        if (refMeta.usesCdcExtendedBmi && effectiveMeasure === 'bmi' && pctEquivalent > 95) {
          val = cdcExtendedBmiValueFromPercentile(pctEquivalent, sex, rawAxis, L, M, S);
        } else if (refMeta.usesSd23 && ['weight', 'bmi', 'wfl', 'wfh'].includes(effectiveMeasure) && Math.abs(zTarget) > 3) {
          val = valueFromWhoSd23(zTarget, L, M, S);
        } else {
          val = valueFromZ(zTarget, L, M, S);
        }

        if (Number.isFinite(val) && val > 0) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          data.push({ x: Math.round(x * 1000) / 1000, value: Math.round(val * 100) / 100 });
        }
      }
      if (data.length) {
        series.push({
          id: `seg${segIdx}-${label}`,
          segment: segIdx,
          label,
          centile: isSds ? null : lvl,
          sds: isSds ? lvl : null,
          sortKey: zTarget,
          isMedian,
          isWarning,
          isExtreme,
          isExtendedRatio: false,
          data,
        });
      }
    }

    // Add 120% P95 and 140% P95 severe obesity lines when selected
    for (const ratio of extendedRatios) {
      const pctLabel = `${Math.round(ratio * 100)}% P95`;
      const data = [];
      for (const row of sampled) {
        const [rawAxis, L, M, S] = row;
        const x = toX(rawAxis);
        if (ageWindow && (x < ageWindow[0] - 0.5 || x > ageWindow[1] + 0.5)) continue;
        const p95 = valueFromZ(Z_P95, L, M, S);
        if (Number.isFinite(p95) && p95 > 0) {
          const val = p95 * ratio;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          data.push({ x: Math.round(x * 1000) / 1000, value: Math.round(val * 100) / 100 });
        }
      }
      if (data.length) {
        series.push({
          id: `seg${segIdx}-${pctLabel}`,
          segment: segIdx,
          label: pctLabel,
          centile: null,
          sds: null,
          sortKey: 10 + ratio,
          isMedian: false,
          isWarning: false,
          isExtreme: true,
          isExtendedRatio: true,
          data,
        });
      }
    }
  });

  return {
    series,
    xDomain: Number.isFinite(minX) && Number.isFinite(maxX) ? [minX, maxX] : [0, 19],
    xUnit: isLengthAxis ? 'cm' : isPmaAxis ? 'sem' : 'anos',
    xAxisLabel: isLengthAxis
      ? (wflhVariant === 'wfl' ? 'Comprimento (cm)' : 'Estatura (cm)')
      : isPmaAxis
        ? 'Idade pós-menstrual (semanas)'
        : 'Idade (anos)',
  };
}
