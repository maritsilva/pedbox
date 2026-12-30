import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateBloodPressure,
  evalBp2017AtCentile,
  generateAnthroBPCurve,
} from '../src/lib/anthroBpEngine.js';

test('AAP 2017 quantile regression matches published Flynn et al. Pediatrics 2017 Table 4 values', () => {
  // 10-year-old boy, 50th percentile height (141.3 cm): published SBP P50=100, P90=112, P95=116; DBP P50=62, P90=74, P95=77
  const s50 = Math.round(evalBp2017AtCentile('M', 'sys', 50, 10, 141.3));
  const s90 = Math.round(evalBp2017AtCentile('M', 'sys', 90, 10, 141.3));
  const s95 = Math.round(evalBp2017AtCentile('M', 'sys', 95, 10, 141.3));
  assert.ok(Math.abs(s50 - 100) <= 1, `Expected ~100, got ${s50}`);
  assert.ok(Math.abs(s90 - 112) <= 1, `Expected ~112, got ${s90}`);
  assert.ok(Math.abs(s95 - 116) <= 1, `Expected ~116, got ${s95}`);

  // 17-year-old boy, 50th percentile height (176.0 cm): published SBP P50=117, P90=131, P95=135
  const s17_50 = Math.round(evalBp2017AtCentile('M', 'sys', 50, 17, 176.0));
  const s17_90 = Math.round(evalBp2017AtCentile('M', 'sys', 90, 17, 176.0));
  const s17_95 = Math.round(evalBp2017AtCentile('M', 'sys', 95, 17, 176.0));
  assert.ok(Math.abs(s17_50 - 117) <= 1, `Expected ~117, got ${s17_50}`);
  assert.ok(Math.abs(s17_90 - 131) <= 1, `Expected ~131, got ${s17_90}`);
  assert.ok(Math.abs(s17_95 - 135) <= 1, `Expected ~135, got ${s17_95}`);
});

test('evaluateBloodPressure handles AAP 2017 and NIH 2004 including 1-year-olds, height percentiles, and classifications', () => {
  // 10-year-old boy, height 138.4 cm (CDC P50), normal BP 100/60
  const normal = evaluateBloodPressure({
    standardId: 'aap2017',
    sex: 'M',
    ageYearsDirect: 10,
    heightCm: 138.4,
    systolic: 100,
    diastolic: 60,
  });
  assert.equal(normal.category.level, 'normal');
  assert.ok(normal.sysRes.percentile >= 40 && normal.sysRes.percentile <= 60);
  assert.equal(normal.pulsePressure, 40);

  // Stage 2 HTN in 8-year-old girl via >= P95 + 12
  const stage2 = evaluateBloodPressure({
    standardId: 'aap2017',
    sex: 'F',
    ageYearsDirect: 8,
    heightPercentileDirect: 50,
    systolic: 130,
    diastolic: 82,
  });
  assert.equal(stage2.category.level, 'stage2');

  // 1.5-year-old boy under NIH 2004 returns valid Z-score and percentile
  const toddler = evaluateBloodPressure({
    standardId: 'nih2004',
    sex: 'M',
    ageYearsDirect: 1.5,
    heightCm: 82.3,
    systolic: 92,
    diastolic: 50,
  });
  assert.ok(Number.isFinite(toddler.sysRes.z));
  assert.ok(Number.isFinite(toddler.diasRes.z));
  assert.equal(toddler.category.level, 'normal');

  // Adolescent >= 13 years uses 120/130/140 adult-aligned AAP 2017 cutoffs
  const adol1 = evaluateBloodPressure({
    standardId: 'aap2017',
    sex: 'M',
    ageYearsDirect: 15,
    heightCm: 170,
    systolic: 132,
    diastolic: 76,
  });
  assert.equal(adol1.category.level, 'stage1');
});

test('generateAnthroBPCurve produces smooth unified curve with patient point embedded', () => {
  const curve = generateAnthroBPCurve({
    standardId: 'aap2017',
    kind: 'sys',
    sex: 'M',
    heightPercentile: 50,
    patientAge: 10.5,
    patientValue: 112,
  });
  assert.ok(curve.length >= 33);
  const pt = curve.find(r => r.patient === 112);
  assert.ok(pt && Math.abs(pt.age - 10.5) < 0.05);
  assert.ok(pt.p50 < pt.p90 && pt.p90 < pt.p95 && pt.p95 < pt.stage2);
});
