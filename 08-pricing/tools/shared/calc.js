/*
 * Pricing toolkit: shared calculation functions.
 * Pure functions only: no DOM, no network. Used by every tool page and by the
 * Node tests in ../tests. All math runs on unrounded numbers; rounding is for
 * display only (see ui.js), except where a function returns a currency price
 * that a person could actually put on a shelf tag (cents, or a .95 ending).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.PT = root.PT || {}; root.PT.calc = api; }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Relative tolerance for "these two numbers are equal" (floating point noise only).
  var REL_EPS = 1e-9;
  // Absolute tolerance used when re-checking a gap against a band edge.
  var BAND_EPS = 1e-12;

  function approxEqual(a, b) {
    var scale = Math.max(Math.abs(a), Math.abs(b), 1e-12);
    return Math.abs(a - b) <= REL_EPS * scale;
  }

  /** -1, 0 or 1, treating floating point noise as equality. */
  function compare(a, b) {
    if (approxEqual(a, b)) return 0;
    return a < b ? -1 : 1;
  }

  /** Gap or step, as a fraction: higher / lower - 1. */
  function gapPct(higher, lower) {
    return higher / lower - 1;
  }

  // ---------------------------------------------------------------- numbers

  var ARABIC_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
    '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9' };
  var NUMBER_RE = /^\+?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

  /**
   * Strict number parser. Accepts "16.95", "١٦٫٩٥", "1.5E2". Rejects "", "1,699",
   * "16.95 SAR", negative numbers and anything else. Returns NaN when invalid.
   */
  function parseNumber(value) {
    if (typeof value === 'number') return isFinite(value) ? value : NaN;
    if (value == null) return NaN;
    var s = String(value).trim().replace(/[٠-٩۰-۹]/g, function (d) { return ARABIC_DIGITS[d]; }).replace(/٫/g, '.');
    if (!NUMBER_RE.test(s)) return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function isBlank(value) {
    return value == null || String(value).trim() === '';
  }

  // ------------------------------------------------------------------ units

  // Pack-size units. Sizes are converted to a base unit per dimension; only
  // sizes with the same dimension are ever compared.
  var UNIT_TABLE = {
    ml: { dim: 'volume', factor: 1 }, l: { dim: 'volume', factor: 1000 }, ltr: { dim: 'volume', factor: 1000 },
    litre: { dim: 'volume', factor: 1000 }, liter: { dim: 'volume', factor: 1000 },
    g: { dim: 'mass', factor: 1 }, gm: { dim: 'mass', factor: 1 }, kg: { dim: 'mass', factor: 1000 },
    count: { dim: 'count', factor: 1 }, ct: { dim: 'count', factor: 1 }, pcs: { dim: 'count', factor: 1 },
    pc: { dim: 'count', factor: 1 }, piece: { dim: 'count', factor: 1 }, pieces: { dim: 'count', factor: 1 },
    each: { dim: 'count', factor: 1 }, ea: { dim: 'count', factor: 1 }, unit: { dim: 'count', factor: 1 },
    units: { dim: 'count', factor: 1 }, tabs: { dim: 'count', factor: 1 }, tablets: { dim: 'count', factor: 1 },
    caps: { dim: 'count', factor: 1 }, capsules: { dim: 'count', factor: 1 }, sachets: { dim: 'count', factor: 1 }
  };
  // How unit prices are shown: per 100 ml, per 100 g, per 1 piece.
  var DIMENSIONS = {
    volume: { baseUnit: 'ml', displayPer: 100, label: 'ml' },
    mass: { baseUnit: 'g', displayPer: 100, label: 'g' },
    count: { baseUnit: 'count', displayPer: 1, label: 'count' }
  };

  function normalizeUnit(unit) {
    if (isBlank(unit)) return null;
    var key = String(unit).trim().toLowerCase().replace(/\.$/, '');
    var u = UNIT_TABLE[key];
    if (!u) return null;
    return { dim: u.dim, factor: u.factor, baseUnit: DIMENSIONS[u.dim].baseUnit };
  }

  /** Size in the base unit of its dimension (ml, g or count). */
  function toBaseSize(size, unit) {
    var u = normalizeUnit(unit);
    if (!u) return NaN;
    return size * u.factor;
  }

  /** Price per one base unit (unrounded). */
  function unitPrice(price, baseSize) {
    return price / baseSize;
  }

  // ---------------------------------------------------------- tier ordering

  function normKey(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLowerCase();
  }

  /** "Entry, Mainstream، Premium" -> ["Entry","Mainstream","Premium"] */
  function parseTierOrder(text) {
    var seen = {};
    return String(text || '').split(/[,،\n;]+/).map(function (t) { return t.trim(); })
      .filter(function (t) {
        if (!t) return false;
        var k = normKey(t);
        if (seen[k]) return false;
        seen[k] = true;
        return true;
      });
  }

  // ------------------------------------------------------- ladder data rows

  var LADDER_COLUMNS = ['sku', 'subcategory', 'brand', 'product_family_id', 'tier', 'pack_size', 'unit', 'regular_price', 'promo_price'];
  var LADDER_REQUIRED = ['sku', 'subcategory', 'brand', 'product_family_id', 'tier', 'pack_size', 'unit', 'regular_price'];
  var HEADER_ALIASES = {
    sku: 'sku', item: 'sku', sku_id: 'sku',
    subcategory: 'subcategory', sub_category: 'subcategory',
    brand: 'brand',
    product_family_id: 'product_family_id', family_id: 'product_family_id', product_family: 'product_family_id',
    tier: 'tier',
    pack_size: 'pack_size', size: 'pack_size',
    unit: 'unit', pack_unit: 'unit', uom: 'unit',
    regular_price: 'regular_price', price: 'regular_price', shelf_price: 'regular_price',
    promo_price: 'promo_price', promo: 'promo_price'
  };
  var MAX_TEXT = 120;

  function normalizeHeader(h) {
    var k = String(h == null ? '' : h).replace(/^﻿/, '').trim().toLowerCase().replace(/[\s\-]+/g, '_');
    return HEADER_ALIASES[k] || null;
  }

  /**
   * Validate rows of strings (first row = header) for the ladder tools.
   * Returns { items, errors, warnings, columns }. Each message has a code,
   * a row number (1-based, as in a spreadsheet, header = row 1) and fields.
   * Rows with errors are excluded from all calculations.
   */
  function validateLadderRows(table, tierOrder) {
    var errors = [], warnings = [], items = [];
    if (!table || !table.length) {
      errors.push({ code: 'empty', row: 0 });
      return { items: items, errors: errors, warnings: warnings };
    }
    var header = table[0].map(normalizeHeader);
    var colIndex = {};
    header.forEach(function (h, i) { if (h && colIndex[h] === undefined) colIndex[h] = i; });
    var missing = LADDER_REQUIRED.filter(function (c) { return colIndex[c] === undefined; });
    if (missing.length) {
      errors.push({ code: 'missing-columns', row: 1, columns: missing });
      return { items: items, errors: errors, warnings: warnings };
    }
    var tierRank = {};
    (tierOrder || []).forEach(function (t, i) { tierRank[normKey(t)] = i; });
    var skuSeen = {};

    for (var r = 1; r < table.length; r++) {
      var cells = table[r] || [];
      var rowNo = r + 1;
      if (cells.every(isBlank)) continue;
      var get = function (c) { var i = colIndex[c]; return i === undefined ? '' : String(cells[i] == null ? '' : cells[i]).trim(); };
      var rowErrors = [];
      var rec = { row: rowNo };
      ['sku', 'subcategory', 'brand', 'product_family_id', 'tier'].forEach(function (c) {
        var v = get(c);
        if (!v) rowErrors.push({ code: 'required', row: rowNo, field: c });
        else if (v.length > MAX_TEXT) rowErrors.push({ code: 'too-long', row: rowNo, field: c });
        rec[c] = v;
      });
      rec.family = rec.product_family_id;
      var size = parseNumber(get('pack_size'));
      if (!(size > 0)) rowErrors.push({ code: 'bad-number', row: rowNo, field: 'pack_size', value: get('pack_size') });
      var unit = normalizeUnit(get('unit'));
      if (!unit) rowErrors.push({ code: 'bad-unit', row: rowNo, field: 'unit', value: get('unit') });
      var regular = parseNumber(get('regular_price'));
      if (!(regular > 0)) rowErrors.push({ code: 'bad-number', row: rowNo, field: 'regular_price', value: get('regular_price') });
      var promoRaw = get('promo_price');
      var promo = null;
      if (!isBlank(promoRaw)) {
        promo = parseNumber(promoRaw);
        if (!(promo > 0)) { rowErrors.push({ code: 'bad-number', row: rowNo, field: 'promo_price', value: promoRaw }); promo = null; }
      }
      if (rec.tier && tierRank[normKey(rec.tier)] === undefined) rowErrors.push({ code: 'unknown-tier', row: rowNo, field: 'tier', value: rec.tier });
      if (rec.sku) {
        var sk = normKey(rec.sku);
        if (skuSeen[sk]) rowErrors.push({ code: 'duplicate-sku', row: rowNo, field: 'sku', value: rec.sku, firstRow: skuSeen[sk] });
        else skuSeen[sk] = rowNo;
      }
      if (rowErrors.length) { errors.push.apply(errors, rowErrors); continue; }
      if (promo !== null && compare(promo, regular) >= 0) {
        warnings.push({ code: 'promo-not-lower', row: rowNo, field: 'promo_price', value: promoRaw });
        promo = null;
      }
      rec.tierRank = tierRank[normKey(rec.tier)];
      rec.tierLabel = tierOrder[rec.tierRank];
      rec.size = size;
      rec.unit = get('unit');
      rec.dim = unit.dim;
      rec.baseUnit = unit.baseUnit;
      rec.baseSize = size * unit.factor;
      rec.regular = regular;
      rec.promo = promo;
      items.push(rec);
    }
    if (!items.length && !errors.length) errors.push({ code: 'empty', row: 0 });
    return { items: items, errors: errors, warnings: warnings };
  }

  /** Price used in a scenario: promo price where one applies, otherwise regular. */
  function priceFor(item, scenario) {
    return scenario === 'promo' && item.promo != null ? item.promo : item.regular;
  }

  // ------------------------------------------------------------ ladder groups

  /** Groups = subcategory x comparable dimension (ml / g / count never mixed). */
  function groupLadder(items) {
    var map = {}, order = [];
    items.forEach(function (it) {
      var key = normKey(it.subcategory) + '\u0001' + it.dim;
      if (!map[key]) { map[key] = { key: key, subcategory: it.subcategory, dim: it.dim, baseUnit: it.baseUnit, items: [] }; order.push(key); }
      map[key].items.push(it);
    });
    return order.map(function (k) { return map[k]; });
  }

  /** Distinct base sizes in a group with SKU counts, smallest first. */
  function sizesInGroup(group) {
    var sizes = [];
    group.items.forEach(function (it) {
      var hit = sizes.filter(function (s) { return compare(s.baseSize, it.baseSize) === 0; })[0];
      if (hit) hit.count++;
      else sizes.push({ baseSize: it.baseSize, count: 1 });
    });
    return sizes.sort(function (a, b) { return a.baseSize - b.baseSize; });
  }

  /** Default reference size: the size with most SKUs; ties go to the smaller size. */
  function defaultRefSize(group) {
    var sizes = sizesInGroup(group);
    var best = null;
    sizes.forEach(function (s) { if (!best || s.count > best.count) best = s; });
    return best ? best.baseSize : null;
  }

  function classify(value, small, large) {
    // value is a fraction (0.2 = 20%). small/large are fractions or null (off).
    if (value < 0 && compare(value, 0) !== 0) return 'inverted';
    if (compare(value, 0) === 0) return 'equal';
    if (small != null && value < small - BAND_EPS) return 'small';
    if (large != null && value > large + BAND_EPS) return 'large';
    return null;
  }

  function byPriceThenSku(scenario) {
    return function (a, b) {
      var c = compare(priceFor(a, scenario), priceFor(b, scenario));
      if (c) return c;
      return a.sku < b.sku ? -1 : a.sku > b.sku ? 1 : 0;
    };
  }

  /**
   * Ladder at one reference size, for one scenario ('regular' | 'promo').
   * thresholds = { tierSmall, tierLarge, stepSmall, stepLarge } as fractions (null = off).
   *
   * - tierGaps: lowest price of each tier vs lowest price of the next tier up,
   *   only between tiers that are adjacent in tierOrder. If a tier in between
   *   is missing at this size the gap is NOT measured (status 'missing-tier').
   * - tierSteps: adjacent price points inside one tier.
   * - shelfSteps: every price vs the next price on the shelf, any tier (info).
   * - overlaps: a lower tier has a price above the lowest price of a higher tier.
   */
  function analyzeLadder(group, refBaseSize, scenario, thresholds, tierOrder) {
    var th = thresholds || {};
    var atSize = group.items.filter(function (it) { return compare(it.baseSize, refBaseSize) === 0; })
      .slice().sort(byPriceThenSku(scenario));
    var byTier = {};
    atSize.forEach(function (it) { (byTier[it.tierRank] = byTier[it.tierRank] || []).push(it); });
    var present = Object.keys(byTier).map(Number).sort(function (a, b) { return a - b; });

    var tierGaps = [];
    for (var i = 0; i + 1 < present.length; i++) {
      var lo = present[i], hi = present[i + 1];
      var lowItem = byTier[lo][0], highItem = byTier[hi][0];
      if (hi - lo > 1) {
        var missing = [];
        for (var m = lo + 1; m < hi; m++) missing.push(tierOrder[m]);
        tierGaps.push({ lowerTier: tierOrder[lo], upperTier: tierOrder[hi], lowerItem: lowItem, upperItem: highItem,
          status: 'missing-tier', missingTiers: missing, gap: null, flag: 'missing-tier' });
        continue;
      }
      var gap = gapPct(priceFor(highItem, scenario), priceFor(lowItem, scenario));
      tierGaps.push({ lowerTier: tierOrder[lo], upperTier: tierOrder[hi], lowerItem: lowItem, upperItem: highItem,
        status: 'measured', gap: gap, flag: classify(gap, th.tierSmall, th.tierLarge) });
    }
    var absentTiers = [];
    if (present.length) {
      for (var a = 0; a < tierOrder.length; a++) if (a < present[0] || a > present[present.length - 1]) absentTiers.push(tierOrder[a]);
    }

    var tierSteps = [];
    present.forEach(function (t) {
      var list = byTier[t];
      for (var j = 0; j + 1 < list.length; j++) {
        var s = gapPct(priceFor(list[j + 1], scenario), priceFor(list[j], scenario));
        tierSteps.push({ tier: tierOrder[t], from: list[j], to: list[j + 1], step: s, flag: classify(s, th.stepSmall, th.stepLarge) });
      }
    });

    var shelfSteps = [];
    for (var k = 0; k + 1 < atSize.length; k++) {
      var f = atSize[k], g = atSize[k + 1];
      var skipped = [];
      for (var sk = Math.min(f.tierRank, g.tierRank) + 1; sk < Math.max(f.tierRank, g.tierRank); sk++) if (!byTier[sk]) skipped.push(tierOrder[sk]);
      shelfSteps.push({ from: f, to: g, step: gapPct(priceFor(g, scenario), priceFor(f, scenario)), crossesTier: f.tierRank !== g.tierRank,
        skipsMissingTiers: skipped });
    }

    var overlaps = [];
    for (var x = 0; x < present.length; x++) {
      for (var y = x + 1; y < present.length; y++) {
        var lowerList = byTier[present[x]], upperList = byTier[present[y]];
        var lowerMax = lowerList[lowerList.length - 1], upperMin = upperList[0];
        if (compare(priceFor(lowerMax, scenario), priceFor(upperMin, scenario)) >= 0) {
          overlaps.push({ lowerTier: tierOrder[present[x]], upperTier: tierOrder[present[y]], lowerItem: lowerMax, upperItem: upperMin,
            equal: compare(priceFor(lowerMax, scenario), priceFor(upperMin, scenario)) === 0 });
        }
      }
    }
    return { refBaseSize: refBaseSize, scenario: scenario, atSize: atSize, tierGaps: tierGaps, absentTiers: absentTiers,
      tierSteps: tierSteps, shelfSteps: shelfSteps, overlaps: overlaps };
  }

  // -------------------------------------------------------------- size curve

  /**
   * Generic size curve: sizes of ONE product, adjacent sizes compared by unit price.
   * points = [{ size (base units), price, ...anything }]. Returns pairs smallest first.
   * status: 'ok' (larger pack is cheaper per unit), 'equal', 'inverted'.
   */
  function sizeCurve(points) {
    var sorted = points.slice().sort(function (a, b) { return a.size - b.size; });
    var pairs = [];
    for (var i = 0; i + 1 < sorted.length; i++) {
      var s = sorted[i], l = sorted[i + 1];
      var us = unitPrice(s.price, s.size), ul = unitPrice(l.price, l.size);
      var c = compare(ul, us);
      pairs.push({ small: s, large: l, unitSmall: us, unitLarge: ul, change: gapPct(ul, us),
        status: c > 0 ? 'inverted' : c === 0 ? 'equal' : 'ok' });
    }
    return { points: sorted, pairs: pairs };
  }

  /**
   * Size curves per product_family_id (never by brand alone).
   * A family is skipped, with a reason, when it mixes units, brands or
   * subcategories, has two SKUs at the same size, or has only one size.
   */
  function analyzeSizeCurves(items, scenario) {
    var fam = {}, order = [];
    items.forEach(function (it) {
      var k = normKey(it.family);
      if (!fam[k]) { fam[k] = []; order.push(k); }
      fam[k].push(it);
    });
    var families = [], skipped = [];
    order.forEach(function (k) {
      var list = fam[k];
      var id = list[0].family;
      var distinct = function (f) { var s = {}; list.forEach(function (it) { s[normKey(it[f])] = 1; }); return Object.keys(s).length; };
      if (distinct('dim') > 1) return skipped.push({ family: id, reason: 'mixed-units', items: list });
      if (distinct('brand') > 1) return skipped.push({ family: id, reason: 'multi-brand', items: list });
      if (distinct('subcategory') > 1) return skipped.push({ family: id, reason: 'multi-subcategory', items: list });
      var sizes = sizesInGroup({ items: list });
      if (sizes.some(function (s) { return s.count > 1; })) return skipped.push({ family: id, reason: 'duplicate-size', items: list });
      if (list.length < 2) return skipped.push({ family: id, reason: 'single-size', items: list });
      var curve = sizeCurve(list.map(function (it) { return { size: it.baseSize, price: priceFor(it, scenario), item: it }; }));
      families.push({ family: id, brand: list[0].brand, subcategory: list[0].subcategory, dim: list[0].dim, curve: curve });
    });
    return { families: families, skipped: skipped };
  }

  /** Counts of every flag for one scenario across all groups. */
  function ladderCounts(groups, refSizes, scenario, thresholds, tierOrder, sizeResult) {
    var c = { tierSmall: 0, tierLarge: 0, tierInverted: 0, tierEqual: 0, missingTier: 0, stepSmall: 0, stepLarge: 0, stepEqual: 0,
      overlap: 0, sizeInverted: 0, sizeEqual: 0, sizeOk: 0, familiesSkipped: 0 };
    groups.forEach(function (g) {
      var res = analyzeLadder(g, refSizes[g.key], scenario, thresholds, tierOrder);
      res.tierGaps.forEach(function (t) {
        if (t.flag === 'small') c.tierSmall++; else if (t.flag === 'large') c.tierLarge++;
        else if (t.flag === 'inverted') c.tierInverted++; else if (t.flag === 'equal') c.tierEqual++;
        else if (t.flag === 'missing-tier') c.missingTier++;
      });
      res.tierSteps.forEach(function (s) {
        if (s.flag === 'small') c.stepSmall++; else if (s.flag === 'large') c.stepLarge++; else if (s.flag === 'equal') c.stepEqual++;
      });
      c.overlap += res.overlaps.length;
    });
    sizeResult.families.forEach(function (f) {
      f.curve.pairs.forEach(function (p) {
        if (p.status === 'inverted') c.sizeInverted++; else if (p.status === 'equal') c.sizeEqual++; else c.sizeOk++;
      });
    });
    c.familiesSkipped = sizeResult.skipped.filter(function (s) { return s.reason !== 'single-size'; }).length;
    return c;
  }

  // -------------------------------------------------------------- gap filler

  function centsToPrice(c) { return c / 100; }

  function passesBand(gap, bandMin, bandMax) {
    return gap >= bandMin - BAND_EPS && gap <= bandMax + BAND_EPS;
  }

  /**
   * Middle prices between `lower` and `upper` so that BOTH gaps sit inside
   * [bandMin, bandMax] (fractions). Returns:
   *   status 'invalid' | 'no-feasible' (no price at all fits the band)
   *        | 'no-ending' (prices fit, but none ends in .95) | 'ok'
   *   range: exact feasible interval with its gaps, candidates: .95 prices
   *   that still pass after rounding, each with both gaps re-checked.
   */
  function gapFill(lower, upper, bandMin, bandMax, opts) {
    opts = opts || {};
    var endingCents = opts.endingCents == null ? 95 : opts.endingCents;
    var maxCandidates = opts.maxCandidates || 40;
    var problems = [];
    if (!(lower > 0)) problems.push('lower');
    if (!(upper > 0)) problems.push('upper');
    if (lower > 0 && upper > 0 && !(upper > lower)) problems.push('order');
    if (!(bandMin >= 0)) problems.push('bandMin');
    if (!(bandMax > 0) || !(bandMax <= 10)) problems.push('bandMax');
    if (bandMin >= 0 && bandMax > 0 && !(bandMax >= bandMin)) problems.push('bandOrder');
    if (problems.length) return { status: 'invalid', problems: problems };

    var ratio = upper / lower;
    var needMin = (1 + bandMin) * (1 + bandMin), needMax = (1 + bandMax) * (1 + bandMax);
    var lo = Math.max(lower * (1 + bandMin), upper / (1 + bandMax));
    var hi = Math.min(lower * (1 + bandMax), upper / (1 + bandMin));
    var base = { lower: lower, upper: upper, bandMin: bandMin, bandMax: bandMax, ratio: ratio, overallGap: ratio - 1,
      needRatioMin: needMin, needRatioMax: needMax };
    if (lo > hi && compare(lo, hi) !== 0) {
      base.status = 'no-feasible';
      base.reason = ratio < needMin ? 'too-close' : 'too-far';
      return base;
    }
    if (hi < lo) hi = lo;
    base.range = { lo: lo, hi: hi, loGaps: [gapPct(lo, lower), gapPct(upper, lo)], hiGaps: [gapPct(hi, lower), gapPct(upper, hi)] };
    var candidates = [], more = false;
    var startWhole = Math.floor(lo) - 1, endWhole = Math.ceil(hi) + 1;
    for (var w = startWhole; w <= endWhole; w++) {
      var cents = w * 100 + endingCents;
      if (cents <= 0) continue;
      var p = centsToPrice(cents);
      var g1 = gapPct(p, lower), g2 = gapPct(upper, p);
      if (passesBand(g1, bandMin, bandMax) && passesBand(g2, bandMin, bandMax)) {
        if (candidates.length >= maxCandidates) { more = true; break; }
        candidates.push({ price: p, gapLower: g1, gapUpper: g2 });
      }
    }
    base.candidates = candidates;
    base.more = more;
    base.status = candidates.length ? 'ok' : 'no-ending';
    return base;
  }

  // ------------------------------------------------------- promo breakpoints

  /**
   * For a small and a large pack of one product: the prices at which the unit
   * prices are exactly equal, and the nearest cent prices that keep the
   * larger pack strictly cheaper per unit.
   *   smallFloor: the small pack must stay ABOVE this (else the ladder inverts)
   *   largeCeiling: the large pack must stay BELOW this
   */
  function breakpoints(small, large) {
    if (!(small.size > 0 && large.size > 0 && small.price > 0 && large.price > 0) || !(large.size > small.size)) return null;
    var smallEq = large.price * small.size / large.size;
    var largeEq = small.price * large.size / small.size;
    function centsAbove(x) {
      var c = x * 100, r = Math.round(c);
      return (Math.abs(c - r) < 1e-6 ? r + 1 : Math.ceil(c)) / 100;
    }
    function centsBelow(x) {
      var c = x * 100, r = Math.round(c);
      return (Math.abs(c - r) < 1e-6 ? r - 1 : Math.floor(c)) / 100;
    }
    return { smallEqual: smallEq, smallFloorCents: centsAbove(smallEq), largeEqual: largeEq, largeCeilingCents: centsBelow(largeEq),
      smallStatus: compare(small.price, smallEq), largeStatus: compare(large.price, largeEq) };
  }

  /**
   * Promo ladder: rows = [{ label, size, regular, promo|null }] for ONE product
   * in ONE unit. Returns per-scenario size curves, and validation messages.
   */
  function promoLadder(rows) {
    var errors = [], warnings = [], clean = [];
    rows.forEach(function (r, i) {
      var size = parseNumber(r.size), reg = parseNumber(r.regular);
      var promo = isBlank(r.promo) ? null : parseNumber(r.promo);
      var bad = false;
      if (!(size > 0)) { errors.push({ code: 'bad-number', row: i + 1, field: 'size', value: r.size }); bad = true; }
      if (!(reg > 0)) { errors.push({ code: 'bad-number', row: i + 1, field: 'regular', value: r.regular }); bad = true; }
      if (promo !== null && !(promo > 0)) { errors.push({ code: 'bad-number', row: i + 1, field: 'promo', value: r.promo }); bad = true; }
      if (bad) return;
      if (promo !== null && compare(promo, reg) > 0) warnings.push({ code: 'promo-above-regular', row: i + 1 });
      clean.push({ row: i + 1, label: r.label, size: size, regular: reg, promo: promo });
    });
    clean.forEach(function (a, i) {
      clean.forEach(function (b, j) { if (j > i && compare(a.size, b.size) === 0) errors.push({ code: 'duplicate-size', row: b.row, firstRow: a.row }); });
    });
    if (clean.length < 2 && !errors.length) errors.push({ code: 'need-two', row: 0 });
    if (errors.length) return { errors: errors, warnings: warnings };
    function curve(sc) {
      return sizeCurve(clean.map(function (r) { return { size: r.size, price: sc === 'promo' && r.promo != null ? r.promo : r.regular, row: r }; }));
    }
    return { errors: errors, warnings: warnings, rows: clean, regular: curve('regular'), promo: curve('promo') };
  }

  // -------------------------------------------------------- value per active

  var AMOUNT_UNITS = { mg: 1, g: 1000, mcg: 0.001, 'µg': 0.001, 'μg': 0.001, ug: 0.001 };

  /** "dha + EPA" and "EPA+DHA" are the same defined combination. */
  function activeKey(name) {
    return String(name || '').split('+').map(function (p) { return normKey(p); }).filter(Boolean).sort().join('+');
  }

  /**
   * rows = [{ label, active, price, unitsPerPack, amount, amountUnit, basis: 'unit'|'serving', unitsPerServing }]
   * Groups rows by active key; ranks ONLY inside a group, by cost per 100 mg.
   */
  function valuePerActive(rows) {
    var errors = [], warnings = [], groups = {}, order = [];
    rows.forEach(function (r, i) {
      var row = i + 1, bad = false;
      var key = activeKey(r.active);
      if (!key) { errors.push({ code: 'required', row: row, field: 'active' }); bad = true; }
      else if (String(r.active).length > MAX_TEXT) { errors.push({ code: 'too-long', row: row, field: 'active' }); bad = true; }
      var price = parseNumber(r.price), units = parseNumber(r.unitsPerPack), amount = parseNumber(r.amount);
      if (!(price > 0)) { errors.push({ code: 'bad-number', row: row, field: 'price', value: r.price }); bad = true; }
      if (!(units > 0)) { errors.push({ code: 'bad-number', row: row, field: 'unitsPerPack', value: r.unitsPerPack }); bad = true; }
      if (!(amount > 0)) { errors.push({ code: 'bad-number', row: row, field: 'amount', value: r.amount }); bad = true; }
      var factor = AMOUNT_UNITS[String(r.amountUnit || '').trim().toLowerCase()];
      if (!factor) { errors.push({ code: 'bad-unit', row: row, field: 'amountUnit', value: r.amountUnit }); bad = true; }
      var ups = 1;
      if (r.basis === 'serving') {
        ups = parseNumber(r.unitsPerServing);
        if (!(ups > 0)) { errors.push({ code: 'bad-number', row: row, field: 'unitsPerServing', value: r.unitsPerServing }); bad = true; }
      } else if (r.basis !== 'unit') { errors.push({ code: 'bad-basis', row: row, field: 'basis' }); bad = true; }
      if (bad) return;
      var mgPerLabel = amount * factor;
      var mgPerUnit = mgPerLabel / ups;
      var servings = units / ups;
      if (r.basis === 'serving' && !approxEqual(servings, Math.round(servings))) warnings.push({ code: 'partial-serving', row: row });
      var totalMg = units * mgPerUnit;
      var item = { row: row, label: r.label, active: String(r.active).trim(), activeKey: key, price: price, unitsPerPack: units,
        basis: r.basis, unitsPerServing: ups, mgPerLabel: mgPerLabel, mgPerUnit: mgPerUnit, servings: servings, totalMg: totalMg,
        costPer100mg: price / (totalMg / 100) };
      if (!groups[key]) { groups[key] = { key: key, label: item.active, items: [] }; order.push(key); }
      groups[key].items.push(item);
    });
    var list = order.map(function (k) {
      var g = groups[k];
      g.items.sort(function (a, b) { return compare(a.costPer100mg, b.costPer100mg) || a.row - b.row; });
      g.items.forEach(function (it, idx) {
        it.sameCostAsPrevious = idx > 0 && compare(it.costPer100mg, g.items[idx - 1].costPer100mg) === 0;
        it.vsLowest = gapPct(it.costPer100mg, g.items[0].costPer100mg);
      });
      return g;
    });
    return { errors: errors, warnings: warnings, groups: list };
  }

  return {
    REL_EPS: REL_EPS, approxEqual: approxEqual, compare: compare, gapPct: gapPct,
    parseNumber: parseNumber, isBlank: isBlank, normalizeUnit: normalizeUnit, toBaseSize: toBaseSize, unitPrice: unitPrice,
    DIMENSIONS: DIMENSIONS, parseTierOrder: parseTierOrder, normKey: normKey,
    LADDER_COLUMNS: LADDER_COLUMNS, LADDER_REQUIRED: LADDER_REQUIRED, normalizeHeader: normalizeHeader,
    validateLadderRows: validateLadderRows, priceFor: priceFor, groupLadder: groupLadder, sizesInGroup: sizesInGroup,
    defaultRefSize: defaultRefSize, classify: classify, analyzeLadder: analyzeLadder, sizeCurve: sizeCurve,
    analyzeSizeCurves: analyzeSizeCurves, ladderCounts: ladderCounts, gapFill: gapFill, breakpoints: breakpoints,
    promoLadder: promoLadder, AMOUNT_UNITS: AMOUNT_UNITS, activeKey: activeKey, valuePerActive: valuePerActive
  };
}));
