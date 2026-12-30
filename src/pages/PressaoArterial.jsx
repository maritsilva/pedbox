import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Calculator,
  RotateCcw,
  Star,
  HeartPulse,
  Ruler,
  Info,
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import PageHeader from '@/components/PageHeader';
import { usePageFavorites } from '@/hooks/usePageFavorites.jsx';
import { localDate } from '@/lib/growthMeasurements';
import {
  BP_STANDARDS,
  getBpStandardMeta,
  evaluateBloodPressure,
  generateAnthroBPCurve,
} from '@/lib/anthroBpEngine';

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

const fmt = (val, dec = 1) =>
  val == null || !Number.isFinite(val)
    ? '—'
    : new Intl.NumberFormat('pt-BR', { maximumFractionDigits: dec }).format(val);

const fmtZ = val => {
  if (val == null || !Number.isFinite(val)) return '—';
  return `${val > 0 ? '+' : ''}${fmt(val, 2)} Z`;
};

const CURVE_DEFS = [
  { key: 'p50', label: 'P50', stroke: '#0F4C81', width: 2.3, dash: '' },
  { key: 'p90', label: 'P90', stroke: '#2563EB', width: 1.5, dash: '4 3' },
  { key: 'p95', label: 'P95', stroke: '#D97706', width: 1.7, dash: '5 3' },
  { key: 'stage2', label: 'Est. 2', stroke: '#E11D48', width: 1.6, dash: '3 3' },
];

function PatientDot({ cx, cy, payload }) {
  if (!Number.isFinite(cx) || !Number.isFinite(cy) || payload?.patient == null) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={11} fill="#14B8A6" fillOpacity={0.22} />
      <circle cx={cx} cy={cy} r={6} fill="#0D9488" stroke="#FFFFFF" strokeWidth={2.4} />
    </g>
  );
}

function CustomBPTooltip({ active, payload, label, kind }) {
  if (!active || !payload?.length || label == null) return null;
  const row = payload[0]?.payload || {};
  const unit = 'mmHg';
  const title = kind === 'sys' ? 'PAS' : 'PAD';
  return (
    <div className="bg-white/95 backdrop-blur-xs p-3 rounded-xl shadow-lg border border-slate-200 text-xs min-w-[168px] space-y-1.5">
      <div className="border-b border-slate-100 pb-1">
        <span className="font-bold text-slate-800">{fmt(Number(label), 1)} anos</span>
      </div>
      {Number.isFinite(row.patient) && (
        <div className="bg-teal-50 border border-teal-200 p-1.5 rounded-lg">
          <span className="text-[10px] font-bold text-teal-700 uppercase block">Paciente</span>
          <span className="font-bold text-slate-900">{title}: {fmt(row.patient, 0)} {unit}</span>
        </div>
      )}
      <div className="space-y-0.5">
        {CURVE_DEFS.slice().reverse().map(c => (
          Number.isFinite(row[c.key]) ? (
            <div key={c.key} className={`flex justify-between gap-3 ${c.key === 'p50' ? 'font-bold text-[#0F4C81]' : 'text-slate-600'}`}>
              <span>{c.label}:</span>
              <span className="font-mono">{fmt(row[c.key], 0)} {unit}</span>
            </div>
          ) : null
        ))}
      </div>
    </div>
  );
}

function BPChart({ standardId, kind, sex, heightPercentile, patientAge, patientValue, title }) {
  const stdMeta = getBpStandardMeta(standardId);
  const data = useMemo(
    () =>
      generateAnthroBPCurve({
        standardId,
        kind,
        sex,
        heightPercentile,
        patientAge,
        patientValue,
      }),
    [standardId, kind, sex, heightPercentile, patientAge, patientValue]
  );

  const lastIdx = data.length - 1;
  const domainY = useMemo(() => {
    const vals = [];
    for (const r of data) {
      if (Number.isFinite(r.p50)) vals.push(r.p50);
      if (Number.isFinite(r.stage2)) vals.push(r.stage2);
      if (Number.isFinite(r.patient)) vals.push(r.patient);
    }
    if (!vals.length) return [30, 150];
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    return [Math.max(20, Math.floor((min - 8) / 5) * 5), Math.ceil((max + 8) / 5) * 5];
  }, [data]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h3 className="text-sm font-bold text-[#164B73]">{title}</h3>
        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
          Estatura P{fmt(heightPercentile, 0)}
        </span>
      </div>
      <p className="text-[11px] text-slate-500 mb-3">
        {stdMeta.shortLabel} · {sex === 'M' ? 'Masculino' : 'Feminino'} · Estágio 2 = P95 + 12 mmHg
      </p>

      <ResponsiveContainer width="100%" height={275}>
        <ComposedChart data={data} margin={{ top: 12, right: 48, bottom: 22, left: 4 }}>
          <CartesianGrid stroke="#e7edf4" strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="age"
            domain={[stdMeta.minAge, stdMeta.maxAge]}
            tickCount={7}
            tick={{ fontSize: 11, fill: '#475569' }}
            label={{ value: 'Idade (anos)', position: 'insideBottom', offset: -8, fontSize: 11, fill: '#334155', fontWeight: 600 }}
          />
          <YAxis
            type="number"
            domain={domainY}
            width={44}
            tick={{ fontSize: 11, fill: '#475569' }}
            label={{ value: kind === 'sys' ? 'PAS (mmHg)' : 'PAD (mmHg)', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11, fill: '#334155', fontWeight: 600 }}
          />
          <Tooltip
            cursor={{ stroke: '#94A3B8', strokeDasharray: '3 3' }}
            content={<CustomBPTooltip kind={kind} />}
          />

          {CURVE_DEFS.map(c => (
            <Line
              key={c.key}
              dataKey={c.key}
              name={c.label}
              type="linear"
              dot={false}
              activeDot={false}
              stroke={c.stroke}
              strokeWidth={c.width}
              strokeDasharray={c.dash}
              isAnimationActive={false}
              label={({ x, y, index }) =>
                index === lastIdx && Number.isFinite(x) && Number.isFinite(y) ? (
                  <text x={x + 5} y={y + 3} fill={c.stroke} fontSize={10} fontWeight={c.key === 'p50' ? 700 : 600}>
                    {c.label}
                  </text>
                ) : null
              }
            />
          ))}

          <Line
            dataKey="patient"
            name="Paciente"
            type="linear"
            connectNulls
            stroke="#0D9488"
            strokeWidth={0}
            dot={<PatientDot />}
            activeDot={{ r: 8, fill: '#0F4C81', stroke: '#FFFFFF', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap items-center gap-3 mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
        {CURVE_DEFS.map(c => (
          <span key={c.key} className="inline-flex items-center gap-1.5 font-medium">
            <i className="w-3 h-0.5 inline-block rounded not-italic" style={{ backgroundColor: c.stroke }} />
            {c.label}
          </span>
        ))}
        {patientValue != null && (
          <span className="inline-flex items-center gap-1.5 font-bold text-teal-800 ml-auto">
            <i className="w-2.5 h-2.5 rounded-full bg-teal-600 inline-block ring-2 ring-teal-200 not-italic" />
            Paciente ({patientValue} mmHg)
          </span>
        )}
      </div>
    </div>
  );
}

function BPScoreCard({ title, value, res, showZ }) {
  const pct = res?.percentile ?? 0;
  const barColor =
    pct < 90 ? '#10B981' :
    pct < 95 ? '#F59E0B' :
    pct < 99 ? '#F97316' : '#E11D48';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{title}</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-0.5">
            {fmt(value, 0)} <span className="text-xs font-semibold text-slate-500">mmHg</span>
          </p>
        </div>
        <div className="text-right">
          <span className="text-lg font-extrabold text-[#164B73] block">{res?.percentileLabel || '—'}</span>
          {showZ && res?.z != null && (
            <span className="text-xs font-mono font-semibold text-slate-500">{fmtZ(res.z)}</span>
          )}
        </div>
      </div>

      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(Math.max(pct, 2), 100)}%`, backgroundColor: barColor }}
        />
      </div>

      {res?.ref && (
        <div className="grid grid-cols-5 gap-1.5 text-center">
          {[
            ['P5', res.ref.p5],
            ['P50', res.ref.p50],
            ['P90', res.ref.p90],
            ['P95', res.ref.p95],
            ['P95+12', res.ref.p95plus12],
          ].map(([lbl, val]) => (
            <div key={lbl} className={`rounded-lg py-1.5 px-1 ${lbl === 'P95' ? 'bg-amber-50 border border-amber-200' : lbl === 'P95+12' ? 'bg-rose-50 border border-rose-200' : 'bg-slate-50 border border-slate-100'}`}>
              <p className="text-[10px] font-semibold text-slate-500">{lbl}</p>
              <p className="text-xs font-bold text-slate-900">{val}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PressaoArterial() {
  const [standardId, setStandardId] = useState('aap2017');
  const [ageMode, setAgeMode] = useState('age'); // 'age' | 'birthDate'
  const [heightMode, setHeightMode] = useState('cm'); // 'cm' | 'percentile'
  const [ageYears, setAgeYears] = useState('');
  const [ageMonths, setAgeMonths] = useState('');
  const [form, setForm] = useState({
    birthDate: '',
    measureDate: localDate(),
    sex: 'M',
    height: '',
    heightPercentile: '50',
    systolic: '',
    diastolic: '',
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const { toggleFavorite, isFavorite } = usePageFavorites();

  const stdMeta = getBpStandardMeta(standardId);
  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setError('');
  };

  function handleCalc(e) {
    e.preventDefault();
    setError('');
    try {
      const parseNum = val => {
        const s = String(val ?? '').trim();
        if (!s) return NaN;
        if (!/^\d+(?:[.,]\d+)?$/.test(s)) return NaN;
        return Number(s.replace(',', '.'));
      };

      let ageYearsDirect = null;
      let birthDateToUse = form.birthDate;

      if (ageMode === 'age') {
        const y = parseInt(ageYears, 10);
        const m = parseInt(ageMonths, 10);
        if (isNaN(y) && isNaN(m)) {
          throw new Error('Informe a idade do paciente (anos e/ou meses).');
        }
        const yrs = (isNaN(y) ? 0 : y) + (isNaN(m) ? 0 : m) / 12;
        ageYearsDirect = yrs;
      } else {
        if (!birthDateToUse) throw new Error('Informe a data de nascimento do paciente.');
        if (!form.measureDate) throw new Error('Informe a data da aferição.');
      }

      const systolic = parseNum(form.systolic);
      const diastolic = parseNum(form.diastolic);
      const heightCm = heightMode === 'cm' ? parseNum(form.height) : null;
      const heightPercentileDirect = heightMode === 'percentile' ? parseNum(form.heightPercentile) : null;

      const res = evaluateBloodPressure({
        standardId,
        sex: form.sex,
        birthDate: birthDateToUse,
        measureDate: form.measureDate,
        ageYearsDirect,
        heightCm,
        heightPercentileDirect,
        systolic,
        diastolic,
      });

      setResult(res);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleReset() {
    setAgeYears('');
    setAgeMonths('');
    setForm({
      birthDate: '',
      measureDate: localDate(),
      sex: 'M',
      height: '',
      heightPercentile: '50',
      systolic: '',
      diastolic: '',
    });
    setResult(null);
    setError('');
  }

  const chartHeightP = result?.heightPercentile ?? (heightMode === 'percentile' ? Number(form.heightPercentile) || 50 : 50);

  return (
    <div className="clinical-page growth-workspace">
      <PageHeader
        kind="calculator"
        eyebrow="Avaliação cardiovascular pediátrica"
        title="Pressão Arterial Pediátrica"
        description="Cálculo exato de percentis P1–P99 de PAS e PAD ajustados por sexo, idade e estatura pela regressão quantílica AAP 2017 (Flynn/Rosner) e modelo NIH 2004 com escore Z."
      >
        <button
          className="growth-favorite"
          aria-label="Favoritar Pressão Arterial"
          aria-pressed={isFavorite('/pressao-arterial')}
          onClick={() => toggleFavorite('/pressao-arterial')}
        >
          <Star size={16} fill={isFavorite('/pressao-arterial') ? 'currentColor' : 'none'} />
          Favoritos
        </button>
      </PageHeader>

      <div className="growth-workbench">
        {/* ── Painel de Entrada ────────────────────────────────────────── */}
        <aside className="growth-entry clinical-card">
          <div className="growth-panel-title">
            <div>
              <h2>Dados da aferição</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Faixa: {stdMeta.minAge} a {stdMeta.maxAge} anos</p>
            </div>
            <HeartPulse size={22} className="text-[#20A6A6]" />
          </div>

          <form onSubmit={handleCalc} noValidate className="space-y-4">
            <label className="field-label">
              Diretriz de referência
              <select
                value={standardId}
                onChange={e => {
                  setStandardId(e.target.value);
                  setResult(null);
                  setError('');
                }}
              >
                {BP_STANDARDS.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </label>

            {/* Idade ou Data de Nascimento */}
            <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#164B73]">Idade do Paciente</span>
                <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg text-xs font-semibold">
                  <button
                    type="button"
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
                    className={`px-2.5 py-1 rounded-md transition-all ${ageMode === 'age' ? 'bg-white text-[#164B73] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    Por Idade
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAgeMode('birthDate');
                      if ((ageYears || ageMonths) && !form.birthDate) {
                        set('birthDate', getBirthDateFromAge(ageYears, ageMonths, form.measureDate));
                      }
                    }}
                    className={`px-2.5 py-1 rounded-md transition-all ${ageMode === 'birthDate' ? 'bg-white text-[#164B73] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    Por Data de Nasc.
                  </button>
                </div>
              </div>

              {ageMode === 'age' ? (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Anos</label>
                    <input
                      type="number"
                      min={stdMeta.minAge}
                      max={stdMeta.maxAge}
                      placeholder="Ex.: 10"
                      value={ageYears}
                      onChange={e => { setAgeYears(e.target.value); setError(''); }}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-slate-500 block mb-1">Meses (0–11)</label>
                    <input
                      type="number"
                      min="0"
                      max="11"
                      placeholder="Ex.: 0"
                      value={ageMonths}
                      onChange={e => { setAgeMonths(e.target.value); setError(''); }}
                      className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#20A6A6]"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <label className="field-label">
                    Data de nascimento
                    <input
                      type="date"
                      value={form.birthDate}
                      max={localDate()}
                      onChange={e => set('birthDate', e.target.value)}
                    />
                  </label>
                  <label className="field-label">
                    Data da aferição
                    <input
                      type="date"
                      value={form.measureDate}
                      max={localDate()}
                      onChange={e => set('measureDate', e.target.value)}
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Sexo */}
            <label className="field-label">
              Sexo biológico
              <select value={form.sex} onChange={e => { set('sex', e.target.value); setResult(null); }}>
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
              </select>
            </label>

            {/* Estatura em cm ou Percentil direto */}
            <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/90 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#164B73]">Estatura</span>
                <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setHeightMode('cm')}
                    className={`px-2.5 py-1 rounded-md transition-all ${heightMode === 'cm' ? 'bg-white text-[#164B73] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    Em cm
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeightMode('percentile')}
                    className={`px-2.5 py-1 rounded-md transition-all ${heightMode === 'percentile' ? 'bg-white text-[#164B73] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    Percentil (%)
                  </button>
                </div>
              </div>

              {heightMode === 'cm' ? (
                <label className="field-label">
                  Estatura (cm)
                  <input
                    inputMode="decimal"
                    placeholder="Ex.: 138,5"
                    value={form.height}
                    onChange={e => set('height', e.target.value)}
                  />
                </label>
              ) : (
                <label className="field-label">
                  Percentil de estatura (0,1 a 99,9)
                  <input
                    inputMode="decimal"
                    placeholder="Ex.: 50"
                    value={form.heightPercentile}
                    onChange={e => set('heightPercentile', e.target.value)}
                  />
                </label>
              )}
            </div>

            {/* PAS e PAD */}
            <div className="growth-form-pair">
              <label className="field-label">
                PAS · Sistólica (mmHg)
                <input
                  inputMode="decimal"
                  placeholder="Ex.: 110"
                  value={form.systolic}
                  onChange={e => set('systolic', e.target.value)}
                />
              </label>
              <label className="field-label">
                PAD · Diastólica (mmHg)
                <input
                  inputMode="decimal"
                  placeholder="Ex.: 68"
                  value={form.diastolic}
                  onChange={e => set('diastolic', e.target.value)}
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </p>
            )}

            <button className="growth-primary" type="submit">
              <Calculator size={17} />
              Calcular PA e plotar curvas
            </button>

            <button className="growth-reset" type="button" onClick={handleReset}>
              <RotateCcw size={15} />
              Limpar campos
            </button>
          </form>

          <div className="growth-help">
            <strong>Ferramentas relacionadas</strong>
            <Link to="/imc">IMC e curvas de crescimento →</Link>
            <Link to="/sinais-vitais">Sinais vitais pediátricos →</Link>
          </div>
        </aside>

        {/* ── Painel de Resultados e Gráficos ──────────────────────────── */}
        <section className="growth-chart-panel clinical-card space-y-5">
          {result ? (
            <>
              {/* Classificação Clínica AAP 2017 / SBP */}
              <div className="p-4 rounded-2xl border bg-white shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#164B73]" />
                    <span className="text-xs font-bold text-[#164B73] uppercase tracking-wide">
                      Classificação · {result.standardMeta.shortLabel} ({fmt(result.ageYears, 1)} anos · {result.sex === 'M' ? 'Masculino' : 'Feminino'})
                    </span>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${result.category.badge}`}>
                    {result.category.label}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700">{result.category.summary}</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Conduta recomendada: </strong>
                  {result.category.conduta}
                </p>
              </div>

              {/* Cards PAS e PAD */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <BPScoreCard
                  title="Pressão Sistólica (PAS)"
                  value={result.systolic}
                  res={result.sysRes}
                  showZ={result.standardMeta.hasZScore}
                />
                <BPScoreCard
                  title="Pressão Diastólica (PAD)"
                  value={result.diastolic}
                  res={result.diasRes}
                  showZ={result.standardMeta.hasZScore}
                />
              </div>

              {/* Resumo de Estatura + PAM + Pressão de Pulso */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Estatura usada</span>
                  <strong className="text-sm text-slate-900">{fmt(result.heightCm, 1)} cm</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Estatura ({result.standardMeta.heightRef.toUpperCase()})</span>
                  <strong className="text-sm text-[#164B73]">P{fmt(result.heightPercentile, 1)} ({fmtZ(result.heightZ)})</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">PAM (Pressão Média)</span>
                  <strong className="text-sm text-slate-900">{fmt(result.map, 1)} mmHg</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Pressão de Pulso</span>
                  <strong className="text-sm text-slate-900">{fmt(result.pulsePressure, 0)} mmHg</strong>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#164B73] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                Preencha a idade, estatura (em cm ou percentil) e os valores de <strong>PAS</strong> e <strong>PAD</strong> ao lado para calcular os percentis exatos (P1–P99), os limiares P50/P90/P95/Estágio 2 e visualizar o ponto do paciente nas curvas abaixo.
              </p>
            </div>
          )}

          {/* Curvas Interativas de PAS e PAD */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <BPChart
              standardId={standardId}
              kind="sys"
              sex={result?.sex || form.sex}
              heightPercentile={chartHeightP}
              patientAge={result?.ageYears ?? null}
              patientValue={result?.systolic ?? null}
              title="Pressão Sistólica (PAS) por idade"
            />
            <BPChart
              standardId={standardId}
              kind="dias"
              sex={result?.sex || form.sex}
              heightPercentile={chartHeightP}
              patientAge={result?.ageYears ?? null}
              patientValue={result?.diastolic ?? null}
              title="Pressão Diastólica (PAD) por idade"
            />
          </div>
        </section>
      </div>

      {/* ── Tabela de Referência Rápida AAP 2017 / SBP ─────────────────── */}
      <section className="clinical-card mt-6 bg-slate-50/70">
        <h3 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
          <Ruler className="w-4 h-4 text-primary" />
          Critérios de Classificação da Pressão Arterial Pediátrica (AAP 2017 / SBP)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <p className="font-bold text-foreground">Crianças de 1 a &lt; 13 anos</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>Normal</span><strong className="text-emerald-700 text-right">&lt; P90 (e &lt; 120/80)</strong></div>
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>PA Elevada</span><strong className="text-amber-700 text-right">≥ P90 a &lt; P95 ou 120/80 a &lt; P95</strong></div>
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>HAS Estágio 1</span><strong className="text-orange-700 text-right">≥ P95 a &lt; P95+12 ou 130–139/80–89</strong></div>
              <div className="flex justify-between py-1 gap-2"><span>HAS Estágio 2</span><strong className="text-rose-700 text-right">≥ P95 + 12 mmHg ou ≥ 140/90</strong></div>
            </div>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5">
            <p className="font-bold text-foreground">Adolescentes ≥ 13 anos</p>
            <div className="space-y-1 text-muted-foreground">
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>Normal</span><strong className="text-emerald-700 text-right">&lt; 120 / &lt; 80 mmHg</strong></div>
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>PA Elevada</span><strong className="text-amber-700 text-right">120–129 / &lt; 80 mmHg</strong></div>
              <div className="flex justify-between py-1 border-b border-slate-100 gap-2"><span>HAS Estágio 1</span><strong className="text-orange-700 text-right">130–139 ou 80–89 mmHg</strong></div>
              <div className="flex justify-between py-1 gap-2"><span>HAS Estágio 2</span><strong className="text-rose-700 text-right">≥ 140 ou ≥ 90 mmHg</strong></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="growth-sources">
        <strong>Referência ativa e metodologia</strong>
        <p>{stdMeta.source}</p>
        <p>
          Na diretriz AAP 2017, o modelo matemático utiliza regressão quantílica (percentis P1 a P99) e não define escore Z de PA; quando necessário o escore Z, utilize a referência NIH Fourth Report 2004. Valores elevados devem ser confirmados por método auscultatório com manguito de largura equivalente a 40% da circunferência braquial.
        </p>
      </footer>
    </div>
  );
}
