/* Gap Filler: middle prices whose BOTH gaps fit an editable band. */
(function () {
  'use strict';
  var C = PT.calc, U = PT.ui, el = U.el, fmt = U.fmt;
  var DEFAULTS = { lower: '18.95', upper: '32.95', bmin: '20', bmax: '40' };
  var $ = function (id) { return document.getElementById(id); };

  function read(id, label, problems) {
    var input = $(id), v = U.readNumber(input);
    if (v === null || !(v >= 0)) { problems.push(label + ': اكتب رقم (من غير عملة أو فواصل).'); input.setAttribute('aria-invalid', 'true'); return NaN; }
    input.removeAttribute('aria-invalid');
    return v;
  }

  function render() {
    var msgs = U.clear($('msgs')), out = U.clear($('out')), problems = [];
    var lower = read('lower', 'السعر اللي تحت', problems), upper = read('upper', 'السعر اللي فوق', problems);
    var bmin = read('bmin', 'أقل gap', problems), bmax = read('bmax', 'أكبر gap', problems);
    if (!problems.length) {
      if (!(lower > 0)) problems.push('السعر اللي تحت لازم يبقى أكبر من صفر.');
      if (!(upper > lower)) problems.push('السعر اللي فوق لازم يبقى أكبر من اللي تحت.');
      if (!(bmax > 0)) problems.push('أكبر gap لازم يبقى أكبر من صفر.');
      if (bmax < bmin) problems.push('أكبر gap لازم يبقى أكبر من أو يساوي أقل gap.');
      if (bmax > 1000) problems.push('أكبر gap كبير أوي (أكتر من 1000%).');
    }
    if (problems.length) { U.messageList(msgs, 'راجع المدخلات', problems, 'error'); return; }
    var r = C.gapFill(lower, upper, bmin / 100, bmax / 100);
    var band = fmt.pctPlain(bmin / 100) + ' – ' + fmt.pctPlain(bmax / 100);
    out.appendChild(el('p', {}, ['الفجوة الكلية بين ', U.num(fmt.price(lower)), ' و ', U.num(fmt.price(upper)), ': ', U.num(fmt.pct(r.overallGap)), '. الـ band: ', U.num(band), ' للـ gap من كل ناحية.']));
    if (r.status === 'no-feasible') {
      var why = r.reason === 'too-close'
        ? 'السعرين قريبين من بعض: عشان تحط سعر في النص وكل gap يبقى ' + fmt.pctPlain(bmin / 100) + ' على الأقل، لازم السعر اللي فوق يبقى على الأقل ' + fmt.price(lower * r.needRatioMin) + '.'
        : 'السعرين بعاد عن بعض: حتى لو كل gap ' + fmt.pctPlain(bmax / 100) + '، سعر واحد في النص مش هيكفي. السعر اللي فوق لازم يبقى ' + fmt.price(lower * r.needRatioMax) + ' أو أقل، أو تفكر في أكتر من سعر.';
      out.appendChild(el('div', { className: 'msgs error', role: 'status' }, [el('p', { className: 'msgs-title' }, [U.badge('inverted', 'مفيش أي سعر ينفع'), ' الـ band ده مفيهوش ولا سعر ممكن، حتى قبل التقريب.']), el('p', { text: why })]));
      return;
    }
    var rg = r.range;
    out.appendChild(el('h3', { text: 'كل الأسعار الممكنة (قبل التقريب)' }));
    out.appendChild(U.table({
      columns: [{ label: 'الطرف' }, { label: 'السعر' }, { label: 'Gap من تحت' }, { label: 'Gap لفوق' }],
      rows: [['أقل سعر ممكن', U.num(fmt.unit(rg.lo)), U.num(fmt.pct(rg.loGaps[0])), U.num(fmt.pct(rg.loGaps[1]))],
        ['أعلى سعر ممكن', U.num(fmt.unit(rg.hi)), U.num(fmt.pct(rg.hiGaps[0])), U.num(fmt.pct(rg.hiGaps[1]))]]
    }));
    if (r.status === 'no-ending') {
      out.appendChild(el('div', { className: 'msgs warning', role: 'status' }, [el('p', { className: 'msgs-title' }, [U.badge('small', 'فيه أسعار، بس مفيش .95'), ' الـ band فيه أسعار ممكنة، بس ولا واحد فيهم بينتهي بـ .95 ويفضل جوه الـ band بعد التقريب.']),
        el('p', { text: 'جرّب توسّع الـ band شوية، أو استخدم نهاية سعر تانية تناسب سياسة التسعير عندك وراجع الـ gap من الناحيتين.' })]));
      return;
    }
    out.appendChild(el('h3', { text: 'أسعار مرشحة بتنتهي بـ .95 (اتراجعت بعد التقريب)' }));
    out.appendChild(U.table({
      columns: [{ label: 'السعر المرشح' }, { label: 'Gap من ' + fmt.price(lower) }, { label: 'Gap لـ ' + fmt.price(upper) }, { label: 'الاتنين جوه الـ band؟' }],
      rows: r.candidates.map(function (c) { return [U.num(fmt.price(c.price)), U.num(fmt.pct(c.gapLower)), U.num(fmt.pct(c.gapUpper)), U.badge('ok', 'أيوه')]; })
    }));
    if (r.more) out.appendChild(el('p', { className: 'note', text: 'فيه أسعار تانية كمان؛ عرضنا أول ' + r.candidates.length + '.' }));
    out.appendChild(el('p', { className: 'note', text: 'مرشحين بس. اختار على حسب الفايدة اللي هتتكتب على الرف، والتكلفة، وأسعار المنافسين.' }));
  }

  function reset() { Object.keys(DEFAULTS).forEach(function (id) { $(id).value = DEFAULTS[id]; }); render(); }
  Object.keys(DEFAULTS).forEach(function (id) { $(id).addEventListener('input', render); });
  $('reset').addEventListener('click', reset);
  reset();
}());
