/* Price Ladder Auditor + Ladder Visualizer. Same data, same filters. */
(function () {
  'use strict';
  var C = PT.calc, IO = PT.io, U = PT.ui, el = U.el, fmt = U.fmt;

  // Hypothetical sample in SAR. Kept identical to ../samples/price-ladder-template.csv (a test checks this).
  var SAMPLE = [
    'sku,subcategory,brand,product_family_id,tier,pack_size,unit,regular_price,promo_price',
    'SH-PL-400,Shampoo,Store Brand,PL-SH-BASIC,Entry,400,ml,9.95,',
    'SH-PL-800,Shampoo,Store Brand,PL-SH-BASIC,Entry,800,ml,19.90,',
    'SH-A-400,Shampoo,Brand A,A-SH-SOFT,Mainstream,400,ml,16.95,14.95',
    'SH-B-200,Shampoo,Brand B,B-SH-CLASSIC,Mainstream,200,ml,11.50,',
    'SH-B-400,Shampoo,Brand B,B-SH-CLASSIC,Mainstream,400,ml,18.95,',
    'SH-B-700,Shampoo,Brand B,B-SH-CLASSIC,Mainstream,700,ml,34.95,',
    'SH-B-AD-700,Shampoo,Brand B,B-SH-ANTIDANDRUFF,Mainstream,700,ml,29.95,',
    'SH-C-400,Shampoo,Brand C,C-SH-SENSITIVE,Premium,400,ml,32.95,',
    'CO-PL-400,Conditioner,Store Brand,PL-CO-BASIC,Entry,400,ml,10.95,',
    'CO-C-400,Conditioner,Brand C,C-CO-SENSITIVE,Premium,400,ml,34.95,',
    'DI-PL-40,Diapers size 4,Store Brand,PL-DI-4,Entry,40,count,39.95,',
    'DI-D-40,Diapers size 4,Brand D,D-DI-4,Mainstream,40,count,59.95,44.95',
    'DI-D-80,Diapers size 4,Brand D,D-DI-4,Mainstream,80,count,109.95,',
    'DI-E-40,Diapers size 4,Brand E,E-DI-4,Premium,40,count,79.95,'
  ].join('\n') + '\n';
  var DEFAULT_TIERS = 'Entry, Mainstream, Premium';
  var DEFAULT_TH = { 'th-tier-small': '15', 'th-tier-large': '60', 'th-step-small': '5', 'th-step-large': '' };
  var SHAPES = ['circle', 'square', 'triangle', 'diamond'];

  var $ = function (id) { return document.getElementById(id); };
  var state = { items: [], groups: [], refSizes: {}, groupKey: null, tierOrder: [], view: null, selectedSku: null };

  function scenario() { return document.querySelector('input[name="scenario"]:checked').value; }
  function scenarioLabel(sc) { return sc === 'promo' ? 'أثناء العرض (Promo)' : 'العادي (Regular)'; }
  function sizeLabel(baseSize, dim) { return fmt.num(baseSize) + ' ' + C.DIMENSIONS[dim].label; }
  function perLabel(dim) { var d = C.DIMENSIONS[dim]; return el('span', {}, ['لكل ', U.num(d.displayPer + ' ' + d.label)]); }
  function displayUnit(unitPrice, dim) { return unitPrice * C.DIMENSIONS[dim].displayPer; }
  function itemName(it) { return it.sku + ' · ' + it.brand; }
  function price(it, sc) { return C.priceFor(it, sc); }
  function priceText(it, sc) {
    var p = price(it, sc);
    return fmt.price(p) + (sc === 'promo' && it.promo != null ? ' (عرض)' : '');
  }

  // ------------------------------------------------------------ thresholds
  function readThresholds() {
    var out = {}, problems = [];
    [['th-tier-small', 'tierSmall'], ['th-tier-large', 'tierLarge'], ['th-step-small', 'stepSmall'], ['th-step-large', 'stepLarge']].forEach(function (p) {
      var input = $(p[0]), v = U.readNumber(input);
      if (v === null) { out[p[1]] = null; input.removeAttribute('aria-invalid'); return; }
      if (!(v >= 0) || v > 1000) { problems.push(input.labels[0].textContent + ': رقم مش صحيح'); input.setAttribute('aria-invalid', 'true'); out[p[1]] = null; return; }
      input.removeAttribute('aria-invalid');
      out[p[1]] = v / 100;
    });
    if (out.tierSmall != null && out.tierLarge != null && out.tierLarge < out.tierSmall) problems.push('حد الفجوة الكبيرة أصغر من حد «قريب أوي».');
    var box = U.clear($('th-msgs'));
    U.messageList(box, 'مشاكل في الحدود', problems, 'error');
    return out;
  }

  // ------------------------------------------------------------------ data
  function run() {
    var msgs = U.clear($('data-msgs'));
    var table;
    try { table = IO.parseCSV($('csv').value); }
    catch (e) { table = null; U.messageList(msgs, 'مش قادرين نقرا البيانات', [{ code: e.code, detail: e.detail }], 'error'); }
    state.tierOrder = C.parseTierOrder($('tiers').value);
    var res = table ? C.validateLadderRows(table, state.tierOrder) : { items: [], errors: [], warnings: [] };
    if (!state.tierOrder.length) U.messageList(msgs, 'ناقص', ['اكتب ترتيب الدرجات (Tier order).'], 'error');
    U.messageList(msgs, 'صفوف فيها أخطاء واتشالت من الحساب', res.errors, 'error');
    U.messageList(msgs, 'تنبيهات', res.warnings, 'warning');
    state.items = res.items;
    if (res.items.length) msgs.appendChild(el('p', { className: 'note', text: 'اتقرا ' + res.items.length + ' SKU سليم.' }));
    state.groups = C.groupLadder(state.items);
    var refs = {};
    state.groups.forEach(function (g) {
      var prev = state.refSizes[g.key];
      var ok = prev != null && C.sizesInGroup(g).some(function (s) { return C.compare(s.baseSize, prev) === 0; });
      refs[g.key] = ok ? prev : C.defaultRefSize(g);
    });
    state.refSizes = refs;
    if (!state.groups.some(function (g) { return g.key === state.groupKey; })) state.groupKey = state.groups.length ? state.groups[0].key : null;
    renderFilters();
    renderAll();
  }

  function currentGroup() { return state.groups.filter(function (g) { return g.key === state.groupKey; })[0] || null; }

  function renderFilters() {
    var gs = U.clear($('group'));
    state.groups.forEach(function (g) {
      gs.appendChild(el('option', { value: g.key, text: g.subcategory + ' (' + C.DIMENSIONS[g.dim].label + ') — ' + g.items.length + ' SKU', selected: g.key === state.groupKey }));
    });
    gs.disabled = !state.groups.length;
    renderRefSizes();
  }

  function renderRefSizes() {
    var rs = U.clear($('refsize')), g = currentGroup();
    rs.disabled = !g;
    if (!g) return;
    C.sizesInGroup(g).forEach(function (s) {
      rs.appendChild(el('option', { value: String(s.baseSize), text: sizeLabel(s.baseSize, g.dim) + ' — ' + s.count + ' SKU',
        selected: C.compare(s.baseSize, state.refSizes[g.key]) === 0 }));
    });
  }

  function renderAll() {
    var th = readThresholds();
    renderCounts(th);
    renderAudit(th);
    renderViz(th);
  }

  // ---------------------------------------------------------------- counts
  function renderCounts(th) {
    var box = U.clear($('counts'));
    if (!state.groups.length) { box.appendChild(el('p', { className: 'note', text: 'مفيش بيانات سليمة لسه.' })); return; }
    var reg = C.ladderCounts(state.groups, state.refSizes, 'regular', th, state.tierOrder, C.analyzeSizeCurves(state.items, 'regular'));
    var pro = C.ladderCounts(state.groups, state.refSizes, 'promo', th, state.tierOrder, C.analyzeSizeCurves(state.items, 'promo'));
    var rows = [
      ['Tier gap: قريب أوي', 'tierSmall'], ['Tier gap: فجوة كبيرة', 'tierLarge'], ['Tier gap: مقلوب', 'tierInverted'],
      ['Tier gap: نفس السعر', 'tierEqual'], ['درجة ناقصة (gap ما اتقاسش)', 'missingTier'], ['تداخل درجات', 'overlap'],
      ['Step جوه الدرجة: قريب أوي', 'stepSmall'], ['Step جوه الدرجة: كبير', 'stepLarge'], ['Step جوه الدرجة: نفس السعر', 'stepEqual'],
      ['Size curve: مقلوب', 'sizeInverted'], ['Size curve: سعر وحدة متساوي', 'sizeEqual'], ['Size curve: سليم', 'sizeOk'],
      ['Families ما اتقارنتش (بيانات مش واضحة)', 'familiesSkipped']
    ].map(function (r) { return [r[0], U.num(String(reg[r[1]])), U.num(String(pro[r[1]]))]; });
    box.appendChild(U.table({ caption: 'عدد الأعلام', columns: [{ label: 'العلم' }, { label: 'العادي' }, { label: 'أثناء العرض' }], rows: rows, rowHeader: true, stack: false }));
  }

  // ----------------------------------------------------------------- audit
  function explainGap(t, th) {
    switch (t.flag) {
      case 'small': return 'أقل من ' + fmt.pctPlain(th.tierSmall) + ': العميل ممكن مايشوفش سبب يطلع درجة. سؤال، مش قرار.';
      case 'large': return 'أكبر من ' + fmt.pctPlain(th.tierLarge) + ': ممكن تكون فجوة (Hole) مفيهاش اختيار. اتأكد إن فيه طلب فعلًا قبل ما تملاها.';
      case 'inverted': return 'أرخص منتج في الدرجة الأعلى أرخص من أرخص منتج في الدرجة اللي تحتها. راجع الـ tier أو السعر.';
      case 'equal': return 'أرخص سعر في الدرجتين متساوي بالظبط.';
      case 'missing-tier': return 'الدرجة «' + t.missingTiers.join('، ') + '» مش موجودة في الحجم ده، فما قسناش الـ gap بين ' + t.lowerTier + ' و ' + t.upperTier + ' (ما وصلناش فوق الدرجة الناقصة).';
      default: return 'جوه الحدود اللي اخترتها.';
    }
  }
  function explainStep(s, th) {
    switch (s.flag) {
      case 'small': return 'أقل من ' + fmt.pctPlain(th.stepSmall) + ': في عين العميل ممكن يبقوا نفس السعر. سؤال: الاتنين بيقدموا فايدة مختلفة؟';
      case 'large': return 'أكبر من ' + fmt.pctPlain(th.stepLarge) + ' جوه نفس الدرجة. اتأكد إن الـ tier متصنف صح.';
      case 'equal': return 'سعرين متساويين بالظبط جوه نفس الدرجة.';
      case 'inverted': return 'ترتيب غير متوقع.';
      default: return 'جوه الحدود اللي اخترتها.';
    }
  }
  function explainSize(p, dim) {
    if (p.status === 'inverted') return 'العبوة الأكبر أغلى في الوحدة (' + fmt.pct(p.change) + '). اللي بياخد الكبيرة بيدفع أكتر.';
    if (p.status === 'equal') return 'سعر الوحدة متساوي: الكبيرة مش بتوفّر حاجة. علم لوحده، مش مقلوب.';
    return 'العبوة الأكبر أرخص في الوحدة (' + fmt.pct(p.change) + ').';
  }
  var SKIP_REASON = {
    'mixed-units': 'الـ family فيها وحدات مختلفة (ml و g مثلًا)، فما قارنّاش.',
    'multi-brand': 'نفس الـ product_family_id على أكتر من brand. اتأكد من الـ ID؛ ما قارنّاش.',
    'multi-subcategory': 'نفس الـ product_family_id في أكتر من subcategory. ما قارنّاش.',
    'duplicate-size': 'فيه أكتر من SKU بنفس الحجم في الـ family، فمش واضح نقارن مين. ما قارنّاش.',
    'single-size': 'حجم واحد بس، فمفيش Size curve.'
  };

  function renderAudit(th) {
    var box = U.clear($('audit')), g = currentGroup(), sc = scenario();
    if (!g) { box.appendChild(el('p', { className: 'note', text: 'مفيش بيانات تتحلل.' })); return; }
    var ref = state.refSizes[g.key];
    var res = C.analyzeLadder(g, ref, sc, th, state.tierOrder);
    box.appendChild(el('p', {}, [el('strong', { text: g.subcategory }), ' · الحجم المرجعي ', U.num(sizeLabel(ref, g.dim)), ' · ', scenarioLabel(sc), ' · ', U.num(String(res.atSize.length)), ' SKU في الحجم ده']));
    var others = g.items.length - res.atSize.length;
    if (others > 0) box.appendChild(el('p', { className: 'note', text: others + ' SKU بأحجام تانية مش داخلين في الـ Tier gap هنا. غيّر الحجم المرجعي عشان تشوفهم.' }));

    // Tier gaps
    box.appendChild(el('h3', { text: 'الـ Tier gap: أرخص سعر في كل درجة قدام أرخص سعر في الدرجة اللي تحتها على طول' }));
    if (!res.tierGaps.length) box.appendChild(el('p', { className: 'note', text: 'محتاج درجتين على الأقل في الحجم ده.' }));
    else box.appendChild(U.table({
      columns: [{ label: 'الدرجتين' }, { label: 'الأرخص تحت' }, { label: 'الأرخص فوق' }, { label: 'Tier gap' }, { label: 'العلم' }, { label: 'المعنى' }],
      rows: res.tierGaps.map(function (t) {
        return { className: t.flag === 'inverted' ? 'row-bad' : (t.flag === 'small' || t.flag === 'large') ? 'row-warn' : null, cells: [
          U.en(t.lowerTier + ' → ' + t.upperTier),
          [itemName(t.lowerItem), ' ', U.num(priceText(t.lowerItem, sc))],
          [itemName(t.upperItem), ' ', U.num(priceText(t.upperItem, sc))],
          t.gap == null ? 'ما اتقاسش' : U.num(fmt.pct(t.gap)),
          U.badge(t.flag), explainGap(t, th)] };
      })
    }));
    if (res.absentTiers.length) box.appendChild(el('p', { className: 'note', text: 'درجات مش موجودة في الحجم ده خالص (في الأطراف): ' + res.absentTiers.join('، ') + '.' }));
    if (res.overlaps.length) {
      box.appendChild(el('h3', { text: 'تداخل درجات' }));
      var ul = el('ul');
      res.overlaps.forEach(function (o) {
        ul.appendChild(el('li', {}, [U.badge('overlap'), ' ', itemName(o.lowerItem) + ' (' + o.lowerTier + ') ', U.num(priceText(o.lowerItem, sc)),
          o.equal ? ' بنفس سعر ' : ' أغلى من ', itemName(o.upperItem) + ' (' + o.upperTier + ') ', U.num(priceText(o.upperItem, sc)),
          '. راجع تصنيف الدرجة أو الفايدة اللي العميل شايفها.']));
      });
      box.appendChild(ul);
    }

    // Steps inside a tier
    box.appendChild(el('h3', { text: 'الـ Price point steps جوه نفس الدرجة' }));
    if (!res.tierSteps.length) box.appendChild(el('p', { className: 'note', text: 'مفيش درجة فيها أكتر من سعر في الحجم ده.' }));
    else box.appendChild(U.table({
      columns: [{ label: 'Tier' }, { label: 'من' }, { label: 'لـ' }, { label: 'Step' }, { label: 'العلم' }, { label: 'المعنى' }],
      rows: res.tierSteps.map(function (s) {
        return { className: s.flag === 'small' || s.flag === 'large' ? 'row-warn' : null, cells: [U.en(s.tier),
          [itemName(s.from), ' ', U.num(priceText(s.from, sc))], [itemName(s.to), ' ', U.num(priceText(s.to, sc))],
          U.num(fmt.pct(s.step)), U.badge(s.flag), explainStep(s, th)] };
      })
    }));

    // Shelf steps (info)
    if (res.shelfSteps.length) {
      var det = el('details');
      det.appendChild(el('summary', { text: 'كل الـ Steps على الرف بالترتيب (معلومة، مش علم)' }));
      det.appendChild(el('p', { className: 'note', text: 'الـ Step هنا بين أي سعر والسعر اللي بعده على طول، حتى لو في درجة تانية. ده رقم مختلف عن الـ Tier gap.' }));
      det.appendChild(U.table({
        columns: [{ label: 'من' }, { label: 'لـ' }, { label: 'Step' }, { label: 'بيعدّي درجة؟' }],
        rows: res.shelfSteps.map(function (s) {
          return [[itemName(s.from), ' ', U.num(priceText(s.from, sc))], [itemName(s.to), ' ', U.num(priceText(s.to, sc))], U.num(fmt.pct(s.step)),
            s.skipsMissingTiers.length ? 'أيوه: ' + s.from.tierLabel + ' → ' + s.to.tierLabel + '، وبيعدّي فوق درجة ناقصة (' + s.skipsMissingTiers.join('، ') + '). ده مش Tier gap.'
              : s.crossesTier ? 'أيوه: ' + s.from.tierLabel + ' → ' + s.to.tierLabel : 'لأ: نفس الدرجة'];
        })
      }));
      box.appendChild(det);
    }

    // Size curve, per product family (never brand alone)
    box.appendChild(el('h3', { text: 'الـ Size curve: أحجام نفس المنتج (نفس product_family_id)' }));
    var sizes = C.analyzeSizeCurves(state.items, sc);
    var inGroup = function (it) { return C.normKey(it.subcategory) + '\u0001' + it.dim === g.key; };
    var fams = sizes.families.filter(function (f) { return inGroup(f.curve.points[0].item); });
    var rows = [];
    fams.forEach(function (f) {
      f.curve.pairs.forEach(function (p) {
        rows.push({ className: p.status === 'inverted' ? 'row-bad' : null, cells: [
          [U.en(f.family), ' · ', f.brand],
          U.num(sizeLabel(p.small.size, f.dim) + ' → ' + sizeLabel(p.large.size, f.dim)),
          [U.num(fmt.unit(displayUnit(p.unitSmall, f.dim)) + ' → ' + fmt.unit(displayUnit(p.unitLarge, f.dim))), ' ', perLabel(f.dim)],
          U.num(fmt.pct(p.change)), U.badge(p.status === 'ok' ? 'ok' : p.status), explainSize(p, f.dim)] });
      });
    });
    if (!rows.length) box.appendChild(el('p', { className: 'note', text: 'مفيش family فيها أكتر من حجم في الفئة دي.' }));
    else box.appendChild(U.table({ columns: [{ label: 'Family' }, { label: 'الأحجام' }, { label: 'سعر الوحدة' }, { label: 'التغيير' }, { label: 'العلم' }, { label: 'المعنى' }], rows: rows }));
    var skipped = sizes.skipped.filter(function (s) { return s.items.some(inGroup); });
    if (skipped.length) {
      var sl = el('ul', { className: 'note' });
      skipped.forEach(function (s) { sl.appendChild(el('li', {}, [U.en(s.family), ': ', SKIP_REASON[s.reason]])); });
      box.appendChild(el('p', { className: 'note', text: 'Families ما اتقارنتش:' }));
      box.appendChild(sl);
    }
    box.appendChild(el('p', { className: 'note', text: 'الـ Size curve بيقارن أحجام نفس المنتج/التركيبة بس، بالـ product_family_id. منتجين من نفس الـ brand بـ family مختلفة مش بيتقارنوا.' }));
  }

  // ------------------------------------------------------------ visualizer
  function tierClass(rank) { return 'tier-' + (rank < 4 ? rank : 'x'); }

  function shapeNode(rank, x, y, r) {
    var kind = SHAPES[rank] || 'circle';
    if (kind === 'square') return el('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 1.5 });
    if (kind === 'triangle') return el('polygon', { points: [x, y - r - 1, x + r + 1, y + r, x - r - 1, y + r].join(' ') });
    if (kind === 'diamond') return el('polygon', { points: [x, y - r - 1, x + r + 1, y, x, y + r + 1, x - r - 1, y].join(' ') });
    return el('circle', { cx: x, cy: y, r: r });
  }

  function niceTicks(min, max, count) {
    var span = max - min, step = Math.pow(10, Math.floor(Math.log10(span / count)));
    var err = span / count / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var ticks = [];
    for (var v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
    return ticks;
  }

  function closeness(th) { return th.stepSmall != null ? th.stepSmall : 0.05; }

  function renderViz(th) {
    var g = currentGroup(), sc = scenario();
    var legend = U.clear($('legend')), chart = U.clear($('chart')), tbl = U.clear($('viz-table'));
    U.clear($('detail'));
    if (!g) { chart.appendChild(el('p', { className: 'note', text: 'مفيش بيانات.' })); return; }
    var ref = state.refSizes[g.key];
    var pts = g.items.filter(function (it) { return C.compare(it.baseSize, ref) === 0; })
      .sort(function (a, b) { return C.compare(price(a, sc), price(b, sc)) || (a.sku < b.sku ? -1 : 1); });
    var tiersShown = {};
    pts.forEach(function (p) { tiersShown[p.tierRank] = true; });
    Object.keys(tiersShown).map(Number).sort().forEach(function (rank) {
      var icon = el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' }, [el('g', { className: tierClass(rank) }, shapeNode(rank, 8, 8, 5))]);
      legend.appendChild(el('li', {}, [icon, U.en(state.tierOrder[rank])]));
    });
    var caption = g.subcategory + ' · ' + sizeLabel(ref, g.dim) + ' · ' + scenarioLabel(sc);

    // ---- SVG chart
    var W = Math.max(280, Math.floor(chart.clientWidth || 320));
    var padL = 16, padR = 16, top = 16, laneH = 30;
    var prices = pts.map(function (p) { return price(p, sc); });
    var min = Math.min.apply(null, prices), max = Math.max.apply(null, prices);
    if (!(max > min)) { min = min - 1; max = max + 1; }
    var pad = (max - min) * 0.06;
    min = Math.max(0, min - pad); max = max + pad;
    var x = function (v) { return padL + (v - min) / (max - min) * (W - padL - padR); };
    var charW = 6.6, lanes = [], placed = [];
    pts.forEach(function (p) {
      var px = x(price(p, sc));
      var label = fmt.price(price(p, sc)) + ' ' + p.brand;
      var w = label.length * charW;
      var anchorEnd = px + 10 + w > W - 4;
      var x0 = anchorEnd ? px - 10 - w : px - 8, x1 = anchorEnd ? px + 8 : px + 10 + w;
      var lane = 0;
      while (lanes[lane] && lanes[lane].some(function (iv) { return !(x1 + 6 < iv[0] || x0 - 6 > iv[1]); })) lane++;
      (lanes[lane] = lanes[lane] || []).push([x0, x1]);
      placed.push({ item: p, px: px, lane: lane, label: label, anchorEnd: anchorEnd });
    });
    var H = top + Math.max(1, lanes.length) * laneH + 44;
    var axisY = H - 34;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'group', 'aria-label': 'رسمة أسعار الرف: ' + caption, direction: 'ltr' });
    niceTicks(min, max, Math.max(3, Math.floor(W / 90))).forEach(function (t) {
      var tx = x(t);
      if (tx < padL - 1 || tx > W - padR + 1) return;
      svg.appendChild(el('line', { x1: tx, x2: tx, y1: top - 6, y2: axisY, className: 'grid-line' }));
      svg.appendChild(el('text', { x: tx, y: axisY + 18, 'text-anchor': 'middle', className: 'axis-text', text: fmt.num(t) }));
    });
    svg.appendChild(el('line', { x1: padL, x2: W - padR, y1: axisY, y2: axisY, className: 'axis-line' }));
    svg.appendChild(el('text', { x: W - padR, y: H - 2, 'text-anchor': 'end', className: 'axis-text', text: 'SAR' }));
    placed.forEach(function (pl) {
      var it = pl.item, cy = top + pl.lane * laneH + 8;
      var g2 = el('g', { className: 'pt ' + tierClass(it.tierRank) + (state.selectedSku === it.sku ? ' selected' : ''), tabindex: '0', role: 'button',
        'data-sku': it.sku, 'aria-label': it.sku + '، ' + it.brand + '، ' + it.tierLabel + '، ' + priceText(it, sc) + ' ريال' });
      if (pl.lane > 0) g2.appendChild(el('line', { x1: pl.px, x2: pl.px, y1: cy, y2: axisY, className: 'stem' }));
      g2.appendChild(el('circle', { cx: pl.px, cy: cy, r: 13, className: 'hit' }));
      var ring = shapeNode(it.tierRank, pl.px, cy, 8);
      ring.setAttribute('class', 'ring');
      g2.appendChild(ring);
      g2.appendChild(shapeNode(it.tierRank, pl.px, cy, 6));
      g2.appendChild(el('text', { x: pl.anchorEnd ? pl.px - 12 : pl.px + 12, y: cy + 4, 'text-anchor': pl.anchorEnd ? 'end' : 'start', className: 'pt-label', text: pl.label }));
      g2.appendChild(el('title', { text: it.sku + ' · ' + it.brand + ' · ' + it.tierLabel + ' · ' + priceText(it, sc) }));
      var choose = function () { selectPoint(it.sku, pts, sc, th); };
      g2.addEventListener('click', choose);
      g2.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
      svg.appendChild(g2);
    });
    chart.appendChild(svg);
    chart.appendChild(el('p', { className: 'note', text: 'النقط اللي أسعارها قريبة بتطلع في سطر تاني عشان ماتغطيش على بعض؛ الخط الرفيع بيوصلها بمكانها على المقياس.' }));
    if (state.selectedSku && pts.some(function (p) { return p.sku === state.selectedSku; })) selectPoint(state.selectedSku, pts, sc, th);

    // ---- table alternative
    var near = closeness(th);
    tbl.appendChild(U.table({
      caption: 'جدول الرسمة: ' + caption,
      columns: [{ label: 'السعر (SAR)' }, { label: 'SKU' }, { label: 'Brand' }, { label: 'Tier' }, { label: 'Step عن اللي قبله' }, { label: 'قريب؟' }],
      rows: pts.map(function (p, i) {
        var step = i ? C.gapPct(price(p, sc), price(pts[i - 1], sc)) : null;
        var close = step != null && step < near - 1e-12;
        return [U.num(priceText(p, sc)), U.en(p.sku), p.brand, U.en(p.tierLabel), step == null ? '–' : U.num(fmt.pct(step)),
          step == null ? '–' : close ? U.badge(C.compare(step, 0) === 0 ? 'equal' : 'small', C.compare(step, 0) === 0 ? 'نفس السعر' : 'أقل من ' + fmt.pctPlain(near)) : 'لأ'];
      })
    }));
  }

  function selectPoint(sku, pts, sc, th) {
    state.selectedSku = sku;
    var it = pts.filter(function (p) { return p.sku === sku; })[0];
    Array.prototype.forEach.call(document.querySelectorAll('#chart .pt'), function (n) { n.classList.toggle('selected', n.getAttribute('data-sku') === sku); });
    var box = U.clear($('detail'));
    if (!it) return;
    var near = closeness(th);
    box.appendChild(el('p', {}, [el('strong', { text: it.sku }), ' · ' + it.brand + ' · ', U.en(it.tierLabel), ' · ', U.num(priceText(it, sc)), ' ريال · العائلة (family): ', U.en(it.family)]));
    var close = pts.filter(function (p) {
      if (p === it) return false;
      var hi = Math.max(price(p, sc), price(it, sc)), lo = Math.min(price(p, sc), price(it, sc));
      return C.gapPct(hi, lo) < near - 1e-12;
    });
    if (!close.length) box.appendChild(el('p', { className: 'note', text: 'مفيش نقط تانية في حدود ' + fmt.pctPlain(near) + ' من السعر ده.' }));
    else {
      box.appendChild(el('p', { className: 'note', text: 'نقط في حدود ' + fmt.pctPlain(near) + ' من السعر ده (ممكن تبان متداخلة):' }));
      var ul = el('ul');
      close.forEach(function (p) {
        var d = C.gapPct(price(p, sc), price(it, sc));
        ul.appendChild(el('li', {}, [p.sku + ' · ' + p.brand + ' · ', U.en(p.tierLabel), ' · ', U.num(priceText(p, sc)), ' (', U.num(fmt.pct(d)), ')']));
      });
      box.appendChild(ul);
    }
  }

  function setView(v) {
    state.view = v;
    $('view-chart').setAttribute('aria-pressed', String(v === 'chart'));
    $('view-table').setAttribute('aria-pressed', String(v === 'table'));
    $('viz-chart').hidden = v !== 'chart';
    $('viz-table').hidden = v !== 'table';
    if (v === 'chart') renderViz(readThresholds());
  }

  // ---------------------------------------------------------------- wiring
  function resetAll() {
    $('csv').value = SAMPLE;
    $('tiers').value = DEFAULT_TIERS;
    Object.keys(DEFAULT_TH).forEach(function (id) { $(id).value = DEFAULT_TH[id]; });
    document.querySelector('input[name="scenario"][value="regular"]').checked = true;
    $('file').value = '';
    state.refSizes = {}; state.groupKey = null; state.selectedSku = null;
    run();
  }

  $('analyze').addEventListener('click', run);
  $('reset').addEventListener('click', resetAll);
  $('tiers').addEventListener('change', run);
  $('group').addEventListener('change', function () { state.groupKey = this.value; state.selectedSku = null; renderRefSizes(); renderAll(); });
  $('refsize').addEventListener('change', function () { var g = currentGroup(); if (g) state.refSizes[g.key] = Number(this.value); state.selectedSku = null; renderAll(); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="scenario"]'), function (r) { r.addEventListener('change', renderAll); });
  Object.keys(DEFAULT_TH).forEach(function (id) { $(id).addEventListener('input', renderAll); });
  $('view-chart').addEventListener('click', function () { setView('chart'); });
  $('view-table').addEventListener('click', function () { setView('table'); });
  $('file').addEventListener('change', async function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var msgs = U.clear($('data-msgs'));
    try {
      var res = await IO.readTableFile(f);
      $('csv').value = IO.toCSV(res.rows) + '\n';
      state.refSizes = {}; state.groupKey = null; state.selectedSku = null;
      run();
      var m2 = $('data-msgs');
      m2.insertBefore(el('p', { className: 'note', text: 'اتفتح الملف «' + f.name.slice(0, 80) + '» محليًا (' + (res.kind === 'xlsx' ? 'XLSX، أول sheet' + (res.sheetName ? ': ' + res.sheetName : '') : 'CSV') + ').' }), m2.firstChild);
      U.messageList(m2, 'ملاحظات على الملف', res.notes, 'warning');
    } catch (e) {
      U.messageList(msgs, 'مش قادرين نفتح الملف', [{ code: e.code || 'unknown', detail: e.detail }], 'error');
    }
  });
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (state.view === 'chart') renderViz(readThresholds()); }, 150);
  });

  resetAll();
  setView(window.matchMedia && window.matchMedia('(max-width: 640px)').matches ? 'table' : 'chart');
}());
