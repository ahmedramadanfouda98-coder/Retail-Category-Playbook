/* Value-per-Active Comparator: cost per 100 mg of the SAME named active. */
(function () {
  'use strict';
  var C = PT.calc, U = PT.ui, el = U.el, fmt = U.fmt;
  var SAMPLE = [
    { label: 'منتج A', active: 'EPA+DHA', price: '110', unitsPerPack: '60', amount: '300', amountUnit: 'mg', basis: 'unit', unitsPerServing: '' },
    { label: 'منتج B', active: 'EPA+DHA', price: '175', unitsPerPack: '60', amount: '900', amountUnit: 'mg', basis: 'serving', unitsPerServing: '2' },
    { label: 'منتج C', active: 'EPA+DHA', price: '145', unitsPerPack: '90', amount: '0.5', amountUnit: 'g', basis: 'unit', unitsPerServing: '' }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var rows = [], nextId = 1;

  function textField(r, key, label, opts) {
    opts = opts || {};
    var id = 'v' + r.id + '-' + key;
    var input = el('input', { id: id, type: 'text', autocomplete: 'off', value: r[key], inputmode: opts.numeric ? 'decimal' : null,
      className: opts.numeric ? 'ltr' : null, maxlength: '120', disabled: opts.disabled });
    input.addEventListener('input', function () { r[key] = input.value; recompute(); });
    return el('div', {}, [el('label', { for: id }, [label, opts.hint ? el('small', { text: opts.hint }) : null]), input]);
  }
  function selectField(r, key, label, options, onChange) {
    var id = 'v' + r.id + '-' + key;
    var s = el('select', { id: id });
    options.forEach(function (o) { s.appendChild(el('option', { value: o[0], text: o[1], selected: r[key] === o[0] })); });
    s.addEventListener('change', function () { r[key] = s.value; if (onChange) onChange(); recompute(); });
    return el('div', {}, [el('label', { for: id, text: label }), s]);
  }

  function build() {
    var box = U.clear($('rows'));
    rows.forEach(function (r, i) {
      var card = el('fieldset', { className: 'row-card' });
      card.appendChild(el('legend', { text: 'منتج ' + (i + 1) }));
      var g = el('div', { className: 'grid' });
      g.appendChild(textField(r, 'label', 'اسم للعرض', { hint: 'اسم عام، مش براند حقيقي' }));
      g.appendChild(textField(r, 'active', 'المادة الفعالة أو التركيبة', { hint: 'مثلًا EPA+DHA (الإجمالي)' }));
      g.appendChild(textField(r, 'price', 'سعر العبوة (SAR)', { numeric: true }));
      g.appendChild(textField(r, 'unitsPerPack', 'عدد الوحدات في العبوة', { numeric: true, hint: 'كبسولة / قرص' }));
      g.appendChild(textField(r, 'amount', 'الكمية المكتوبة على الـ Label', { numeric: true }));
      g.appendChild(selectField(r, 'amountUnit', 'وحدة الكمية', [['mg', 'mg'], ['g', 'g'], ['mcg', 'mcg (µg)']]));
      g.appendChild(selectField(r, 'basis', 'الكمية مكتوبة لكل', [['unit', 'وحدة واحدة'], ['serving', 'جرعة (Serving)']], function () {
        $('v' + r.id + '-unitsPerServing').disabled = r.basis !== 'serving';
      }));
      g.appendChild(textField(r, 'unitsPerServing', 'وحدات في الجرعة', { numeric: true, disabled: r.basis !== 'serving', hint: 'بس لو الكمية مكتوبة لكل جرعة' }));
      card.appendChild(g);
      if (rows.length > 1) {
        var rm = el('button', { type: 'button', className: 'secondary small', text: 'شيل المنتج ده', 'aria-label': 'شيل منتج ' + (i + 1) });
        rm.addEventListener('click', function () { rows.splice(i, 1); build(); recompute(); });
        card.appendChild(el('div', { className: 'buttons' }, rm));
      }
      box.appendChild(card);
    });
  }

  function recompute() {
    var msgs = U.clear($('msgs')), out = U.clear($('out'));
    var res = C.valuePerActive(rows.map(function (r) {
      return { label: r.label, active: r.active, price: r.price, unitsPerPack: r.unitsPerPack, amount: r.amount, amountUnit: r.amountUnit,
        basis: r.basis, unitsPerServing: r.unitsPerServing };
    }));
    var badRows = {};
    res.errors.forEach(function (e) { badRows[e.row + ':' + e.field] = true; });
    rows.forEach(function (r, i) {
      ['active', 'price', 'unitsPerPack', 'amount', 'unitsPerServing'].forEach(function (f) {
        var n = $('v' + r.id + '-' + f);
        if (n) { if (badRows[(i + 1) + ':' + f]) n.setAttribute('aria-invalid', 'true'); else n.removeAttribute('aria-invalid'); }
      });
    });
    U.messageList(msgs, 'منتجات فيها أخطاء واتشالت من الحساب', res.errors.map(function (e) { return { code: e.code, row: e.row, field: e.field, value: e.value }; }), 'error');
    U.messageList(msgs, 'تنبيهات', res.warnings, 'warning');
    if (!res.groups.length) { out.appendChild(el('p', { className: 'note', text: 'مفيش منتجات سليمة لسه.' })); return; }
    if (res.groups.length > 1) out.appendChild(el('p', { className: 'msgs info', text: 'فيه ' + res.groups.length + ' مواد فعالة مختلفة. كل مادة في جدول لوحدها، ومفيش مقارنة أو ترتيب بين المواد المختلفة.' }));
    res.groups.forEach(function (g) {
      out.appendChild(el('h3', {}, ['المادة: ', U.en(g.label), ' (', U.num(String(g.items.length)), ' منتج)']));
      if (g.items.length < 2) out.appendChild(el('p', { className: 'note', text: 'منتج واحد بس بالمادة دي، فمفيش مقارنة.' }));
      out.appendChild(U.table({
        caption: 'من الأقل للأعلى في التكلفة لكل 100 mg من ' + g.label,
        columns: [{ label: 'المنتج' }, { label: 'التوحيد' }, { label: 'إجمالي المادة في العبوة' }, { label: 'SAR لكل 100 mg' }, { label: 'مقارنة بالأقل تكلفة' }],
        rows: g.items.map(function (it, idx) {
          var steps = it.basis === 'serving'
            ? fmt.num(it.mgPerLabel) + ' mg لكل جرعة ÷ ' + fmt.num(it.unitsPerServing) + ' = ' + fmt.num(it.mgPerUnit) + ' mg لكل وحدة'
            : fmt.num(it.mgPerUnit) + ' mg لكل وحدة';
          var vs = idx === 0 ? 'الأقل تكلفة هنا' : it.sameCostAsPrevious && C.compare(it.vsLowest, 0) === 0 ? 'نفس التكلفة' : fmt.pct(it.vsLowest);
          return [it.label || ('منتج ' + it.row), steps, U.num(fmt.num(it.totalMg) + ' mg'), U.num(fmt.unit(it.costPer100mg)), idx === 0 ? vs : U.num(vs)];
        })
      }));
    });
    out.appendChild(el('p', { className: 'note', text: 'الترتيب ده تكلفة بس. مش ترتيب جودة أو فعالية، ومش نصيحة جرعة.' }));
  }

  function reset() {
    rows = SAMPLE.map(function (s) { var r = { id: nextId++ }; Object.keys(s).forEach(function (k) { r[k] = s[k]; }); return r; });
    build(); recompute();
  }
  $('add').addEventListener('click', function () {
    rows.push({ id: nextId++, label: '', active: rows.length ? rows[rows.length - 1].active : '', price: '', unitsPerPack: '', amount: '', amountUnit: 'mg', basis: 'unit', unitsPerServing: '' });
    build(); recompute();
    $('v' + rows[rows.length - 1].id + '-label').focus();
  });
  $('reset').addEventListener('click', reset);
  reset();
}());
