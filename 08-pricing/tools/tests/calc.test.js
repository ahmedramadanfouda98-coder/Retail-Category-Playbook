// Run from the repository root:  node --test 08-pricing/tools/tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../shared/calc.js');
const IO = require('../shared/io.js');

const TIERS = ['Entry', 'Mainstream', 'Premium'];
const TH = { tierSmall: 0.15, tierLarge: 0.60, stepSmall: 0.05, stepLarge: null };
const close = (actual, expected, digits = 9) => assert.ok(Math.abs(actual - expected) < Math.pow(10, -digits), `${actual} != ${expected}`);
const pct1 = (f) => (f * 100).toFixed(1);

function ladder(csv, tiers = TIERS) {
  const res = C.validateLadderRows(IO.parseCSV(csv), tiers);
  return { ...res, groups: C.groupLadder(res.items) };
}
const HEAD = 'sku,subcategory,brand,product_family_id,tier,pack_size,unit,regular_price,promo_price\n';
const SHAMPOO = HEAD + [
  'PL,Shampoo,Store,PL-1,Entry,400,ml,9.95,',
  'A,Shampoo,Brand A,A-1,Mainstream,400,ml,16.95,',
  'B,Shampoo,Brand B,B-1,Mainstream,400,ml,18.95,',
  'C,Shampoo,Brand C,C-1,Premium,400,ml,32.95,'
].join('\n');

test('shampoo: premium tier gap 94.4% is measured against A, distinct from the 73.9% shelf step from B', () => {
  const { groups, errors } = ladder(SHAMPOO);
  assert.equal(errors.length, 0);
  const r = C.analyzeLadder(groups[0], 400, 'regular', TH, TIERS);
  const prem = r.tierGaps.find((t) => t.upperTier === 'Premium');
  assert.equal(prem.lowerItem.sku, 'A');
  close(prem.gap, 32.95 / 16.95 - 1);
  assert.equal(pct1(prem.gap), '94.4');
  assert.equal(prem.flag, 'large');
  const entryGap = r.tierGaps.find((t) => t.upperTier === 'Mainstream');
  assert.equal(pct1(entryGap.gap), '70.4');
  const cb = r.shelfSteps.find((s) => s.from.sku === 'B' && s.to.sku === 'C');
  assert.equal(pct1(cb.step), '73.9');
  assert.equal(cb.crossesTier, true);
  assert.notEqual(pct1(cb.step), pct1(prem.gap));
  // Price point step inside Mainstream: B vs A, 11.8%, not flagged at a 5% heuristic.
  assert.equal(r.tierSteps.length, 1);
  assert.equal(pct1(r.tierSteps[0].step), '11.8');
  assert.equal(r.tierSteps[0].flag, null);
});

test('tier gap thresholds are editable and flag small gaps; equal and inverted are separate', () => {
  const { groups } = ladder(SHAMPOO);
  const r = C.analyzeLadder(groups[0], 400, 'regular', { tierSmall: 0.8, tierLarge: null, stepSmall: 0.15, stepLarge: null }, TIERS);
  assert.deepEqual(r.tierGaps.map((t) => t.flag), ['small', null]);
  assert.equal(r.tierSteps[0].flag, 'small');
  const eq = ladder(HEAD + 'X,S,B1,F1,Entry,1,l,10,\nY,S,B2,F2,Mainstream,1000,ml,10,\nZ,S,B3,F3,Premium,1,l,9,');
  const r2 = C.analyzeLadder(eq.groups[0], 1000, 'regular', TH, TIERS);
  assert.deepEqual(r2.tierGaps.map((t) => t.flag), ['equal', 'inverted']);
  assert.equal(r2.overlaps.length, 3);
});

test('missing middle tier is reported, never bridged', () => {
  const { groups } = ladder(HEAD + 'E,Cond,Store,F1,Entry,400,ml,10.95,\nP,Cond,Brand C,F2,Premium,400,ml,34.95,');
  const r = C.analyzeLadder(groups[0], 400, 'regular', TH, TIERS);
  assert.equal(r.tierGaps.length, 1);
  assert.equal(r.tierGaps[0].status, 'missing-tier');
  assert.equal(r.tierGaps[0].gap, null);
  assert.deepEqual(r.tierGaps[0].missingTiers, ['Mainstream']);
  // The plain shelf step still exists, but is marked as skipping the missing tier.
  assert.deepEqual(r.shelfSteps[0].skipsMissingTiers, ['Mainstream']);
  const counts = C.ladderCounts(groups, { [groups[0].key]: 400 }, 'regular', TH, TIERS, C.analyzeSizeCurves(groups[0].items, 'regular'));
  assert.equal(counts.missingTier, 1);
  assert.equal(counts.tierLarge, 0);
});

test('tier gap only compares SKUs at the chosen reference size', () => {
  const { groups } = ladder(HEAD + 'E4,S,St,F1,Entry,400,ml,10,\nM2,S,B,F2,Mainstream,200,ml,9,\nM4,S,B,F2,Mainstream,400,ml,13,');
  const g = groups[0];
  assert.equal(C.defaultRefSize(g), 400);
  const r = C.analyzeLadder(g, 400, 'regular', TH, TIERS);
  assert.equal(r.tierGaps[0].upperItem.sku, 'M4');
  close(r.tierGaps[0].gap, 0.3);
  const r200 = C.analyzeLadder(g, 200, 'regular', TH, TIERS);
  assert.equal(r200.tierGaps.length, 0);
  assert.deepEqual(r200.absentTiers, ['Entry', 'Premium']);
});

test('mixed units: ml, g and count are grouped apart; l is converted to ml', () => {
  const { groups, items } = ladder(HEAD + 'A,S,B,F1,Entry,0.4,l,10,\nB,S,B,F2,Mainstream,400,ml,13,\nC,S,B,F3,Premium,400,g,20,');
  assert.equal(items.length, 3);
  assert.equal(groups.length, 2);
  const vol = groups.find((g) => g.dim === 'volume');
  assert.equal(vol.items.length, 2);
  close(C.analyzeLadder(vol, 400, 'regular', TH, TIERS).tierGaps[0].gap, 0.3);
});

test('size curve uses product_family_id: unrelated families of one brand are never compared', () => {
  const { items } = ladder(HEAD + [
    'B200,Shampoo,Brand B,B-CLASSIC,Mainstream,200,ml,11.50,',
    'B400,Shampoo,Brand B,B-CLASSIC,Mainstream,400,ml,18.95,',
    'B700,Shampoo,Brand B,B-CLASSIC,Mainstream,700,ml,34.95,',
    'BAD700,Shampoo,Brand B,B-ANTIDANDRUFF,Mainstream,700,ml,29.95,'
  ].join('\n'));
  const res = C.analyzeSizeCurves(items, 'regular');
  assert.equal(res.families.length, 1);
  const pairs = res.families[0].curve.pairs;
  assert.deepEqual(pairs.map((p) => p.status), ['ok', 'inverted']);
  assert.equal(pct1(pairs[1].change), '5.4');
  assert.deepEqual(res.skipped.map((s) => [s.family, s.reason]), [['B-ANTIDANDRUFF', 'single-size']]);
});

test('size curve: equal unit price is its own flag; families mixing units, brands or duplicate sizes are skipped', () => {
  const { items } = ladder(HEAD + [
    'P1,S,Store,PL,Entry,400,ml,9.95,', 'P2,S,Store,PL,Entry,800,ml,19.90,',
    'M1,S,B1,MIX,Entry,400,ml,9,', 'M2,S,B1,MIX,Entry,800,g,15,',
    'X1,S,B1,XB,Entry,400,ml,9,', 'X2,S,B2,XB,Entry,800,ml,15,',
    'D1,S,B1,DUP,Entry,400,ml,9,', 'D2,S,B1,DUP,Entry,400,ml,9.5,'
  ].join('\n'));
  const res = C.analyzeSizeCurves(items, 'regular');
  assert.equal(res.families.length, 1);
  assert.equal(res.families[0].curve.pairs[0].status, 'equal');
  assert.deepEqual(res.skipped.map((s) => s.reason).sort(), ['duplicate-size', 'mixed-units', 'multi-brand']);
});

test('diaper promo: regular ladder is fine, promo week inverts by about 22%', () => {
  const { items } = ladder(HEAD + 'D40,Diapers,Brand D,D-4,Mainstream,40,count,59.95,44.95\nD80,Diapers,Brand D,D-4,Mainstream,80,count,109.95,');
  const reg = C.analyzeSizeCurves(items, 'regular').families[0].curve.pairs[0];
  const pro = C.analyzeSizeCurves(items, 'promo').families[0].curve.pairs[0];
  assert.equal(reg.status, 'ok');
  assert.equal(pct1(reg.change), '-8.3');
  assert.equal(pro.status, 'inverted');
  close(pro.unitSmall, 44.95 / 40);
  close(pro.change, (109.95 / 80) / (44.95 / 40) - 1);
  assert.equal(pct1(pro.change), '22.3');
});

test('promo checker: diapers sample, breakpoints and full-curve recheck', () => {
  const res = C.promoLadder([{ size: '40', regular: '59.95', promo: '44.95' }, { size: '80', regular: '109.95', promo: '' }]);
  assert.equal(res.errors.length, 0);
  assert.equal(res.regular.pairs[0].status, 'ok');
  assert.equal(res.promo.pairs[0].status, 'inverted');
  assert.equal(pct1(res.promo.pairs[0].change), '22.3');
  const b = C.breakpoints({ size: 40, price: 44.95 }, { size: 80, price: 109.95 });
  close(b.smallEqual, 54.975);
  assert.equal(b.smallFloorCents, 54.98);
  close(b.largeEqual, 89.9);
  assert.equal(b.largeCeilingCents, 89.89); // 89.90 would be exactly equal, not lower
  // At the equality price the pair is labelled equal, not inverted and not ok.
  assert.equal(C.promoLadder([{ size: 40, regular: 59.95, promo: 44.95 }, { size: 80, regular: 109.95, promo: 89.9 }]).promo.pairs[0].status, 'equal');
  // Fixing one pair can break another: a third size must be rechecked too.
  const three = C.promoLadder([{ size: 40, regular: 59.95, promo: 44.95 }, { size: 80, regular: 109.95, promo: 89.89 }, { size: 120, regular: 159.95, promo: '' }]);
  assert.deepEqual(three.promo.pairs.map((p) => p.status), ['ok', 'inverted']);
});

test('promo checker rejects invalid input', () => {
  assert.equal(C.promoLadder([{ size: '40', regular: '59.95', promo: '' }]).errors[0].code, 'need-two');
  const bad = C.promoLadder([{ size: 'forty', regular: '59.95', promo: '' }, { size: '80', regular: '-1', promo: 'abc' }]);
  assert.deepEqual(bad.errors.map((e) => e.field), ['size', 'regular', 'promo']);
  assert.equal(C.promoLadder([{ size: 40, regular: 10 }, { size: 40, regular: 12 }]).errors[0].code, 'duplicate-size');
  assert.equal(C.breakpoints({ size: 80, price: 10 }, { size: 40, price: 5 }), null);
});

test('gap filler: 24.95 sits between 18.95 and 32.95 and both gaps are rechecked after rounding', () => {
  const r = C.gapFill(18.95, 32.95, 0.20, 0.40);
  assert.equal(r.status, 'ok');
  close(r.range.lo, 32.95 / 1.4);
  close(r.range.hi, 18.95 * 1.4);
  assert.deepEqual(r.candidates.map((c) => c.price), [23.95, 24.95, 25.95]);
  const c = r.candidates.find((x) => x.price === 24.95);
  close(c.gapLower, 24.95 / 18.95 - 1);
  close(c.gapUpper, 32.95 / 24.95 - 1);
  assert.equal(pct1(c.gapLower), '31.7');
  assert.equal(pct1(c.gapUpper), '32.1');
  for (const x of r.candidates) {
    assert.ok(x.gapLower >= 0.2 && x.gapLower <= 0.4);
    assert.ok(x.gapUpper >= 0.2 && x.gapUpper <= 0.4);
  }
  // 22.95 is inside 20-40% from 18.95 (+21.1%) but 32.95/22.95 = +43.6%: rejected.
  assert.ok(!r.candidates.some((x) => x.price === 22.95));
});

test('gap filler: no feasible price vs feasible prices without a .95 ending', () => {
  const tooClose = C.gapFill(16.95, 18.95, 0.20, 0.40);
  assert.equal(tooClose.status, 'no-feasible');
  assert.equal(tooClose.reason, 'too-close');
  const tooFar = C.gapFill(9.95, 32.95, 0.20, 0.40);
  assert.equal(tooFar.status, 'no-feasible');
  assert.equal(tooFar.reason, 'too-far');
  // Feasible interval is [12.00, 12.10]: prices exist, but no x.95 fits.
  const noEnding = C.gapFill(10, 14.52, 0.2, 0.21);
  assert.equal(noEnding.status, 'no-ending');
  assert.ok(noEnding.range.hi >= noEnding.range.lo);
  assert.equal(noEnding.candidates.length, 0);
  assert.equal(C.gapFill(20, 10, 0.2, 0.4).status, 'invalid');
  assert.equal(C.gapFill(10, 20, 0.4, 0.2).status, 'invalid');
  assert.equal(C.gapFill(NaN, 20, 0.2, 0.4).status, 'invalid');
});

test('value per active: per-serving label is normalised before cost per 100 mg', () => {
  const r = C.valuePerActive([
    { label: 'A', active: 'EPA+DHA', price: '110', unitsPerPack: '60', amount: '300', amountUnit: 'mg', basis: 'unit' },
    { label: 'B', active: 'dha + epa', price: '175', unitsPerPack: '60', amount: '900', amountUnit: 'mg', basis: 'serving', unitsPerServing: '2' },
    { label: 'C', active: 'EPA+DHA', price: '145', unitsPerPack: '90', amount: '0.5', amountUnit: 'g', basis: 'unit' }
  ]);
  assert.equal(r.errors.length, 0);
  assert.equal(r.groups.length, 1);
  const by = Object.fromEntries(r.groups[0].items.map((i) => [i.label, i]));
  close(by.B.mgPerUnit, 450);
  close(by.B.totalMg, 27000);
  close(by.B.costPer100mg, 175 / 270);
  close(by.A.costPer100mg, 110 / 180);
  close(by.C.totalMg, 45000);
  // Read per capsule by mistake, B would look 47% cheaper than A; per serving it is about 6% dearer.
  const wrong = C.valuePerActive([{ active: 'EPA+DHA', price: 175, unitsPerPack: 60, amount: 900, amountUnit: 'mg', basis: 'unit' }]).groups[0].items[0];
  close(wrong.costPer100mg, 175 / 540);
  assert.equal(pct1(by.B.costPer100mg / by.A.costPer100mg - 1), '6.1');
  assert.deepEqual(r.groups[0].items.map((i) => i.label), ['C', 'A', 'B']);
});

test('value per active: different actives are never ranked together; bad input rejected', () => {
  const r = C.valuePerActive([
    { label: 'A', active: 'EPA+DHA', price: 110, unitsPerPack: 60, amount: 300, amountUnit: 'mg', basis: 'unit' },
    { label: 'D', active: 'Vitamin C', price: 20, unitsPerPack: 30, amount: 1000, amountUnit: 'mg', basis: 'unit' },
    { label: 'E', active: 'EPA', price: 50, unitsPerPack: 30, amount: 500, amountUnit: 'mg', basis: 'unit' }
  ]);
  assert.equal(r.groups.length, 3);
  r.groups.forEach((g) => assert.equal(g.items.length, 1));
  const bad = C.valuePerActive([
    { active: '', price: 'x', unitsPerPack: 0, amount: 5, amountUnit: 'IU', basis: 'serving', unitsPerServing: '' }
  ]);
  assert.deepEqual(bad.errors.map((e) => e.field), ['active', 'price', 'unitsPerPack', 'amountUnit', 'unitsPerServing']);
  assert.equal(C.valuePerActive([{ active: 'X', price: 1, unitsPerPack: 3, amount: 1, amountUnit: 'mcg', basis: 'serving', unitsPerServing: 2 }]).warnings[0].code, 'partial-serving');
  close(C.valuePerActive([{ active: 'X', price: 1, unitsPerPack: 1, amount: 500, amountUnit: 'mcg', basis: 'unit' }]).groups[0].items[0].totalMg, 0.5);
});

test('ladder validation: invalid rows are reported and excluded', () => {
  const res = C.validateLadderRows(IO.parseCSV(HEAD + [
    'A,S,B,F,Entry,400,ml,9.95,',
    'A,S,B,F,Entry,800,ml,15,',               // duplicate SKU
    'C,S,B,F,Gold,400,ml,9.95,',              // unknown tier
    'D,S,B,F,Entry,400,oz,9.95,',             // unknown unit
    'E,S,B,F,Entry,400,ml,"1,699",',          // thousands separator
    'F,S,B,F,Entry,400,ml,SAR 9,',            // currency text
    'G,S,B,F,Entry,-5,ml,9,',                 // negative size
    'H,,B,F,Entry,400,ml,9,',                 // missing subcategory
    'I,S,B,F,Entry,400,ml,10,12',             // promo above regular: warning, promo ignored
    ',,,,,,,,'                                // blank row: skipped silently
  ].join('\n')), TIERS);
  assert.deepEqual(res.items.map((i) => i.sku), ['A', 'I']);
  assert.deepEqual(res.errors.map((e) => e.code), ['duplicate-sku', 'unknown-tier', 'bad-unit', 'bad-number', 'bad-number', 'bad-number', 'required']);
  assert.equal(res.warnings[0].code, 'promo-not-lower');
  assert.equal(res.items[1].promo, null);
  const missing = C.validateLadderRows([['sku', 'brand']], TIERS);
  assert.equal(missing.errors[0].code, 'missing-columns');
  assert.ok(missing.errors[0].columns.includes('product_family_id'));
  assert.equal(C.validateLadderRows([], TIERS).errors[0].code, 'empty');
});

test('number parser is strict and accepts Arabic-Indic digits', () => {
  assert.equal(C.parseNumber('١٦٫٩٥'), 16.95);
  assert.equal(C.parseNumber(' 16.95 '), 16.95);
  assert.ok(Number.isNaN(C.parseNumber('1,699')));
  assert.ok(Number.isNaN(C.parseNumber('16.95 SAR')));
  assert.ok(Number.isNaN(C.parseNumber('-3')));
  assert.ok(Number.isNaN(C.parseNumber('')));
  assert.ok(Number.isNaN(C.parseNumber('Infinity')));
});

test('the embedded Auditor sample matches the downloadable template', () => {
  const app = fs.readFileSync(path.join(__dirname, '../price-ladder/app.js'), 'utf8');
  const block = app.slice(app.indexOf('var SAMPLE = ['), app.indexOf("].join('\\n')"));
  const lines = [...block.matchAll(/'([^']*)'/g)].map((m) => m[1]);
  const csv = fs.readFileSync(path.join(__dirname, '../samples/price-ladder-template.csv'), 'utf8');
  assert.deepEqual(lines, csv.trim().split('\n'));
  const res = C.validateLadderRows(IO.parseCSV(csv), TIERS);
  assert.equal(res.errors.length, 0);
  assert.equal(res.warnings.length, 0);
});
