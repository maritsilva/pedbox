import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANTHRO_REFERENCES,
  normalCDF,
  normalInvCDF,
  evaluateSingleMeasure,
  evaluateAnthroVisit,
  generateAnthroChartSeries,
  cdcExtendedBmiSigma,
} from '../src/lib/anthroEngine.js';

test('normalCDF and normalInvCDF round-trip accurately across clinical percentiles', () => {
  for (const p of [0.001, 0.03, 0.05, 0.1, 0.25, 0.5, 0.75, 0.85, 0.9, 0.95, 0.97, 0.999]) {
    const z = normalInvCDF(p);
    const pBack = normalCDF(z);
    assert.ok(Math.abs(pBack - p) < 1e-6, `round-trip failed for p=${p}: got ${pBack}`);
  }
  assert.ok(Math.abs(normalInvCDF(0.95) - 1.6448536) < 1e-5);
  assert.ok(Math.abs(normalInvCDF(0.97) - 1.8807936) < 1e-5);
});

test('WHO 0–19y medians reproduce Z=0 and P50, including 24-month length vs height transition', () => {
  // Newborn boy WHO length M = 49.8842, weight M = 3.3464, BMI M = 13.4069, HC M = 34.4618
  const h0 = evaluateSingleMeasure({ referenceId: 'who', sex: 'M', measure: 'height', axisValue: 0, value: 49.8842 });
  assert.ok(Math.abs(h0.z) < 0.001);
  assert.ok(Math.abs(h0.percentile - 50) < 0.05);

  const w0 = evaluateSingleMeasure({ referenceId: 'who', sex: 'M', measure: 'weight', axisValue: 0, value: 3.3464 });
  assert.ok(Math.abs(w0.z) < 0.001);

  // Standing height at 24.0 months (87.1161) vs 23.9 months (recumbent ~87.73)
  const h24std = evaluateSingleMeasure({ referenceId: 'who', sex: 'M', measure: 'height', axisValue: 24, value: 87.1161 });
  assert.ok(Math.abs(h24std.z) < 0.001);

  // 19-year-old girl WHO height M = 163.1548
  const h19f = evaluateSingleMeasure({ referenceId: 'who', sex: 'F', measure: 'height', axisValue: 228, value: 163.1548 });
  assert.ok(Math.abs(h19f.z) < 0.001);

  // WHO SD23 correction activates for extreme BMI > +3Z (e.g. 5-year-old boy BMI = 28 kg/m²)
  // Because L < 0 compresses raw LMS Z-scores asymptotically, SD23 uncompresses Z > zRaw linearly!
  const extremeBmi = evaluateSingleMeasure({ referenceId: 'who', sex: 'M', measure: 'bmi', axisValue: 60, value: 28 });
  assert.equal(extremeBmi.sd23Applied, true);
  assert.ok(extremeBmi.z > 3 && extremeBmi.z > extremeBmi.zRaw, 'SD23 must uncompress raw LMS Z above +3Z when L < 0');
});

test('CDC 2000 & 2022 Extended BMI-Z matches published Wei et al. 2020 sigma and P95+ formulas', () => {
  // Exact sigma check at age 10 years (120 months)
  const sigM10 = cdcExtendedBmiSigma('M', 120);
  const sigF10 = cdcExtendedBmiSigma('F', 120);
  assert.ok(Math.abs(sigM10 - (0.3728 + 5.196 - 0.91)) < 1e-6);
  assert.ok(Math.abs(sigF10 - (0.8334 + 3.712 - 0.11)) < 1e-6);

  // 20-year-old female CDC BMI median = 21.716999
  const med = evaluateSingleMeasure({ referenceId: 'cdc', sex: 'F', measure: 'bmi', axisValue: 240, value: 21.716999, ageMonthsForCdc: 240 });
  assert.ok(Math.abs(med.z) < 0.001);
  assert.equal(med.cdcExtendedApplied, false);

  // 10-year-old boy with severe obesity (BMI = 32 kg/m², well above P95 ~ 22.15)
  const sev = evaluateSingleMeasure({ referenceId: 'cdc', sex: 'M', measure: 'bmi', axisValue: 120, value: 32, ageMonthsForCdc: 120 });
  assert.equal(sev.cdcExtendedApplied, true);
  assert.ok(sev.z > 2.3 && sev.z < 3.5, `Extended BMI-Z expected in ~2.4–3.2 range, got ${sev.z}`);
  assert.ok(sev.percentile > 99 && sev.percentile < 100);
  assert.ok(sev.obesityMetrics.pctP95 > 140, 'BMI 32 at 10y boy is Class 3 severe obesity (>=140% P95)');
});

test('all 11 local references evaluate visits cleanly and produce valid chart series without external APIs', () => {
  assert.equal(ANTHRO_REFERENCES.length, 11);

  // Complete WHO infant visit (12m boy) -> produces height, weight, bmi, wflh, ofc!
  const whoInfant = evaluateAnthroVisit({
    referenceId: 'who',
    sex: 'M',
    birthDate: '2025-01-01',
    measureDate: '2026-01-01',
    height: 75.7,
    weight: 9.6,
    ofc: 46.1,
  });
  assert.ok(whoInfant.scores.height.z != null);
  assert.ok(whoInfant.scores.weight.z != null);
  assert.ok(whoInfant.scores.bmi.z != null);
  assert.ok(whoInfant.scores.wflh.z != null);
  assert.equal(whoInfant.scores.wflh.subType, 'wfl');
  assert.ok(whoInfant.scores.ofc.z != null);

  // Fenton 2025 preterm (32 weeks PMA boy, 1.8 kg, 42 cm, 29.5 cm OFC)
  const fenton = evaluateAnthroVisit({
    referenceId: 'fenton2025',
    sex: 'M',
    birthDate: '2026-01-01',
    measureDate: '2026-01-01',
    pmaWeeksDirect: 32,
    height: 42,
    weight: 1.8,
    ofc: 29.5,
  });
  assert.ok(fenton.scores.weight.z != null && fenton.scores.height.z != null && fenton.scores.ofc.z != null);

  // Syndromes: Down, Turner (F), Noonan, PWS, Klinefelter (M), RSS, Rollins
  const syndChecks = [
    { referenceId: 'down', sex: 'F', height: 100, weight: 17 },
    { referenceId: 'turner', sex: 'F', height: 105, weight: 20 },
    { referenceId: 'turner-lyon', sex: 'F', height: 105, weight: null },
    { referenceId: 'noonan', sex: 'M', height: 105, weight: 18 },
    { referenceId: 'pws', sex: 'M', height: 108, weight: 24 },
    { referenceId: 'klinefelter', sex: 'M', height: 118, weight: 22 },
    { referenceId: 'rss', sex: 'F', height: 95, weight: 13 },
    { referenceId: 'rollins', sex: 'M', height: null, weight: null, ofc: 51.5 },
  ];
  for (const cfg of syndChecks) {
    const res = evaluateAnthroVisit({
      referenceId: cfg.referenceId,
      sex: cfg.sex,
      birthDate: '2020-01-01',
      measureDate: '2026-01-01',
      height: cfg.height,
      weight: cfg.weight,
      ofc: cfg.ofc ?? null,
    });
    assert.ok(Object.values(res.scores).some(s => s && s.z != null), `Reference ${cfg.referenceId} failed`);
  }

  // Sex restriction enforced locally (Turner is F-only, Klinefelter is M-only)
  assert.throws(() => evaluateAnthroVisit({ referenceId: 'turner', sex: 'M', birthDate: '2020-01-01', measureDate: '2026-01-01', height: 110 }));
  assert.throws(() => evaluateAnthroVisit({ referenceId: 'klinefelter', sex: 'F', birthDate: '2020-01-01', measureDate: '2026-01-01', height: 110 }));
});

test('chart series generator preserves separate segments at WHO 24-month transition and generates extended obesity lines', () => {
  const whoChart = generateAnthroChartSeries({ referenceId: 'who', sex: 'M', measure: 'height', formatId: 'who-z' });
  const segments = new Set(whoChart.series.map(s => s.segment));
  assert.equal(segments.size, 2, 'WHO height chart must keep 0–24m and 24–228m segments separate');
  assert.equal(whoChart.series.length, 14, '7 Z-lines x 2 segments = 14 series');

  const cdcOb = generateAnthroChartSeries({ referenceId: 'cdc', sex: 'F', measure: 'bmi', formatId: 'cdc-obesity-extended' });
  const labels = cdcOb.series.map(s => s.label);
  assert.ok(labels.includes('120% P95') && labels.includes('140% P95'), 'CDC obesity extended chart must include 120% P95 and 140% P95 lines');
});
