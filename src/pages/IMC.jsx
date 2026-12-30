import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Star,
  TrendingUp,
  RotateCcw,
  Info,
  Activity,
  Scale,
  Ruler,
  Sparkles,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  ComposedChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import PageHeader from '@/components/PageHeader';
import { usePageFavorites } from '@/hooks/usePageFavorites.jsx';
import { localDate } from '@/lib/growthMeasurements';
import {
  ANTHRO_REFERENCES,
  ANTHRO_CHART_FORMATS,
  getReferenceMeta,
  evaluateAnthroVisit,
  generateAnthroChartSeries,
} from '@/lib/anthroEngine';

function getBirthDateFromAge(years, months, measureDate) {
  const y = parseInt(years, 10) || 0;
  const m = parseInt(months, 10) || 0;
  if (!years && !months && y === 0 && m === 0) return '';
  const refDate = measureDate ? new Date(`${measureDate}T12:00:00Z`) : new Date();
  const d = new Date(refDate);
  d.setUTCFullYear(d.getUTCFullYear() - y);
  d.setUTCMonth(d.getUTCMonth() - m);
  return d.toISOString().slice(0, 10);
}

function getAgeFromBirthDate(birthDate, measureDate) {
  if (!birthDate) return null;
  const start = new Date(`${birthDate}T12:00:00Z`);
  const end = measureDate ? new Date(`${measureDate}T12:00:00Z`) : new Date();
  if (start > end || isNaN(start.getTime()) || isNaN(end.getTime())) return null;

  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();

  if (days < 0) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years: Math.max(0, years), months: Math.max(0, months) };
}

const TYPES = {
  bmi: { label: 'IMC', unit: 'kg/m²' },
  height: { label: 'Estatura', unit: 'cm' },
  weight: { label: 'Peso', unit: 'kg' },
  wflh: { label: 'Peso/Estatura', unit: 'kg' },
  ofc: { label: 'Perímetro cefálico', unit: 'cm' },
};

const AGE_WINDOWS = [
  { id: 'auto', label: 'Automático' },
  { id: '0-2', label: '0–2 anos', range: [0, 2] },
  { id: '0-5', label: '0–5 anos', range: [0, 5] },
  { id: '2-20', label: '2–20 anos', range: [2, 20] },
  { id: '5-20', label: '5–20 anos', range: [5, 20] },
  { id: 'full', label: 'Completa' },
];

const formatNum = (value, maxDecimals = 2) =>
  value == null || !Number.isFinite(value)
    ? '—'
    : new Intl.NumberFormat('pt-BR', { maximumFractionDigits: maxDecimals }).format(value);

const formatPct = value => {
  if (value == null || !Number.isFinite(value)) return '—';
  if (value < 0.1) return '< P0,1';
  if (value > 99.9) return '> P99,9';
  return `P${formatNum(value, 1)}`;
};

const formatZ = value => {
  if (value == null || !Number.isFinite(value)) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNum(value, 2)} Z`;
};

const displayDate = value => (value ? value.split('-').reverse().join('/') : '—');

const initialForm = () => ({
  birthDate: '',
  measureDate: localDate(),
  sex: 'M',
  height: '',
  weight: '',
  ofc: '',
  gestationWeeks: 40,
  gestationDays: 0,
  pmaWeeks: '32',
  pmaDays: '0',
  measurement: 'combined',
  value: '',
});

/** Classificação Nutricional Pediátrica (OMS / SISVAN / SBP) */
function getNutritionalDiagnosis({ type, age, z, percentile, obesityMetrics }) {
  if (z == null && percentile == null) return null;

  if (type === 'bmi') {
    if (age != null && age >= 2 && obesityMetrics?.pctP95 != null && obesityMetrics.pctP95 >= 120) {
      const cls =
        obesityMetrics.pctP95 >= 140
          ? 'Obesidade grave (Classe 3 · ≥140% P95)'
          : 'Obesidade grave (Classe 2 · ≥120% P95)';
      return {
        label: cls,
        zScore: z,
        badge: 'bg-rose-50 text-rose-800 border-rose-300',
        conduta:
          'Alto risco cardiometabólico. Rastreio laboratorial completo (perfil lipídico, glicemia/HbA1c, TGO/TGP, função renal e aferição de PA). Acompanhamento multidisciplinar intensivo com pediatria, nutrição e endocrinologia.',
      };
    }

    if (age != null && age < 5 && z != null) {
      if (z < -3) return { label: 'Magreza acentuada', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Investigar desnutrição primária ou secundária grave. Avaliar perdas, técnica alimentar e suporte nutricional imediato.' };
      if (z < -2) return { label: 'Magreza', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Avaliar curva de ganho de peso, aceitação alimentar e investigar infecções de repetição ou má absorção.' };
      if (z <= 1) return { label: 'Eutrofia (Peso adequado)', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Estado nutricional normal. Manter incentivo ao aleitamento/alimentação saudável e puericultura de rotina.' };
      if (z <= 2) return { label: 'Risco de sobrepeso', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Atenção a hábitos alimentares da família, ultraprocessados e incentivo a brincadeiras ativas e movimento livre.' };
      if (z <= 3) return { label: 'Sobrepeso', zScore: z, badge: 'bg-orange-50 text-orange-700 border-orange-200', conduta: 'Reeducação alimentar familiar, evitar bebidas açucaradas, restringir tempo de tela (< 2 anos: zero; 2–5 anos: máx. 1h/dia).' };
      return { label: 'Obesidade', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Rastrear comorbidades associadas, avaliar histórico gestacional e familiar, acompanhamento multidisciplinar pediátrico.' };
    }

    if (z != null) {
      if (z < -3) return { label: 'Magreza acentuada', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Investigar transtornos alimentares, doenças consumptivas crônicas ou desnutrição grave. Encaminhar para acompanhamento intensivo.' };
      if (z < -2) return { label: 'Magreza', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Avaliar ingestão calórica e de micronutrientes, hábitos familiares e descartar comorbidades de base.' };
      if (z <= 1) return { label: 'Eutrofia (Peso adequado)', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Estado nutricional adequado. Incentivar manutenção de estilo de vida ativo e dieta balanceada in natura.' };
      if (z <= 2) return { label: 'Sobrepeso', zScore: z, badge: 'bg-orange-50 text-orange-700 border-orange-200', conduta: 'Estimular alimentação baseada em alimentos in natura. Meta de 60 min diários de atividade física moderada a vigorosa. Telas ≤ 2h/dia.' };
      if (z <= 3) return { label: 'Obesidade', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Rastreio clínico e laboratorial: perfil lipídico, glicemia de jejum, transaminases e aferição de PA. Plano familiar de mudança de hábitos.' };
      return { label: 'Obesidade grave', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Rastreio completo de síndrome metabólica, esteatose hepática e risco cardiovascular. Acompanhamento conjunto com endocrinologia/nutrição.' };
    }
  }

  if (type === 'wflh' && z != null) {
    if (z < -3) return { label: 'Magreza acentuada (Peso/Estatura)', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Desnutrição aguda grave (wasting). Avaliar critérios de internação, hipoglicemia e reabilitação nutricional.' };
    if (z < -2) return { label: 'Magreza (Peso/Estatura)', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Desnutrição aguda moderada. Investigar perdas, ingesta calórica e acompanhar ganho ponderal próximo.' };
    if (z <= 1) return { label: 'Eutrofia (Peso/Estatura adequado)', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Proporção peso-estatura dentro da normalidade para a idade.' };
    if (z <= 2) return { label: 'Risco de sobrepeso', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Revisar densidade calórica, mamadeiras/fórmulas e hábitos alimentares familiares.' };
    if (z <= 3) return { label: 'Sobrepeso', zScore: z, badge: 'bg-orange-50 text-orange-700 border-orange-200', conduta: 'Reeducação alimentar familiar e monitoramento trimestral do canal de crescimento.' };
    return { label: 'Obesidade', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Avaliação pediátrica detalhada de ganho ponderal acelerado e orientação nutricional estruturada.' };
  }

  if (type === 'height' && z != null) {
    if (z < -3) return { label: 'Muito baixa estatura para a idade', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Investigar causas endócrinas, genéticas (ex.: Turner, Noonan), doenças crônicas ou desnutrição crônica. Calcular altura-alvo parental.' };
    if (z < -2) return { label: 'Baixa estatura para a idade', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Calcular velocidade de crescimento, avaliar canal de crescimento familiar e idade óssea.' };
    if (z <= 2) return { label: 'Estatura adequada para a idade', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Crescimento estatural dentro da faixa de normalidade para idade e sexo.' };
    return { label: 'Estatura elevada para a idade (> +2 Z)', zScore: z, badge: 'bg-sky-50 text-sky-700 border-sky-200', conduta: 'Confrontar com estatura-alvo familiar e estágio puberal; descartar puberdade precoce ou síndromes de hipercrescimento se aceleração súbita.' };
  }

  if (type === 'weight' && z != null) {
    if (z < -3) return { label: 'Muito baixo peso para a idade', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Investigação clínica de desnutrição e acompanhamento próximo do ganho ponderal.' };
    if (z < -2) return { label: 'Baixo peso para a idade', zScore: z, badge: 'bg-amber-50 text-amber-700 border-amber-200', conduta: 'Avaliar histórico alimentar e curva de crescimento prévia.' };
    if (z <= 2) return { label: 'Peso adequado para a idade', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Peso dentro do esperado para a faixa etária.' };
    return { label: 'Peso elevado para a idade (> +2 Z)', zScore: z, badge: 'bg-orange-50 text-orange-700 border-orange-200', conduta: 'Avaliar IMC para idade ou Peso/Estatura para confirmação de sobrepeso/obesidade.' };
  }

  if (type === 'ofc' && z != null) {
    if (z < -2) return { label: 'Microcefalia (PC < -2 Z)', zScore: z, badge: 'bg-rose-50 text-rose-700 border-rose-200', conduta: 'Avaliar fechamento prematuro de suturas (craniossinostose), infecções congênitas, perímetro cefálico parental e marcos do neurodesenvolvimento.' };
    if (z <= 2) return { label: 'Normocefalia (PC adequado)', zScore: z, badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', conduta: 'Perímetro cefálico adequado para idade e sexo.' };
    return { label: 'Macrocefalia (PC > +2 Z)', zScore: z, badge: 'bg-orange-50 text-orange-700 border-orange-200', conduta: 'Avaliar perímetro cefálico familiar (macrocefalia familiar benigna), fontanela, curva evolutiva e sinais de hipertensão intracraniana.' };
  }

  return null;
}

export function formatAgeYearsMonths(rowOrAge, measureDate, birthDate) {
  let bDate = birthDate;
  let mDate = measureDate;
  let ageYears = null;

  if (typeof rowOrAge === 'object' && rowOrAge !== null) {
    if (rowOrAge.referenceId === 'fenton2025' && Number.isFinite(rowOrAge.age)) {
      const totalDays = Math.round(rowOrAge.age * 7);
      const w = Math.floor(totalDays / 7);
      const d = totalDays % 7;
      return `${w} sem ${d} d (IGc)`;
    }
    bDate = rowOrAge.birthDate;
    mDate = rowOrAge.date;
    ageYears = rowOrAge.age;
  } else if (typeof rowOrAge === 'number') {
    ageYears = rowOrAge;
  }

  if (bDate && mDate && !(typeof rowOrAge === 'object' && rowOrAge?.ageInfo?.usedCorrectedAge)) {
    const ageObj = getAgeFromBirthDate(bDate, mDate);
    if (ageObj) {
      const { years, months } = ageObj;
      if (years === 0 && months === 0) {
        const start = new Date(`${bDate}T12:00:00Z`);
        const end = new Date(`${mDate}T12:00:00Z`);
        const days = Math.max(0, Math.round((end.getTime() - start.getTime()) / 86400000));
        return days === 1 ? '1 dia' : `${days} dias`;
      }
      if (years === 0) return months === 1 ? '1 mês' : `${months} meses`;
      if (months === 0) return years === 1 ? '1 ano' : `${years} anos`;
      return `${years} ${years === 1 ? 'ano' : 'anos'} e ${months} ${months === 1 ? 'mês' : 'meses'}`;
    }
  }

  if (ageYears != null && Number.isFinite(ageYears)) {
    const totalMonths = Math.round(ageYears * 12);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    if (years === 0 && months === 0) {
      const days = Math.round(ageYears * 365.25);
      return days <= 1 ? '1 dia' : `${days} dias`;
    }
    if (years === 0) return months === 1 ? '1 mês' : `${months} meses`;
    if (months === 0) return years === 1 ? '1 ano' : `${years} anos`;
    return `${years} ${years === 1 ? 'ano' : 'anos'} e ${months} ${months === 1 ? 'mês' : 'meses'}`;
  }

  return '—';
}

/** Linear interpolation along a curve's {x, value} array */
function interpolateCurveY(pts, targetX) {
  if (!pts || !pts.length) return null;
  if (targetX < pts[0].x - 1e-6 || targetX > pts[pts.length - 1].x + 1e-6) return null;
  if (targetX <= pts[0].x) return pts[0].value;
  if (targetX >= pts[pts.length - 1].x) return pts[pts.length - 1].value;
  let lo = 0;
  let hi = pts.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (Math.abs(pts[mid].x - targetX) < 1e-9) return pts[mid].value;
    if (pts[mid].x < targetX) lo = mid + 1;
    else hi = mid - 1;
  }
  const p0 = pts[Math.max(0, hi)];
  const p1 = pts[Math.min(pts.length - 1, lo)];
  if (!p0 || !p1 || p1.x === p0.x) return (p0 || p1).value;
  const t = (targetX - p0.x) / (p1.x - p0.x);
  return Math.round((p0.value + t * (p1.value - p0.value)) * 100) / 100;
}

function getCurveStroke(curve, monochrome) {
  if (monochrome) {
    if (curve.isMedian) return { stroke: '#0F172A', width: 2.4, dash: '' };
    if (curve.isExtreme || curve.isExtendedRatio) return { stroke: '#475569', width: 1.4, dash: '2 3' };
    if (curve.isWarning) return { stroke: '#475569', width: 1.5, dash: '6 3' };
    return { stroke: '#94A3B8', width: 1.15, dash: '4 4' };
  }
  if (curve.isMedian) return { stroke: '#0F4C81', width: 2.6, dash: '' };
  if (curve.isExtendedRatio) return { stroke: '#BE123C', width: 1.7, dash: '3 3' };
  if (curve.isExtreme) return { stroke: '#E11D48', width: 1.5, dash: '5 3' };
  if (curve.isWarning) return { stroke: '#D97706', width: 1.6, dash: '6 3' };
  return { stroke: '#7CA3C8', width: 1.2, dash: '4 3' };
}

function CustomGrowthTooltip({ active = false, payload = [], label = null, curveMeta = [], rows = [], type, mode, referenceId }) {
  if (!active || label == null) return null;
  const targetX = Number(label);
  if (!Number.isFinite(targetX)) return null;

  const isLengthAxis = type === 'wflh';
  const isPma = referenceId === 'fenton2025';
  const rowPayload = payload?.[0]?.payload || {};

  const tolerance = isLengthAxis ? 0.8 : isPma ? 0.35 : 0.15;
  const nearRow = rows?.find(r => {
    const rx = isLengthAxis ? r.height : r.age;
    return rx != null && Math.abs(rx - targetX) < tolerance;
  });

  const headerPrimary = isLengthAxis
    ? `${formatNum(targetX, 1)} cm`
    : isPma
      ? `${formatNum(targetX, 1)} semanas IGc`
      : `${formatNum(targetX, 2)} anos`;

  const headerSub = isLengthAxis
    ? 'Comprimento / Estatura'
    : isPma
      ? 'Idade pós-menstrual'
      : formatAgeYearsMonths(targetX);

  const patientVal = type === 'wflh' ? nearRow?.weight : nearRow?.[type];

  const curveValues =
    mode === 'z'
      ? []
      : curveMeta
          .map(cm => ({ ...cm, val: rowPayload[cm.key] }))
          .filter(cm => Number.isFinite(cm.val))
          .sort((a, b) => b.sortKey - a.sortKey);

  return (
    <div className="bg-white/95 backdrop-blur-xs p-3 rounded-xl shadow-lg border border-slate-200 text-xs min-w-[190px] space-y-2">
      <div className="border-b border-slate-100 pb-1.5">
        <span className="font-bold text-slate-800 block text-xs">{headerPrimary}</span>
        <span className="text-[11px] text-slate-500 font-medium">{headerSub}</span>
      </div>

      {nearRow && nearRow.scores?.[type]?.z != null && (
        <div className="bg-teal-50 border border-teal-200 p-2 rounded-lg space-y-0.5">
          <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wide block">
            Paciente · {displayDate(nearRow.date)}
          </span>
          <div className="font-bold text-slate-900 text-sm">
            {formatNum(patientVal)} {TYPES[type].unit}
          </div>
          <div className="text-[11px] text-slate-700 font-medium">
            {formatPct(nearRow.scores[type].percentile)} · {formatZ(nearRow.scores[type].z)}
          </div>
        </div>
      )}

      {mode === 'z' ? (
        <div className="space-y-0.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
            Faixas de Escore Z
          </span>
          {[3, 2, 1, 0, -1, -2, -3].map(z => (
            <div key={z} className={`flex justify-between py-0.5 ${z === 0 ? 'font-bold text-[#164B73]' : 'text-slate-600'}`}>
              <span>{z > 0 ? `+${z}` : z} Z</span>
              <span>{z === 0 ? 'Mediana' : `${z} DP`}</span>
            </div>
          ))}
        </div>
      ) : curveValues.length > 0 ? (
        <div className="space-y-0.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
            Curvas {TYPES[type].label} ({TYPES[type].unit})
          </span>
          {curveValues.map(c => (
            <div
              key={c.key}
              className={`flex justify-between py-0.5 items-center gap-3 ${
                c.isMedian
                  ? 'font-bold text-[#164B73] bg-sky-50/80 px-1.5 rounded'
                  : c.isExtreme || c.isExtendedRatio
                    ? 'text-rose-700 font-medium'
                    : c.isWarning
                      ? 'text-amber-700'
                      : 'text-slate-600'
              }`}
            >
              <span>{c.label}:</span>
              <span className="font-mono">{formatNum(c.val)}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Custom prominent SVG marker for patient measurement(s) on the curve */
function PatientDot({ cx, cy, payload, monochrome }) {
  if (!Number.isFinite(cx) || !Number.isFinite(cy) || payload?.patient == null) return null;
  const fill = monochrome ? '#0F172A' : '#0D9488';
  const halo = monochrome ? '#64748B' : '#14B8A6';
  return (
    <g>
      <circle cx={cx} cy={cy} r={12} fill={halo} fillOpacity={0.2} />
      <circle cx={cx} cy={cy} r={6.5} fill={fill} stroke="#FFFFFF" strokeWidth={2.5} />
    </g>
  );
}

function GrowthPlot({
  rows,
  type,
  sex,
  reference,
  formatId,
  custom,
  customIsSds,
  mode,
  zoom,
  monochrome,
  ageWindow,
  wflhVariant,
}) {
  const refMeta = getReferenceMeta(reference);
  const isLengthAxis = type === 'wflh';
  const isPma = refMeta.axis === 'pmaWeeks';

  // Plotted patient measurements for current tab
  const points = useMemo(() => {
    return rows
      .filter(r => r.scores?.[type]?.z != null)
      .map(r => {
        const xVal = isLengthAxis ? r.height : r.age;
        const yVal = mode === 'z' ? r.scores[type].z : (isLengthAxis ? r.weight : r[type]);
        return { x: Math.round(xVal * 1000) / 1000, value: Math.round(yVal * 100) / 100, date: r.date };
      })
      .filter(p => Number.isFinite(p.x) && Number.isFinite(p.value))
      .sort((a, b) => a.x - b.x);
  }, [rows, type, mode, isLengthAxis]);

  // Generate full unclipped series from local engine (fast & synchronous)
  const { series, xDomain: fullDomain, xAxisLabel } = useMemo(() => {
    return generateAnthroChartSeries({
      referenceId: reference,
      sex,
      measure: type,
      wflhVariant,
      formatId,
      customValues: custom,
      customIsSds,
      ageWindow: null,
    });
  }, [reference, sex, type, wflhVariant, formatId, custom, customIsSds]);

  // Resolve clean X domain with comfortable margins so points are never glued to the Y axis!
  const domainX = useMemo(() => {
    const [fullMin, fullMax] = fullDomain;
    if (zoom && points.length > 0) {
      const minP = Math.min(...points.map(p => p.x));
      const maxP = Math.max(...points.map(p => p.x));
      const pad = isLengthAxis ? 8 : isPma ? 3 : Math.max(1, (maxP - minP) * 0.35 + 1);
      const lo = Math.max(fullMin, Math.floor((minP - pad) * 2) / 2);
      const hi = Math.min(fullMax, Math.ceil((maxP + pad) * 2) / 2);
      return lo < hi ? [lo, hi] : [fullMin, fullMax];
    }

    if (isLengthAxis || isPma) return [fullMin, fullMax];
    if (type === 'ofc' && (reference === 'who' || reference === 'cdc')) {
      return [0, reference === 'who' ? 5 : 3];
    }
    if (ageWindow === 'full') return [fullMin, fullMax];
    if (ageWindow !== 'auto') {
      const preset = AGE_WINDOWS.find(w => w.id === ageWindow);
      if (preset?.range) {
        const lo = Math.max(fullMin, preset.range[0]);
        const hi = Math.min(fullMax, preset.range[1]);
        if (lo < hi) return [lo, hi];
      }
    }

    // Smart auto window with breathing room around the patient's age
    if (points.length > 0) {
      const minP = Math.min(...points.map(p => p.x));
      const maxP = Math.max(...points.map(p => p.x));
      if (maxP <= 1.85 && fullMin < 2) return [fullMin, Math.min(2, fullMax)];
      if (maxP <= 4.75 && fullMin < 5) return [fullMin, Math.min(5, fullMax)];
      if (minP >= 5.5 && fullMax > 5) return [Math.max(fullMin, 5), fullMax];
      if (minP >= 2.3 && fullMax > 2) return [Math.max(fullMin, 2), fullMax];
    }
    return [fullMin, fullMax];
  }, [fullDomain, zoom, points, isLengthAxis, isPma, type, reference, ageWindow]);

  // Build unified Recharts dataset (one row per X, all curves as columns + patient column)
  // This guarantees 100% crisp Recharts rendering, accurate hover tooltips, and prominent dots!
  const { unifiedData, curveMeta, lastCurveRowIdx } = useMemo(() => {
    if (!series.length) return { unifiedData: [], curveMeta: [], lastCurveRowIdx: -1 };
    const [dMin, dMax] = domainX;

    // Group series by curve label (each label may have 1 or 2 segments, e.g., 0–2y and 2–19y)
    const byLabel = new Map();
    for (const s of series) {
      if (!byLabel.has(s.label)) {
        byLabel.set(s.label, {
          key: `c_${byLabel.size}`,
          label: s.label,
          sortKey: s.sortKey,
          isMedian: s.isMedian,
          isWarning: s.isWarning,
          isExtreme: s.isExtreme,
          isExtendedRatio: s.isExtendedRatio,
          segments: [],
        });
      }
      byLabel.get(s.label).segments.push(s);
    }

    const metaList = Array.from(byLabel.values()).sort((a, b) => a.sortKey - b.sortKey);
    const hasTwoSegments = metaList.some(m => m.segments.length >= 2);
    const splitX = hasTwoSegments ? metaList[0].segments[0].data.at(-1)?.x : null;
    const splitVisible = splitX != null && splitX > dMin + 0.01 && splitX < dMax - 0.01;

    // Collect clean X grid inside [dMin, dMax]
    const xSet = new Set([dMin, dMax]);
    for (const m of metaList) {
      for (const seg of m.segments) {
        for (const p of seg.data) {
          if (p.x >= dMin && p.x <= dMax) xSet.add(p.x);
        }
      }
    }

    // Build sorted rows for curves
    const sortedX = Array.from(xSet).sort((a, b) => a - b);
    const rowsOut = [];

    const makeCurveRow = (xVal, forceSegment = null) => {
      const row = { x: xVal };
      if (mode !== 'z') {
        for (const m of metaList) {
          let seg;
          if (forceSegment != null && m.segments[forceSegment]) {
            seg = m.segments[forceSegment];
          } else if (m.segments.length === 1) {
            seg = m.segments[0];
          } else {
            seg = xVal < splitX - 1e-6 ? m.segments[0] : m.segments[1];
          }
          const yVal = interpolateCurveY(seg?.data, xVal);
          if (yVal != null) row[m.key] = yVal;
        }
      }
      return row;
    };

    for (const xVal of sortedX) {
      if (splitVisible && Math.abs(xVal - splitX) < 1e-6) {
        // End of segment 0 (recumbent), null gap, start of segment 1 (standing)
        rowsOut.push(makeCurveRow(splitX, 0));
        rowsOut.push({ x: Math.round((splitX + 0.0005) * 10000) / 10000, isBreak: true });
        rowsOut.push(makeCurveRow(splitX, 1));
      } else {
        // When dMax == splitX (e.g. 0–2y view), force segment 0 (recumbent) at x = 2.0!
        const forceSeg = hasTwoSegments && splitX != null && Math.abs(dMax - splitX) < 1e-6 && Math.abs(xVal - splitX) < 1e-6 ? 0 : null;
        rowsOut.push(makeCurveRow(xVal, forceSeg));
      }
    }

    // Merge patient measurement points cleanly into the unified dataset
    for (const pt of points) {
      const existing = rowsOut.find(r => !r.isBreak && Math.abs(r.x - pt.x) < 1e-4);
      if (existing) {
        existing.patient = pt.value;
      } else {
        const ptRow = makeCurveRow(pt.x);
        ptRow.patient = pt.value;
        rowsOut.push(ptRow);
      }
    }

    rowsOut.sort((a, b) => a.x - b.x);

    // Find the last row index inside [dMin, dMax] that has curve data (for right-edge labels)
    let lastIdx = -1;
    for (let i = rowsOut.length - 1; i >= 0; i--) {
      if (!rowsOut[i].isBreak && rowsOut[i].x <= dMax + 1e-4 && rowsOut[i][metaList[0]?.key] != null) {
        lastIdx = i;
        break;
      }
    }

    return { unifiedData: rowsOut, curveMeta: metaList, lastCurveRowIdx: lastIdx };
  }, [series, domainX, points, mode]);

  // Compute Y-axis domain strictly from visible curves + patient points
  const domainY = useMemo(() => {
    if (mode === 'z') {
      const zVals = [-3.2, 3.2, ...points.map(p => p.value)];
      return [Math.floor(Math.min(...zVals) - 0.3), Math.ceil(Math.max(...zVals) + 0.3)];
    }
    const vals = [];
    for (const row of unifiedData) {
      if (row.isBreak) continue;
      for (const cm of curveMeta) {
        if (Number.isFinite(row[cm.key])) vals.push(row[cm.key]);
      }
      if (Number.isFinite(row.patient)) vals.push(row.patient);
    }
    if (!vals.length) return [0, 30];
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const pad = Math.max((max - min) * 0.08, 0.8);
    return [Math.max(0, Math.floor(min - pad)), Math.ceil(max + pad)];
  }, [mode, unifiedData, curveMeta, points]);

  if (!unifiedData.length) {
    return (
      <div className="growth-empty">
        <Info className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
        <p>Não há curvas para esta medida na referência selecionada.</p>
      </div>
    );
  }

  const showTwoYearSplit =
    !isLengthAxis &&
    !isPma &&
    (reference === 'who' || reference === 'klinefelter') &&
    domainX[0] < 2 &&
    domainX[1] > 2;

  return (
    <div
      className="growth-plot"
      role="img"
      aria-label={`Gráfico de ${TYPES[type].label}, ${mode === 'z' ? 'escore Z' : 'curvas de referência'} ${refMeta.shortLabel}. ${rows.length} medições.`}
    >
      <ResponsiveContainer width="100%" height={440}>
        <ComposedChart data={unifiedData} margin={{ top: 18, right: 56, bottom: 28, left: 6 }}>
          <CartesianGrid stroke="#e7edf4" strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="x"
            domain={domainX}
            allowDataOverflow
            tickCount={7}
            tick={{ fontSize: 11, fill: '#475569' }}
            tickFormatter={v => formatNum(v, isLengthAxis || isPma ? 0 : 1)}
            label={{
              value: xAxisLabel,
              position: 'insideBottom',
              offset: -10,
              fontSize: 11,
              fill: '#334155',
              fontWeight: 600,
            }}
          />
          <YAxis
            type="number"
            domain={domainY}
            allowDataOverflow
            width={50}
            tick={{ fontSize: 11, fill: '#475569' }}
            tickFormatter={v => formatNum(v, 1)}
            label={{
              value: mode === 'z' ? 'Escore Z (DP)' : `${TYPES[type].label} (${TYPES[type].unit})`,
              angle: -90,
              position: 'insideLeft',
              offset: 10,
              fontSize: 11,
              fill: '#334155',
              fontWeight: 600,
            }}
          />
          <Tooltip
            cursor={{ stroke: '#94A3B8', strokeDasharray: '3 3' }}
            content={
              <CustomGrowthTooltip
                curveMeta={curveMeta}
                rows={rows}
                type={type}
                mode={mode}
                referenceId={reference}
              />
            }
          />

          {showTwoYearSplit && (
            <ReferenceLine
              x={2}
              stroke="#94A3B8"
              strokeDasharray="2 4"
              strokeWidth={1}
              label={{ value: '2a', position: 'insideTopRight', fontSize: 10, fill: '#64748B' }}
            />
          )}

          {mode === 'z'
            ? [-3, -2, -1, 0, 1, 2, 3].map(z => (
                <ReferenceLine
                  key={z}
                  y={z}
                  stroke={
                    monochrome
                      ? z === 0 ? '#0F172A' : '#94A3B8'
                      : z === 0
                        ? '#0F4C81'
                        : Math.abs(z) === 3
                          ? '#E11D48'
                          : Math.abs(z) === 2
                            ? '#D97706'
                            : '#CBD5E1'
                  }
                  strokeDasharray={z === 0 ? '' : '4 4'}
                  strokeWidth={z === 0 ? 2.2 : Math.abs(z) >= 2 ? 1.5 : 1}
                  label={{
                    value: `${z > 0 ? `+${z}` : z} Z`,
                    position: 'right',
                    fontSize: 10,
                    fill: z === 0 ? '#0F4C81' : '#64748B',
                    fontWeight: z === 0 ? 700 : 500,
                  }}
                />
              ))
            : curveMeta.map(cm => {
                const st = getCurveStroke(cm, monochrome);
                return (
                  <Line
                    key={cm.key}
                    dataKey={cm.key}
                    name={cm.label}
                    type="linear"
                    connectNulls={false}
                    dot={false}
                    activeDot={false}
                    stroke={st.stroke}
                    strokeWidth={st.width}
                    strokeDasharray={st.dash}
                    isAnimationActive={false}
                    label={({ x, y, index }) =>
                      index === lastCurveRowIdx && Number.isFinite(x) && Number.isFinite(y) ? (
                        <text
                          x={x + 6}
                          y={y + 3}
                          fill={st.stroke}
                          fontSize={10}
                          fontWeight={cm.isMedian ? 700 : 600}
                        >
                          {cm.label}
                        </text>
                      ) : null
                    }
                  />
                );
              })}

          {/* Patient points + longitudinal trajectory line */}
          <Line
            dataKey="patient"
            name="Paciente"
            type="linear"
            connectNulls
            stroke={monochrome ? '#0F172A' : '#0D9488'}
            strokeWidth={2.5}
            dot={<PatientDot monochrome={monochrome} />}
            activeDot={{ r: 8, fill: monochrome ? '#0F172A' : '#0F4C81', stroke: '#FFFFFF', strokeWidth: 2.5 }}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="growth-legend flex-wrap">
        {mode === 'centiles' &&
          curveMeta.map(item => (
            <span
              key={item.key}
              className={
                item.isMedian
                  ? 'font-bold text-[#0F4C81] bg-sky-50 border-sky-200'
                  : item.isExtreme || item.isExtendedRatio
                    ? 'text-rose-700 bg-rose-50/70 border-rose-200'
                    : item.isWarning
                      ? 'text-amber-800 bg-amber-50/70 border-amber-200'
                      : ''
              }
            >
              {item.label}
            </span>
          ))}
        <strong className="flex items-center gap-1.5 text-teal-800">
          <i className="w-2.5 h-2.5 rounded-full bg-teal-600 inline-block ring-2 ring-teal-200 not-italic" />
          Paciente ({points.length})
        </strong>
      </div>
    </div>
  );
}

export default function IMC() {
  const [reference, setReference] = useState('who');
  const [formatId, setFormatId] = useState('who-z');
  const [customInput, setCustomInput] = useState('3;10;25;50;75;90;97');
  const [custom, setCustom] = useState('3;10;25;50;75;90;97');
  const [customIsSds, setCustomIsSds] = useState(false);
  const [showChartConfig, setShowChartConfig] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [ageMode, setAgeMode] = useState('age'); // 'age' | 'birthDate'
  const [ageYears, setAgeYears] = useState('');
  const [ageMonths, setAgeMonths] = useState('');
  const [rows, setRows] = useState([]);
  const [type, setType] = useState('bmi');
  const [mode, setMode] = useState('centiles');
  const [ageWindow, setAgeWindow] = useState('auto');
  const [wflhVariant, setWflhVariant] = useState('wfl');
  const [zoom, setZoom] = useState(false);
  const [monochrome, setMonochrome] = useState(false);
  const [error, setError] = useState('');
  const [resetPending, setResetPending] = useState(false);
  const { isFavorite, toggleFavorite } = usePageFavorites();

  const refMeta = getReferenceMeta(reference);
  const isFenton = reference === 'fenton2025';
  const sorted = useMemo(() => [...rows].sort((a, b) => a.age - b.age), [rows]);
  const lastAny = sorted.at(-1) || null;
  const last = useMemo(() => sorted.filter(row => row.scores?.[type]?.z != null).at(-1) || null, [sorted, type]);

  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }));
    setError('');
  };

  const groupedReferences = useMemo(() => {
    const groups = new Map();
    for (const ref of ANTHRO_REFERENCES) {
      if (!groups.has(ref.group)) groups.set(ref.group, []);
      groups.get(ref.group).push(ref);
    }
    return Array.from(groups.entries());
  }, []);

  const liveBmiPreview = useMemo(() => {
    if (form.measurement !== 'combined') return null;
    const h = Number(String(form.height).replace(',', '.'));
    const w = Number(String(form.weight).replace(',', '.'));
    if (h > 30 && h < 250 && w > 0.3 && w < 250) {
      return (w / ((h / 100) ** 2)).toFixed(2);
    }
    return null;
  }, [form.measurement, form.height, form.weight]);

  function handleReferenceChange(nextRefId) {
    const meta = getReferenceMeta(nextRefId);
    setReference(nextRefId);
    setError('');
    setAgeWindow('auto');

    let nextSex = form.sex;
    if (!meta.sexes.includes(nextSex)) {
      nextSex = meta.sexes[0];
    }

    if (nextRefId === 'cdc' && formatId === 'who-z') {
      setFormatId('five-percent-centiles');
    } else if (nextRefId === 'who' && formatId === 'five-percent-centiles') {
      setFormatId('who-z');
    }

    const supportsCombined = meta.measures.includes('weight') && meta.measures.includes('height');
    const nextMeasurement = supportsCombined ? 'combined' : meta.measures[0];
    const nextType = meta.measures.includes(type) ? type : meta.measures[0];

    setForm(f => ({
      ...f,
      sex: nextSex,
      measurement: nextMeasurement,
    }));
    setType(nextType);
  }

  function submit(event) {
    event.preventDefault();
    try {
      const parseNum = val => {
        const s = String(val ?? '').trim();
        if (!s) return null;
        if (!/^\d+(?:[.,]\d+)?$/.test(s)) return NaN;
        return Number(s.replace(',', '.'));
      };

      let birthDateToUse = form.birthDate;
      let pmaWeeksDirect = null;

      if (isFenton) {
        const pw = parseInt(form.pmaWeeks, 10);
        const pd = parseInt(form.pmaDays, 10) || 0;
        if (!Number.isFinite(pw) || pw < 22 || pw > 50 || pd < 0 || pd > 6) {
          throw new Error('Informe uma idade pós-menstrual válida entre 22 sem 3 d e 50 sem.');
        }
        pmaWeeksDirect = pw + pd / 7;
        birthDateToUse = form.measureDate;
      } else {
        if (ageMode === 'age') {
          const y = parseInt(ageYears, 10);
          const m = parseInt(ageMonths, 10);
          if (isNaN(y) && isNaN(m)) {
            throw new Error('Informe a idade do paciente (anos e/ou meses).');
          }
          birthDateToUse = getBirthDateFromAge(ageYears, ageMonths, form.measureDate);
          if (!birthDateToUse) throw new Error('Informe uma idade válida para o paciente.');
        } else if (!birthDateToUse) {
          throw new Error('Informe a data de nascimento do paciente.');
        }
        if (!form.measureDate) throw new Error('Informe a data da medição.');
        if (form.measureDate < birthDateToUse) {
          throw new Error('A data da medição deve ser igual ou posterior à data de nascimento.');
        }
      }

      let height = null;
      let weight = null;
      let bmi = null;
      let ofc = null;

      if (form.measurement === 'combined') {
        height = parseNum(form.height);
        weight = parseNum(form.weight);
        ofc = parseNum(form.ofc);
        if (Number.isNaN(height) || Number.isNaN(weight) || Number.isNaN(ofc)) {
          throw new Error('Verifique se os valores numéricos foram digitados corretamente.');
        }
        if (height == null && weight == null && ofc == null) {
          throw new Error('Informe pelo menos peso, altura ou perímetro cefálico.');
        }
      } else {
        const v = parseNum(form.value);
        if (v == null || !Number.isFinite(v)) {
          throw new Error(`Informe um valor válido para ${TYPES[form.measurement]?.label}.`);
        }
        if (form.measurement === 'height') height = v;
        else if (form.measurement === 'weight') weight = v;
        else if (form.measurement === 'bmi') bmi = v;
        else if (form.measurement === 'ofc') ofc = v;
      }

      const result = evaluateAnthroVisit({
        referenceId: reference,
        sex: form.sex,
        birthDate: birthDateToUse,
        measureDate: form.measureDate,
        gestationWeeks: form.gestationWeeks,
        gestationDays: form.gestationDays,
        pmaWeeksDirect,
        measurement: form.measurement,
        height,
        weight,
        bmi,
        ofc,
      });

      set('birthDate', birthDateToUse);
      if (result.wflhSubType) {
        setWflhVariant(result.wflhSubType);
      }

      if (form.measurement === 'combined') {
        if (result.scores.bmi?.z != null) setType('bmi');
        else if (result.scores.wflh?.z != null) setType('wflh');
        else if (result.scores.weight?.z != null) setType('weight');
        else if (result.scores.height?.z != null) setType('height');
        else if (result.scores.ofc?.z != null) setType('ofc');
      } else if (result.scores[form.measurement]?.z != null) {
        setType(form.measurement);
      }

      setRows(previous => [...previous, result]);
      setError('');
      setResetPending(false);
    } catch (e) {
      setError(e.message);
    }
  }

  function reset() {
    if (rows.length && !resetPending) {
      setResetPending(true);
      return;
    }
    setRows([]);
    setForm(initialForm());
    setAgeYears('');
    setAgeMonths('');
    setError('');
    setResetPending(false);
    setAgeWindow('auto');
  }

  const diagnosisInfo = useMemo(() => {
    if (!last || !last.scores?.[type]) return null;
    return getNutritionalDiagnosis({
      type,
      age: isFenton ? null : last.age,
      z: last.scores[type].z,
      percentile: last.scores[type].percentile,
      obesityMetrics: last.scores[type].obesityMetrics,
    });
  }, [last, type, isFenton]);

  const visitSummaryCards = useMemo(() => {
    if (!lastAny) return [];
    const order = ['bmi', 'height', 'weight', 'wflh', 'ofc'];
    return order
      .filter(k => lastAny.scores?.[k]?.z != null)
      .map(k => ({
        key: k,
        label: k === 'wflh' ? (lastAny.wflhSubType === 'wfl' ? 'Peso/Comp.' : 'Peso/Est.') : TYPES[k].label,
        value: k === 'wflh' ? lastAny.weight : lastAny[k],
        unit: TYPES[k].unit,
        score: lastAny.scores[k],
      }));
  }, [lastAny]);

  const activeBmiMetrics = lastAny?.scores?.bmi?.obesityMetrics || null;
  const supportsCombined = refMeta.measures.includes('weight') && refMeta.measures.includes('height');
  const activeFormatLabel = ANTHRO_CHART_FORMATS.find(f => f.id === formatId)?.label || 'Curvas';
  const activeWindowLabel = AGE_WINDOWS.find(w => w.id === ageWindow)?.label || 'Automático';

  return (
    <div className="clinical-page growth-workspace">
      <PageHeader
        kind="calculator"
        eyebrow="Acompanhamento do crescimento"
        title="IMC e Curvas de Crescimento"
        description="Calcule IMC, escore Z, percentis e acompanhe a evolução de estatura, peso e perímetro cefálico com as curvas oficiais OMS, CDC 2022, Fenton 2025 e síndromes genéticas."
      >
        <button
          className="growth-favorite"
          aria-label="Favoritar IMC"
          aria-pressed={isFavorite('/imc')}
          onClick={() => toggleFavorite('/imc')}
        >
          <Star size={16} fill={isFavorite('/imc') ? 'currentColor' : 'none'} />
          Favoritos
        </button>
      </PageHeader>

      <div className="growth-workbench">
        {/* ── Painel de Entrada ────────────────────────────────────────── */}
        <aside className="growth-entry clinical-card">
          <div className="growth-panel-title">
            <div>
              <h2>Nova medição</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Parâmetros antropométricos</p>
            </div>
            <TrendingUp size={22} className="text-[#20A6A6]" />
          </div>

          <form onSubmit={submit} noValidate>
            <fieldset className="space-y-4">
              <label className="field-label">
                Referência de crescimento
                <select
                  aria-label="Referência de crescimento"
                  value={reference}
                  disabled={rows.length > 0}
                  onChange={e => handleReferenceChange(e.target.value)}
                >
                  {groupedReferences.map(([group, items]) => (
                    <optgroup key={group} label={group}>
                      {items.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              {isFenton ? (
                <div className="bg-sky-50/70 p-3.5 rounded-xl border border-sky-200 space-y-2.5">
                  <span className="text-xs font-bold text-[#164B73] block">
                    Idade Pós-Menstrual (22 sem 3 d a 50 sem)
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 block mb-1">
                        Semanas
                      </label>
                      <input
                        type="number"
                        min="22"
                        max="50"
                        value={form.pmaWeeks}
                        onChange={e => set('pmaWeeks', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 block mb-1">
                        Dias (0 a 6)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="6"
                        value={form.pmaDays}
                        onChange={e => set('pmaDays', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/90 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#164B73]">Idade do Paciente</span>
                    <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg text-xs font-semibold">
                      <button
                        type="button"
                        disabled={rows.length > 0}
                        onClick={() => {
                          setAgeMode('age');
                          if (form.birthDate) {
                            const a = getAgeFromBirthDate(form.birthDate, form.measureDate);
                            if (a) {
                              setAgeYears(String(a.years));
                              setAgeMonths(String(a.months));
                            }
                          }
                        }}
                        className={`px-2.5 py-1 rounded-md transition-all ${
                          ageMode === 'age'
                            ? 'bg-white text-[#164B73] shadow-xs font-bold'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Por Idade
                      </button>
                      <button
                        type="button"
                        disabled={rows.length > 0}
                        onClick={() => {
                          setAgeMode('birthDate');
                          if ((ageYears || ageMonths) && !form.birthDate) {
                            const b = getBirthDateFromAge(ageYears, ageMonths, form.measureDate);
                            set('birthDate', b);
                          }
                        }}
                        className={`px-2.5 py-1 rounded-md transition-all ${
                          ageMode === 'birthDate'
                            ? 'bg-white text-[#164B73] shadow-xs font-bold'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Por Data de Nasc.
                      </button>
                    </div>
                  </div>

                  {ageMode === 'age' ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="text-[11px] font-medium text-slate-500 block mb-1">
                            Anos
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="21"
                            placeholder="Ex.: 5"
                            value={ageYears}
                            disabled={rows.length > 0}
                            onChange={e => {
                              const y = e.target.value;
                              setAgeYears(y);
                              const b = getBirthDateFromAge(y, ageMonths, form.measureDate);
                              set('birthDate', b);
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-medium text-slate-500 block mb-1">
                            Meses (0 a 11)
                          </label>
                          <input
                            type="number"
                            min="0"
                            max="11"
                            placeholder="Ex.: 4"
                            value={ageMonths}
                            disabled={rows.length > 0}
                            onChange={e => {
                              const m = e.target.value;
                              setAgeMonths(m);
                              const b = getBirthDateFromAge(ageYears, m, form.measureDate);
                              set('birthDate', b);
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                          />
                        </div>
                      </div>
                      {form.birthDate && (
                        <p className="text-[11px] text-slate-500 flex items-center gap-1">
                          <span>Nascimento estimado:</span>
                          <strong className="text-slate-700">{displayDate(form.birthDate)}</strong>
                        </p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <label className="field-label mb-1">
                        Data de nascimento
                        <input
                          type="date"
                          value={form.birthDate}
                          max={localDate()}
                          disabled={rows.length > 0}
                          onChange={e => {
                            const b = e.target.value;
                            set('birthDate', b);
                            const a = getAgeFromBirthDate(b, form.measureDate);
                            if (a) {
                              setAgeYears(String(a.years));
                              setAgeMonths(String(a.months));
                            }
                          }}
                        />
                      </label>
                      {form.birthDate && (
                        <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                          <span>Idade cronológica:</span>
                          <strong className="text-slate-700">
                            {(() => {
                              const a = getAgeFromBirthDate(form.birthDate, form.measureDate);
                              if (!a) return '—';
                              return `${a.years} ${a.years === 1 ? 'ano' : 'anos'} e ${a.months} ${a.months === 1 ? 'mês' : 'meses'}`;
                            })()}
                          </strong>
                        </p>
                      )}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-200/80">
                    <label className="field-label">
                      Data da medição
                      <input
                        type="date"
                        value={form.measureDate}
                        max={localDate()}
                        onChange={e => {
                          const mDate = e.target.value;
                          set('measureDate', mDate);
                          if (ageMode === 'age' && (ageYears || ageMonths)) {
                            const b = getBirthDateFromAge(ageYears, ageMonths, mDate);
                            set('birthDate', b);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}

              <label className="field-label">
                Sexo biológico
                <select
                  value={form.sex}
                  disabled={rows.length > 0 || refMeta.sexes.length === 1}
                  onChange={e => set('sex', e.target.value)}
                >
                  <option value="M" disabled={!refMeta.sexes.includes('M')}>Masculino</option>
                  <option value="F" disabled={!refMeta.sexes.includes('F')}>Feminino</option>
                </select>
              </label>

              {rows.length > 0 && (
                <p className="text-xs text-muted-foreground bg-slate-50 p-2 rounded border border-slate-200">
                  Referência, nascimento e sexo fixados na sessão. Use “Novo acompanhamento” para trocar de paciente.
                </p>
              )}

              {!isFenton && (
                <details className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <summary className="text-xs font-semibold text-primary cursor-pointer hover:underline">
                    Prematuridade / Idade corrigida (opcional · IG atual: {form.gestationWeeks}s {form.gestationDays}d)
                  </summary>
                  <div className="growth-form-pair mt-2.5 pt-2 border-t border-slate-200">
                    <label className="field-label">
                      IG ao nascer (sem)
                      <input
                        type="number"
                        min="22"
                        max="44"
                        value={form.gestationWeeks}
                        disabled={rows.length > 0}
                        onChange={e => set('gestationWeeks', Number(e.target.value))}
                      />
                    </label>
                    <label className="field-label">
                      Dias (0–6)
                      <input
                        type="number"
                        min="0"
                        max="6"
                        value={form.gestationDays}
                        disabled={rows.length > 0}
                        onChange={e => set('gestationDays', Number(e.target.value))}
                      />
                    </label>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Se IG &lt; 37 semanas e idade &lt; 24 meses, o cálculo ajusta automaticamente para a idade corrigida (40 semanas).
                  </p>
                </details>
              )}

              <label className="field-label">
                Modo de entrada
                <select
                  value={form.measurement}
                  onChange={e => {
                    set('measurement', e.target.value);
                    if (e.target.value !== 'combined' && refMeta.measures.includes(e.target.value)) {
                      setType(e.target.value);
                    }
                  }}
                >
                  {supportsCombined && (
                    <option value="combined">
                      Consulta completa (Peso + Altura{refMeta.measures.includes('ofc') ? ' + PC' : ''} → IMC)
                    </option>
                  )}
                  {refMeta.measures
                    .filter(k => k !== 'wflh')
                    .map(key => (
                      <option key={key} value={key}>
                        Apenas {TYPES[key].label} ({TYPES[key].unit})
                      </option>
                    ))}
                </select>
              </label>

              {form.measurement === 'combined' ? (
                <div className="space-y-3">
                  <div className="growth-form-pair">
                    <label className="field-label">
                      Altura / Comp. (cm)
                      <input
                        inputMode="decimal"
                        placeholder="Ex.: 112,5"
                        value={form.height}
                        onChange={e => set('height', e.target.value)}
                      />
                    </label>
                    <label className="field-label">
                      Peso (kg)
                      <input
                        inputMode="decimal"
                        placeholder="Ex.: 20,4"
                        value={form.weight}
                        onChange={e => set('weight', e.target.value)}
                      />
                    </label>
                  </div>

                  {refMeta.measures.includes('ofc') && (
                    <label className="field-label">
                      Perímetro cefálico (cm · opcional)
                      <input
                        inputMode="decimal"
                        placeholder="Ex.: 46,5"
                        value={form.ofc}
                        onChange={e => set('ofc', e.target.value)}
                      />
                    </label>
                  )}

                  {liveBmiPreview && refMeta.measures.includes('bmi') && (
                    <div className="text-xs font-medium text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center justify-between">
                      <span>IMC instantâneo:</span>
                      <span className="font-bold">{liveBmiPreview.replace('.', ',')} kg/m²</span>
                    </div>
                  )}
                </div>
              ) : (
                <label className="field-label">
                  Valor ({TYPES[form.measurement]?.unit})
                  <input
                    inputMode="decimal"
                    placeholder="Digite a medida"
                    value={form.value}
                    onChange={e => set('value', e.target.value)}
                  />
                </label>
              )}

              <p className="text-xs text-muted-foreground leading-relaxed">
                Comprimento deitado recomendado antes de 2 anos e estatura em pé a partir de 2 anos.
              </p>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg p-3">
                  {error}
                </p>
              )}

              <button className="growth-primary" type="submit">
                <Plus size={17} />
                Calcular e plotar na curva
              </button>

              <button className="growth-reset" type="button" onClick={reset}>
                <RotateCcw size={15} />
                {resetPending ? 'Confirmar: apagar medições' : 'Novo acompanhamento'}
              </button>

              {resetPending && (
                <button
                  type="button"
                  className="text-sm text-primary font-semibold hover:underline block text-center w-full"
                  onClick={() => setResetPending(false)}
                >
                  Cancelar limpeza
                </button>
              )}
            </fieldset>
          </form>

          <div className="growth-help">
            <strong>Ferramentas relacionadas</strong>
            <Link to="/alvo-parental">Altura-alvo parental →</Link>
            <Link to="/perimetro-cefalico">Perímetro cefálico rápido →</Link>
            <Link to="/idade-gestacional-corrigida">Idade gestacional corrigida →</Link>
            <Link to="/pressao-arterial">Pressão arterial pediátrica →</Link>
          </div>
        </aside>

        {/* ── Painel de Resultados e Curvas Interativas ────────────────── */}
        <section className="growth-chart-panel clinical-card">
          {/* Cards de todos os índices da última medição */}
          {visitSummaryCards.length > 0 && (
            <div className="mb-5 space-y-2.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold text-[#164B73] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                  Resultados · {formatAgeYearsMonths(lastAny)}
                  {lastAny.ageInfo?.usedCorrectedAge && !isFenton && (
                    <span className="ml-1 px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">
                      Idade corrigida
                    </span>
                  )}
                </span>
                <span className="text-[11px] text-slate-500">
                  Clique no indicador para ver a curva
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {visitSummaryCards.map(card => {
                  const isActive = type === card.key;
                  const z = card.score.z;
                  const zTone =
                    z == null
                      ? 'text-slate-600'
                      : Math.abs(z) > 3
                        ? 'text-rose-700'
                        : Math.abs(z) > 2
                          ? 'text-amber-700'
                          : 'text-emerald-700';
                  return (
                    <button
                      key={card.key}
                      type="button"
                      onClick={() => setType(card.key)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-sky-50/90 border-[#20A6A6] ring-1 ring-[#20A6A6]/40 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <span className="text-[11px] font-bold text-slate-500 block truncate">
                        {card.label}
                      </span>
                      <span className="text-base font-extrabold text-slate-900 block mt-0.5">
                        {formatNum(card.value)} <small className="font-semibold text-slate-500">{card.unit}</small>
                      </span>
                      <div className="mt-1 flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[#164B73]">{formatPct(card.score.percentile)}</span>
                        <span className={zTone}>{formatZ(z)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Abas das Curvas */}
          <div className="growth-chart-tabs" aria-label="Medida do gráfico">
            {refMeta.measures.map(key => (
              <button
                key={key}
                type="button"
                aria-pressed={type === key}
                onClick={() => setType(key)}
              >
                {TYPES[key].label}
              </button>
            ))}
          </div>

          {/* Cabeçalho da Curva + Mini Botão de Configuração */}
          <div className="growth-chart-heading mb-3">
            <div>
              <p className="eyebrow">
                {refMeta.shortLabel} · {form.sex === 'M' ? 'Masculino' : 'Feminino'}
              </p>
              <h2>
                {type === 'wflh'
                  ? (wflhVariant === 'wfl' ? 'Peso para comprimento (< 2 anos)' : 'Peso para estatura (2–5 anos)')
                  : `${TYPES[type].label} por ${isFenton ? 'idade pós-menstrual' : 'idade'}`}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="growth-session-count">
                {rows.length} {rows.length === 1 ? 'medição' : 'medições'}
              </span>
              <button
                type="button"
                onClick={() => setShowChartConfig(v => !v)}
                aria-expanded={showChartConfig}
                aria-label="Configurar formato das curvas e recorte de idade"
                title={`${activeFormatLabel} · Recorte: ${activeWindowLabel}`}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                  showChartConfig
                    ? 'bg-[#164B73] text-white border-[#164B73]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#20A6A6] hover:text-[#164B73]'
                }`}
              >
                {showChartConfig ? <X size={14} /> : <SlidersHorizontal size={14} />}
                <span className="hidden sm:inline">Configurar</span>
              </button>
            </div>
          </div>

          {/* Mini Painel Retrátil de Configuração das Curvas */}
          {showChartConfig && (
            <div className="mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="field-label">
                  Formato das curvas
                  <select
                    value={formatId}
                    onChange={e => {
                      setFormatId(e.target.value);
                      if (e.target.value !== 'custom') setCustomIsSds(false);
                    }}
                  >
                    {ANTHRO_CHART_FORMATS.map(f => (
                      <option
                        key={f.id}
                        value={f.id}
                        disabled={f.id === 'cdc-obesity-extended' && type !== 'bmi'}
                      >
                        {f.label}
                      </option>
                    ))}
                  </select>
                </label>

                {type === 'wflh' ? (
                  <label className="field-label">
                    Subcurva Peso/Estatura
                    <select value={wflhVariant} onChange={e => setWflhVariant(e.target.value)}>
                      <option value="wfl">Peso para comprimento (&lt; 2 anos · deitado)</option>
                      {(reference === 'who' || reference === 'cdc') && (
                        <option value="wfh">Peso para estatura (2–5 anos · em pé)</option>
                      )}
                    </select>
                  </label>
                ) : !isFenton && !(type === 'ofc' && (reference === 'who' || reference === 'cdc')) ? (
                  <label className="field-label">
                    Recorte de idade no gráfico
                    <select value={ageWindow} onChange={e => setAgeWindow(e.target.value)}>
                      {AGE_WINDOWS.map(w => (
                        <option key={w.id} value={w.id}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>

              {formatId === 'custom' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200">
                  <label className="field-label">
                    Unidade
                    <select
                      value={customIsSds ? 'z' : 'p'}
                      onChange={e => {
                        const isZ = e.target.value === 'z';
                        setCustomIsSds(isZ);
                        const def = isZ ? '-3;-2;-1;0;1;2;3' : '3;10;25;50;75;90;97';
                        setCustom(def);
                        setCustomInput(def);
                      }}
                    >
                      <option value="p">Percentis (0,1–99,9)</option>
                      <option value="z">Escore Z (-4 a +4)</option>
                    </select>
                  </label>
                  <label className="field-label sm:col-span-2">
                    Valores separados por ponto e vírgula (;)
                    <div className="flex gap-2">
                      <input value={customInput} onChange={e => setCustomInput(e.target.value)} />
                      <button type="button" className="filter-toggle shrink-0" onClick={() => setCustom(customInput)}>
                        Aplicar
                      </button>
                    </div>
                  </label>
                </div>
              )}

              <div className="growth-chart-controls pt-2 border-t border-slate-200 !mb-0">
                <button type="button" aria-pressed={mode === 'centiles'} onClick={() => setMode('centiles')}>
                  Curvas de referência
                </button>
                <button type="button" aria-pressed={mode === 'z'} onClick={() => setMode('z')}>
                  Evolução em Escore Z
                </button>
                <label>
                  <input
                    type="checkbox"
                    checked={monochrome}
                    onChange={e => setMonochrome(e.target.checked)}
                  />
                  Monocromático
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={zoom}
                    onChange={e => setZoom(e.target.checked)}
                  />
                  Aproximar medições
                </label>
              </div>
            </div>
          )}

          <GrowthPlot
            reference={reference}
            sex={form.sex}
            type={type}
            rows={sorted}
            formatId={formatId}
            custom={custom}
            customIsSds={customIsSds}
            mode={mode}
            zoom={zoom}
            monochrome={monochrome}
            ageWindow={ageWindow}
            wflhVariant={wflhVariant}
          />

          {!last && (
            <p className="growth-empty">
              Preencha os dados antropométricos ao lado e clique em <strong>Calcular e plotar na curva</strong> para ver o percentil, o escore Z e o laudo nutricional.
            </p>
          )}

          {/* Laudo Clínico + Métricas Estendidas de Obesidade */}
          {last && (
            <div className="space-y-3 mt-4">
              {diagnosisInfo && (
                <div className="p-4 rounded-xl border bg-card shadow-sm space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-primary" />
                      <span className="text-xs font-bold text-foreground uppercase tracking-wide">
                        Classificação Nutricional · {TYPES[type].label}
                      </span>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${diagnosisInfo.badge}`}>
                      {diagnosisInfo.label}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Conduta recomendada: </strong>
                    {diagnosisInfo.conduta}
                  </p>
                </div>
              )}

              {activeBmiMetrics && (type === 'bmi' || activeBmiMetrics.pctP95 >= 95 || activeBmiMetrics.pctMedian < 85) && (
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/75 space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Scale className="w-4 h-4 text-[#164B73]" />
                      <span className="text-xs font-bold text-[#164B73] uppercase tracking-wide">
                        Métricas Estendidas de IMC e Obesidade
                      </span>
                    </div>
                    {activeBmiMetrics.cdcExtendedZ != null && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                        CDC 2022 Extended BMI-Z ativo
                      </span>
                    )}
                    {activeBmiMetrics.sd23Applied && (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                        Correção OMS SD23 (|Z| &gt; 3)
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">IMC Mediano (P50)</span>
                      <strong className="text-sm text-slate-900">{formatNum(activeBmiMetrics.medianBmi)} kg/m²</strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">% da Mediana (%mBMI)</span>
                      <strong className="text-sm text-slate-900">{formatNum(activeBmiMetrics.pctMedian, 1)}%</strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">% do P95 (Obesidade)</span>
                      <strong className={`text-sm ${activeBmiMetrics.pctP95 >= 120 ? 'text-rose-700' : activeBmiMetrics.pctP95 >= 100 ? 'text-orange-700' : 'text-slate-900'}`}>
                        {activeBmiMetrics.pctP95 != null ? `${formatNum(activeBmiMetrics.pctP95, 1)}%` : '—'}
                      </strong>
                      {activeBmiMetrics.p95Bmi != null && (
                        <span className="text-[10px] text-slate-400 block">P95 = {formatNum(activeBmiMetrics.p95Bmi)}</span>
                      )}
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                      <span className="text-[11px] text-slate-500 block">
                        {activeBmiMetrics.modifiedZ != null ? 'IMC-Z Modificado (CDC)' : 'Dist. da mediana (ln)'}
                      </span>
                      <strong className="text-sm text-slate-900">
                        {activeBmiMetrics.modifiedZ != null
                          ? formatZ(activeBmiMetrics.modifiedZ)
                          : `${activeBmiMetrics.pctDistMedian > 0 ? '+' : ''}${formatNum(activeBmiMetrics.pctDistMedian, 1)}%`}
                      </strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* ── Tabela Longitudinal da Sessão ──────────────────────────────── */}
      <section className="clinical-card mt-6">
        <div className="growth-panel-title">
          <div>
            <h2>Medições do acompanhamento</h2>
            <span className="text-xs text-muted-foreground">Histórico longitudinal mantido apenas nesta sessão</span>
          </div>
          <span className="text-xs font-medium text-muted-foreground bg-slate-100 px-2.5 py-1 rounded-full">
            {rows.length} {rows.length === 1 ? 'registro' : 'registros'}
          </span>
        </div>

        {rows.length ? (
          <div className="growth-table-scroll">
            <table className="growth-table">
              <caption className="sr-only">Valores, percentis e escore Z de {TYPES[type].label}</caption>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>{isFenton ? 'IG Pós-Menstrual' : 'Idade'}</th>
                  <th>Altura (cm)</th>
                  <th>Peso (kg)</th>
                  <th>IMC (kg/m²)</th>
                  <th>PC (cm)</th>
                  <th>Percentil · {TYPES[type].label}</th>
                  <th>Escore Z</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map(row => (
                  <tr key={row.id}>
                    <td>{displayDate(row.date)}</td>
                    <td>
                      <span className="font-semibold text-slate-800 block text-xs whitespace-nowrap">
                        {formatAgeYearsMonths(row)}
                      </span>
                      {!isFenton && (
                        <span className="text-[10px] text-muted-foreground block">
                          {formatNum(row.age)} anos{row.ageInfo?.usedCorrectedAge ? ' (corrig.)' : ''}
                        </span>
                      )}
                    </td>
                    <td>{formatNum(row.height)}</td>
                    <td>{formatNum(row.weight)}</td>
                    <td>{formatNum(row.bmi)}</td>
                    <td>{formatNum(row.ofc)}</td>
                    <td>{formatPct(row.scores?.[type]?.percentile)}</td>
                    <td className="font-mono font-semibold">{formatZ(row.scores?.[type]?.z)}</td>
                    <td>
                      <button
                        type="button"
                        className="icon-action text-red-500 hover:text-red-700 hover:bg-red-50"
                        aria-label={`Remover medição de ${displayDate(row.date)}`}
                        onClick={() => {
                          setRows(previous => previous.filter(r => r.id !== row.id));
                          setResetPending(false);
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground py-4 text-center">
            Nenhuma medição adicionada ainda. Preencha os dados ao lado e clique em Calcular.
          </p>
        )}
      </section>

      {/* ── Guia de Referência Rápida OMS / SISVAN & Obesidade Grave ───── */}
      <section className="clinical-card mt-6 bg-slate-50/70">
        <h3 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
          <Ruler className="w-4 h-4 text-primary" />
          Critérios de Classificação do IMC Pediátrico (OMS / Ministério da Saúde / AAP)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <p className="font-bold text-foreground">Crianças de 0 a 5 anos (OMS)</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>Escore Z &lt; -3</span><strong className="text-rose-600">Magreza acentuada</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>-3 ≤ Z &lt; -2</span><strong className="text-amber-600">Magreza</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>-2 ≤ Z ≤ +1</span><strong className="text-emerald-600">Eutrofia</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>+1 &lt; Z ≤ +2</span><strong className="text-amber-600">Risco de sobrepeso</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>+2 &lt; Z ≤ +3</span><strong className="text-orange-600">Sobrepeso</strong></div>
              <div className="flex justify-between py-0.5"><span>Escore Z &gt; +3</span><strong className="text-rose-600">Obesidade</strong></div>
            </div>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <p className="font-bold text-foreground">Crianças e Adolescentes 5–19 anos (OMS)</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>Escore Z &lt; -3</span><strong className="text-rose-600">Magreza acentuada</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>-3 ≤ Z &lt; -2</span><strong className="text-amber-600">Magreza</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>-2 ≤ Z ≤ +1</span><strong className="text-emerald-600">Eutrofia</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>+1 &lt; Z ≤ +2</span><strong className="text-orange-600">Sobrepeso</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>+2 &lt; Z ≤ +3</span><strong className="text-rose-600">Obesidade</strong></div>
              <div className="flex justify-between py-0.5"><span>Escore Z &gt; +3</span><strong className="text-rose-700">Obesidade grave</strong></div>
            </div>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <p className="font-bold text-foreground">Obesidade Grave (CDC 2022 / AAP · ≥ 2 anos)</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>P85 a &lt; P95</span><strong className="text-amber-600">Sobrepeso</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>100% a &lt; 120% do P95</span><strong className="text-orange-600">Obesidade Classe 1</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>120% a &lt; 140% do P95</span><strong className="text-rose-600">Obesidade Classe 2</strong></div>
              <div className="flex justify-between py-0.5 border-b border-slate-100"><span>≥ 140% do P95 (ou ≥ 40)</span><strong className="text-rose-800">Obesidade Classe 3</strong></div>
              <div className="flex justify-between py-0.5"><span>Desnutrição (%mBMI)</span><strong className="text-slate-700">&lt;80–90% atenção</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Rodapé Científico ──────────────────────────────────────────── */}
      <footer className="growth-sources">
        <strong>Referência ativa e metodologia</strong>
        <p>{refMeta.source}</p>
        <p>
          Cálculos baseados em tabelas paramétricas LMS / Média-DP com interpolação linear intra-segmento, correção SD23 da OMS (|Z| &gt; 3) e equação estendida de IMC CDC 2022 (Wei et al. 2020) para IMC ≥ P95.
        </p>
      </footer>
    </div>
  );
}
