/*
 * Pricing toolkit: small DOM helpers shared by the tool pages.
 * Every piece of user or file data is inserted with textContent / text nodes,
 * never as HTML. Rounding happens here, for display only.
 */
(function (root) {
  'use strict';
  var PT = root.PT = root.PT || {};

  function el(tag, props, children) {
    var node = /^(svg|g|circle|rect|line|text|path|polygon|title)$/.test(tag)
      ? document.createElementNS('http://www.w3.org/2000/svg', tag)
      : document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'text') node.textContent = String(v);
      else if (k === 'className') node.setAttribute('class', v);
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : String(v));
    });
    append(node, children);
    return node;
  }

  function append(node, children) {
    if (children == null) return node;
    (Array.isArray(children) ? children : [children]).forEach(function (c) {
      if (c == null || c === false) return;
      node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return node;
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }

  // ------------------------------------------------------------- formatting
  function fixed(n, d) {
    if (!isFinite(n)) return '–';
    var s = n.toFixed(d);
    return s === '-0.' + '0'.repeat(d) ? (0).toFixed(d) : s;
  }
  var fmt = {
    price: function (n) { return fixed(n, 2); },
    unit: function (n) { return fixed(n, 3); },
    pct: function (f) {
      if (!isFinite(f)) return '–';
      var v = f * 100, s = fixed(Math.abs(v), 1);
      if (s === '0.0') return '0.0%';
      return (v > 0 ? '+' : '−') + s + '%';
    },
    pctPlain: function (f) { return isFinite(f) ? fixed(f * 100, 1) + '%' : '–'; },
    num: function (n) {
      if (!isFinite(n)) return '–';
      return String(Math.round(n * 10000) / 10000);
    }
  };

  /** A number shown left-to-right inside Arabic text. */
  function num(text) { return el('span', { className: 'num', dir: 'ltr', text: text }); }
  /** English technical term inside Arabic text. */
  function en(text) { return el('span', { className: 'en', dir: 'ltr', lang: 'en', text: text }); }

  // --------------------------------------------------------- flag badges
  var FLAGS = {
    ok: { icon: '✓', label: 'تمام', cls: 'ok' },
    small: { icon: '⚠', label: 'قريب أوي', cls: 'warn' },
    large: { icon: '⚠', label: 'فجوة كبيرة', cls: 'warn' },
    equal: { icon: '=', label: 'نفس السعر', cls: 'info' },
    inverted: { icon: '✗', label: 'مقلوب', cls: 'bad' },
    'missing-tier': { icon: '…', label: 'درجة ناقصة: ما اتقاسش', cls: 'info' },
    overlap: { icon: '⇄', label: 'تداخل درجات', cls: 'warn' },
    none: { icon: '·', label: 'جوه الحدود', cls: 'neutral' }
  };
  function badge(flag, labelOverride) {
    var f = FLAGS[flag || 'none'] || FLAGS.none;
    return el('span', { className: 'badge ' + f.cls }, [el('span', { 'aria-hidden': 'true', text: f.icon + ' ' }), labelOverride || f.label]);
  }

  // ------------------------------------------------------------- tables
  /**
   * Responsive table. On narrow screens each row becomes a card (CSS), and
   * every cell shows its column name from data-label, so nothing scrolls sideways.
   * columns: [{ label, className? }], rows: [[cell, ...] | { cells, className }]
   */
  function table(opts) {
    var t = el('table', { className: (opts.stack === false ? 'plain' : 'stack') + (opts.className ? ' ' + opts.className : '') });
    if (opts.caption) t.appendChild(el('caption', { text: opts.caption }));
    var thead = el('thead'), hr = el('tr');
    opts.columns.forEach(function (c) { hr.appendChild(el('th', { scope: 'col', text: c.label, className: c.className })); });
    thead.appendChild(hr);
    t.appendChild(thead);
    var tb = el('tbody');
    opts.rows.forEach(function (r) {
      var cells = Array.isArray(r) ? r : r.cells;
      var tr = el('tr', { className: Array.isArray(r) ? null : r.className });
      cells.forEach(function (c, i) {
        var col = opts.columns[i] || {};
        var td = el(i === 0 && opts.rowHeader ? 'th' : 'td', { 'data-label': col.label, className: col.className, scope: i === 0 && opts.rowHeader ? 'row' : null });
        append(td, el('div', { className: 'cell' }, c));
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    return t;
  }

  // -------------------------------------------------------------- messages
  var FIELD_NAMES = {
    sku: 'SKU', subcategory: 'subcategory', brand: 'brand', product_family_id: 'product_family_id', tier: 'tier',
    pack_size: 'pack_size', unit: 'unit', regular_price: 'regular_price', promo_price: 'promo_price',
    size: 'الحجم', regular: 'السعر العادي', promo: 'سعر العرض', price: 'سعر العبوة', unitsPerPack: 'عدد الوحدات في العبوة',
    amount: 'كمية المادة الفعالة', amountUnit: 'وحدة المادة', unitsPerServing: 'وحدات في الجرعة', active: 'اسم المادة الفعالة', basis: 'الكمية مكتوبة لكل'
  };
  function fieldName(f) { return FIELD_NAMES[f] || f; }

  function rowPrefix(m) { return m.row ? 'صف ' + m.row + ': ' : ''; }

  /** Turn a validation / IO message object into plain Arabic text. */
  function message(m) {
    var v = m.value != null && m.value !== '' ? ' («' + String(m.value).slice(0, 60) + '»)' : '';
    switch (m.code) {
      case 'empty': return 'مفيش بيانات. حط صف عناوين وصف واحد على الأقل.';
      case 'missing-columns': return 'ناقص أعمدة: ' + m.columns.join(', ') + '. نزّل الـ template وقارن العناوين.';
      case 'required': return rowPrefix(m) + 'الخانة ' + fieldName(m.field) + ' فاضية.';
      case 'too-long': return rowPrefix(m) + 'الخانة ' + fieldName(m.field) + ' أطول من 120 حرف.';
      case 'bad-number': return rowPrefix(m) + fieldName(m.field) + ' لازم يبقى رقم أكبر من صفر، من غير فواصل آلاف أو عملة' + v + '.';
      case 'bad-unit': return rowPrefix(m) + 'وحدة مش معروفة' + v + '. استخدم ml أو l أو g أو kg أو count (وللمادة الفعالة: mg أو g أو mcg).';
      case 'unknown-tier': return rowPrefix(m) + 'الـ tier' + v + ' مش موجود في ترتيب الدرجات. ضيفه في خانة «ترتيب الدرجات».';
      case 'duplicate-sku': return rowPrefix(m) + 'الـ SKU' + v + ' متكرر (أول مرة في صف ' + m.firstRow + ').';
      case 'promo-not-lower': return rowPrefix(m) + 'سعر العرض مش أقل من العادي' + v + '، فاتجاهل واستخدمنا السعر العادي.';
      case 'promo-above-regular': return rowPrefix(m) + 'سعر العرض أعلى من العادي. راجعه.';
      case 'duplicate-size': return rowPrefix(m) + 'نفس الحجم متكرر (زي صف ' + m.firstRow + '). كل حجم مرة واحدة.';
      case 'need-two': return 'محتاج حجمين على الأقل لنفس المنتج.';
      case 'bad-basis': return rowPrefix(m) + 'اختار «لكل وحدة» أو «لكل جرعة».';
      case 'partial-serving': return rowPrefix(m) + 'عدد الوحدات مش بيتقسم على وحدات الجرعة بالظبط؛ الحساب ماشي على إجمالي المادة في العبوة.';
      case 'file-type': return 'الملف لازم يبقى .csv أو .xlsx بس (مفيش .xlsm أو .xls).';
      case 'file-too-big': return 'الملف أكبر من 5 MB.';
      case 'too-many-rows': return 'الملف فيه أكتر من ' + m.detail + ' صف.';
      case 'too-many-cols': return 'الملف فيه أكتر من ' + m.detail + ' عمود.';
      case 'cell-too-long': return 'فيه خانة أطول من ' + m.detail + ' حرف.';
      case 'csv-unclosed-quote': return 'الـ CSV فيه علامة " مفتوحة ومقفلتش.';
      case 'xlsx-not-zip': case 'xlsx-bad-zip': case 'xlsx-not-workbook': return 'الملف مش XLSX سليم. احفظه تاني من Excel كـ .xlsx أو .csv.';
      case 'xlsx-zip64': case 'xlsx-too-big': return 'ملف الـ XLSX كبير أوي بعد فك الضغط.';
      case 'xlsx-encrypted': return 'الملف محمي بباسورد. احفظ نسخة من غير حماية.';
      case 'xlsx-compression': return 'نوع ضغط مش مدعوم في الـ XLSX. احفظه كـ .csv.';
      case 'xlsx-no-sheet': return 'مش لاقيين أول sheet في الملف.';
      case 'xlsx-no-decompress': return 'المتصفح ده مش بيقدر يفتح XLSX محليًا. احفظ الملف كـ .csv.';
      case 'xlsx-formulas': return 'فيه ' + m.count + ' خانة فيها formula. ما شغّلناش أي formula؛ أخدنا القيمة اللي Excel حفظها بس. راجع الأرقام.';
      case 'xlsx-error-cells': return 'فيه ' + m.count + ' خانة فيها خطأ من Excel (زي #N/A)، واتعاملت كخانة فاضية.';
      case 'xlsx-macros-ignored': return 'الملف فيه macros. ما اتقرتش ولا اتشغّلت.';
      default: return 'خطأ في البيانات' + (m.row ? ' (صف ' + m.row + ')' : '') + '.';
    }
  }

  function messageList(container, title, items, kind) {
    if (!items.length) return;
    var max = 30;
    var box = el('div', { className: 'msgs ' + kind, role: kind === 'error' ? 'alert' : null });
    box.appendChild(el('p', { className: 'msgs-title', text: title + ' (' + items.length + ')' }));
    var ul = el('ul');
    items.slice(0, max).forEach(function (m) { ul.appendChild(el('li', { text: typeof m === 'string' ? m : message(m) })); });
    if (items.length > max) ul.appendChild(el('li', { text: 'و ' + (items.length - max) + ' كمان…' }));
    box.appendChild(ul);
    container.appendChild(box);
  }

  /** Read a number input; '' -> null. Returns NaN for junk. */
  function readNumber(input) {
    var v = input.value;
    if (String(v).trim() === '') return null;
    return PT.calc.parseNumber(v);
  }

  PT.ui = { el: el, append: append, clear: clear, fmt: fmt, num: num, en: en, badge: badge, FLAGS: FLAGS,
    table: table, message: message, messageList: messageList, readNumber: readNumber, fieldName: fieldName };
}(typeof self !== 'undefined' ? self : this));
