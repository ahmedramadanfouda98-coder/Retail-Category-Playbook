/* Promo Ladder Checker: sizes of ONE product, before and during a promo. */
(function () {
  'use strict';
  var C = PT.calc, U = PT.ui, el = U.el, fmt = U.fmt;
  var SAMPLE = { name: 'حفاضات مقاس 4 (افتراضي)', unit: 'count', rows: [
    { size: '40', regular: '59.95', promo: '44.95' },
    { size: '80', regular: '109.95', promo: '' }
  ] };
  var $ = function (id) { return document.getElementById(id); };
  var rowsState = [], nextId = 1;
  var pair = { small: null, large: null };

  function unitInfo() { return C.DIMENSIONS[C.normalizeUnit($('unit').value).dim]; }
  function sizeText(s) { return fmt.num(s) + ' ' + unitInfo().label; }
  function perText() { var d = unitInfo(); return d.displayPer === 1 ? 'لكل قطعة' : 'لكل \u2066' + d.displayPer + ' ' + d.label + '\u2069'; }
  function unitDisp(u) { return fmt.unit(u * unitInfo().displayPer); }

  function buildRows() {
    var box = U.clear($('rows'));
    rowsState.forEach(function (r, i) {
      var card = el('fieldset', { className: 'row-card' });
      card.appendChild(el('legend', { text: 'حجم ' + (i + 1) }));
      var grid = el('div', { className: 'grid' });
      [['size', 'الحجم'], ['regular', 'السعر العادي (SAR)'], ['promo', 'سعر العرض (SAR)']].forEach(function (f) {
        var id = 'r' + r.id + '-' + f[0];
        var lab = el('label', { for: id }, [f[1], f[0] === 'promo' ? el('small', { text: 'سيبه فاضي لو السعر مش متغير' }) : null]);
        var input = el('input', { id: id, type: 'text', inputmode: 'decimal', className: 'ltr', autocomplete: 'off', value: r[f[0]] });
        input.addEventListener('input', function () { r[f[0]] = input.value; recompute(); });
        grid.appendChild(el('div', {}, [lab, input]));
      });
      card.appendChild(grid);
      if (rowsState.length > 2) {
        var rm = el('button', { type: 'button', className: 'secondary small', text: 'شيل الحجم ده', 'aria-label': 'شيل حجم ' + (i + 1) });
        rm.addEventListener('click', function () { rowsState.splice(i, 1); buildRows(); recompute(); });
        card.appendChild(el('div', { className: 'buttons' }, rm));
      }
      box.appendChild(card);
    });
  }

  function statusBadge(st) { return U.badge(st === 'ok' ? 'ok' : st, st === 'equal' ? 'سعر وحدة متساوي' : null); }

  function recompute() {
    var msgs = U.clear($('msgs')), curve = U.clear($('curve')), bp = U.clear($('bp'));
    rowsState.forEach(function (r) {
      ['size', 'regular', 'promo'].forEach(function (f) {
        var n = $('r' + r.id + '-' + f);
        if (!n) return;
        var bad = !(f === 'promo' && C.isBlank(r[f])) && !(C.parseNumber(r[f]) > 0);
        if (bad) n.setAttribute('aria-invalid', 'true'); else n.removeAttribute('aria-invalid');
      });
    });
    var res = C.promoLadder(rowsState.map(function (r, i) { return { label: 'حجم ' + (i + 1), size: r.size, regular: r.regular, promo: r.promo }; }));
    U.messageList(msgs, 'راجع المدخلات', res.errors, 'error');
    U.messageList(msgs, 'تنبيهات', res.warnings, 'warning');
    if (res.errors.length) {
      curve.appendChild(el('p', { className: 'note', text: 'صلّح المدخلات الأول.' }));
      U.clear($('small')); U.clear($('large'));
      return;
    }
    // Unit price table
    curve.appendChild(U.table({
      caption: ($('pname').value || 'المنتج') + ' — سعر الوحدة ' + perText() + ' (SAR)',
      columns: [{ label: 'الحجم' }, { label: 'العادي' }, { label: 'سعر الوحدة العادي' }, { label: 'أثناء العرض' }, { label: 'سعر الوحدة في العرض' }],
      rows: res.regular.points.map(function (p) {
        var row = p.row, promoP = row.promo != null ? row.promo : row.regular;
        return [U.num(sizeText(row.size)), U.num(fmt.price(row.regular)), U.num(unitDisp(row.regular / row.size)),
          [U.num(fmt.price(promoP)), row.promo != null ? ' (عرض)' : ' (من غير تغيير)'], U.num(unitDisp(promoP / row.size))];
      })
    }));
    ['regular', 'promo'].forEach(function (sc) {
      var cv = res[sc];
      var bad = cv.pairs.filter(function (p) { return p.status === 'inverted'; }).length;
      var eq = cv.pairs.filter(function (p) { return p.status === 'equal'; }).length;
      curve.appendChild(el('h3', { text: sc === 'promo' ? 'أثناء العرض' : 'الأسعار العادية' }));
      curve.appendChild(el('p', {}, [bad ? U.badge('inverted', bad + ' زوج مقلوب') : eq ? U.badge('equal', eq + ' زوج متساوي') : U.badge('ok', 'الـ curve كله سليم'),
        ' — اتفحص ' + cv.pairs.length + ' زوج متجاورين؛ لو كلهم سليمين يبقى أي حجم أكبر أرخص في الوحدة من أي حجم أصغر.']));
      curve.appendChild(U.table({
        columns: [{ label: 'من → لـ' }, { label: 'سعر الوحدة' }, { label: 'تغيير سعر الوحدة' }, { label: 'الحالة' }],
        rows: cv.pairs.map(function (p) {
          var note = p.status === 'inverted' ? ' الكبيرة أغلى في الوحدة بـ ' + fmt.pct(p.change) + '.' : p.status === 'equal' ? ' نفس سعر الوحدة بالظبط.' : '';
          return { className: p.status === 'inverted' ? 'row-bad' : null, cells: [U.num(sizeText(p.small.size) + ' → ' + sizeText(p.large.size)),
            U.num(unitDisp(p.unitSmall) + ' → ' + unitDisp(p.unitLarge)), U.num(fmt.pct(p.change)), [statusBadge(p.status), note]] };
        })
      }));
    });
    renderPairs(res);
  }

  function renderPairs(res) {
    var pts = res.regular.points; // sorted by size
    var sSel = U.clear($('small')), lSel = U.clear($('large'));
    var sizes = pts.map(function (p) { return p.row.size; });
    var has = function (v) { return v != null && sizes.some(function (s) { return C.compare(s, v) === 0; }); };
    if (!has(pair.small) || !has(pair.large)) {
      var inv = res.promo.pairs.filter(function (p) { return p.status !== 'ok'; })[0] || res.promo.pairs[0];
      pair.small = inv.small.size; pair.large = inv.large.size;
    }
    sizes.forEach(function (s) {
      sSel.appendChild(el('option', { value: String(s), text: sizeText(s), selected: C.compare(s, pair.small) === 0 }));
      lSel.appendChild(el('option', { value: String(s), text: sizeText(s), selected: C.compare(s, pair.large) === 0 }));
    });
    renderBreakpoints(res);
  }

  function rowBySize(size) { return rowsState.filter(function (r) { return C.compare(C.parseNumber(r.size), size) === 0; })[0]; }

  function renderBreakpoints(res) {
    var box = U.clear($('bp'));
    var sc = document.querySelector('input[name="bpsc"]:checked').value;
    if (!(pair.large > pair.small)) { box.appendChild(el('p', { className: 'msgs error', text: 'اختار عبوة أكبر من العبوة الأصغر.' })); return; }
    var pts = res[sc].points;
    var s = pts.filter(function (p) { return C.compare(p.size, pair.small) === 0; })[0];
    var l = pts.filter(function (p) { return C.compare(p.size, pair.large) === 0; })[0];
    var b = C.breakpoints({ size: s.size, price: s.price }, { size: l.size, price: l.price });
    var field = sc === 'promo' ? 'promo' : 'regular';
    var cur = C.sizeCurve([s, l]).pairs[0];
    box.appendChild(el('p', {}, ['دلوقتي: ', U.num(sizeText(s.size)) , ' بـ ', U.num(fmt.price(s.price)), ' و ', U.num(sizeText(l.size)), ' بـ ', U.num(fmt.price(l.price)), '. الحالة: ', statusBadge(cur.status), '، تغيير سعر الوحدة: ', U.num(fmt.pct(cur.change)), '.']));
    function tryButton(size, price) {
      var btn = el('button', { type: 'button', className: 'secondary small' }, ['جرّب ', U.num(fmt.price(price)), ' على ', U.num(sizeText(size))]);
      btn.addEventListener('click', function () {
        var r = rowBySize(size);
        if (!r) return;
        r[field] = fmt.price(price);
        buildRows(); recompute();
        $('curve-h').scrollIntoView({ block: 'start' });
      });
      return btn;
    }
    box.appendChild(U.table({
      columns: [{ label: 'نقطة التحول' }, { label: 'نقطة التساوي (بالظبط)' }, { label: 'أقرب سعر بالهللة من غير قلب' }, { label: 'المعنى' }],
      rows: [
        [['أرضية العبوة الصغيرة (', U.num(sizeText(s.size)), ')'], U.num(fmt.unit(b.smallEqual)), U.num(fmt.price(b.smallFloorCents)),
          ['لو الصغيرة نزلت تحت ', U.num(fmt.unit(b.smallEqual)), ' السلّم يتقلب؛ عندها بالظبط سعر الوحدة يتساوى. لازم تفضل فوقها: ', U.num(fmt.price(b.smallFloorCents)), ' أو أكتر.']],
        [['سقف العبوة الكبيرة (', U.num(sizeText(l.size)), ')'], U.num(fmt.unit(b.largeEqual)), U.num(fmt.price(b.largeCeilingCents)),
          ['لو الكبيرة طلعت فوق ', U.num(fmt.unit(b.largeEqual)), ' السلّم يتقلب؛ عندها بالظبط سعر الوحدة يتساوى. لازم تفضل تحتها: ', U.num(fmt.price(b.largeCeilingCents)), ' أو أقل.']]
      ]
    }));
    box.appendChild(el('p', { className: 'note', text: 'نقطة التساوي = سعر الوحدة واحد في العبوتين (علم «متساوي»، مش «مقلوب»). الأسعار دي حدود للفحص، مش أسعار مقترحة.' }));
    box.appendChild(el('div', { className: 'buttons' }, [
      tryButton(s.size, b.smallFloorCents),
      tryButton(l.size, b.largeCeilingCents)
    ]));
    box.appendChild(el('p', { className: 'note', text: '«جرّب» بيحط السعر في خانة ' + (field === 'promo' ? 'سعر العرض' : 'السعر العادي') + ' ويعيد فحص كل الأحجام، لأن تصليح زوج ممكن يقلب زوج تاني.' }));
    box.appendChild(el('div', { className: 'callout' }, ['قبل ما تعتمد أي سعر: احسب الـ Margin بعد التغيير، وشوف مين بيموّل الخصم، وقرر: القلب ده مقصود ومؤقت، ولا غلطة في التخطيط؟']));
  }

  function reset() {
    $('pname').value = SAMPLE.name;
    $('unit').value = SAMPLE.unit;
    rowsState = SAMPLE.rows.map(function (r) { return { id: nextId++, size: r.size, regular: r.regular, promo: r.promo }; });
    pair = { small: null, large: null };
    document.querySelector('input[name="bpsc"][value="promo"]').checked = true;
    buildRows(); recompute();
  }

  $('add').addEventListener('click', function () {
    rowsState.push({ id: nextId++, size: '', regular: '', promo: '' });
    buildRows(); recompute();
    var last = rowsState[rowsState.length - 1];
    $('r' + last.id + '-size').focus();
  });
  $('reset').addEventListener('click', reset);
  $('pname').addEventListener('input', recompute);
  $('unit').addEventListener('change', recompute);
  $('small').addEventListener('change', function () { pair.small = Number(this.value); recompute(); });
  $('large').addEventListener('change', function () { pair.large = Number(this.value); recompute(); });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="bpsc"]'), function (r) { r.addEventListener('change', recompute); });
  reset();
}());
