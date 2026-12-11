// Browser check for the pricing toolkit at a 390 px wide phone viewport.
// Needs Playwright with Chromium installed. Run from the repository root:
//   node 08-pricing/tools/tests/e2e.js [screenshot-dir]
// It serves the repository on a random localhost port, opens every tool,
// exercises the samples, imports CSV/XLSX files, and checks that:
//   - nothing is wider than the viewport (no sideways scrolling),
//   - no console errors or CSP violations happen,
//   - every network request goes to the local server, and none at all happen
//     while a file is imported,
//   - fetch() from the page is blocked by the Content-Security-Policy,
//   - markup inside imported cells is shown as text.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../../..');
const TOOLS = '/08-pricing/tools/';
const SHOTS = process.argv[2] || null;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8', '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '.md': 'text/plain; charset=utf-8' };

function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((r) => server.listen(0, '127.0.0.1', () => r(server)));
}

const results = [];
async function check(name, fn) {
  try { await fn(); results.push(['PASS', name]); }
  catch (e) { results.push(['FAIL', name, e.message.split('\n').slice(0, 4).join(' | ')]); }
}

async function main() {
  const server = await serve();
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await context.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));
  });
  const requests = [];
  const problems = [];
  context.on('request', (r) => requests.push(r.url()));
  context.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));

  async function open(rel) {
    problems.length = 0;
    await page.goto(origin + TOOLS + rel, { waitUntil: 'load' });
  }
  async function noOverflow(label) {
    const r = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const wide = [];
      document.querySelectorAll('body *').forEach((n) => {
        const b = n.getBoundingClientRect();
        if (b.width && (b.right > w + 1 || b.left < -1) && !n.closest('[hidden]') && getComputedStyle(n).position !== 'absolute') wide.push(n.tagName + '.' + n.className + ' ' + Math.round(b.left) + '..' + Math.round(b.right));
      });
      return { scroll: document.documentElement.scrollWidth, w, wide: wide.slice(0, 5) };
    });
    assert.ok(r.scroll <= r.w, `${label}: page is ${r.scroll}px wide in a ${r.w}px viewport`);
    assert.deepEqual(r.wide, [], `${label}: elements past the edge`);
  }
  async function clean(label) {
    const csp = await page.evaluate(() => window.__csp);
    assert.deepEqual(csp, [], `${label}: CSP violations`);
    assert.deepEqual(problems, [], `${label}: console errors`);
  }
  async function shot(name) { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png'), fullPage: true }); }
  const text = (sel) => page.locator(sel).innerText();
  async function selectGroup(re) {
    const value = await page.$$eval('#group option', (os, src) => { const r = new RegExp(src); const o = os.find((x) => r.test(x.textContent)); return o && o.value; }, re.source);
    assert.ok(value, 'option ' + re);
    await page.selectOption('#group', value);
  }

  // ------------------------------------------------------------ index
  await check('index: opens, fits 390 px, links resolve', async () => {
    await open('');
    await noOverflow('index');
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.href));
    for (const h of hrefs) {
      const u = new URL(h);
      if (u.origin !== origin) { assert.equal(u.origin, 'https://github.com', 'only GitHub links may leave the toolkit: ' + h); continue; }
      const res = await page.request.get(u.origin + u.pathname);
      assert.equal(res.status(), 200, h);
    }
    await shot('index');
    await clean('index');
  });

  // ------------------------------------------------------- price ladder
  await check('price ladder: sample loads, shampoo tier gap 94.4% vs shelf step 73.9%', async () => {
    await open('price-ladder/');
    await noOverflow('ladder (table view)');
    assert.equal(await page.locator('#view-table').getAttribute('aria-pressed'), 'true', 'phones start on the table view');
    assert.match(await text('#group option:checked'), /Shampoo/);
    assert.match(await text('#refsize option:checked'), /400 ml/);
    const audit = await page.locator('#audit').textContent();
    assert.ok(audit.includes('+94.4%') && audit.includes('+70.4%') && audit.includes('+73.9%') && audit.includes('+11.8%'), audit.slice(0, 300));
    assert.ok(audit.includes('B-SH-CLASSIC') && audit.includes('+5.4%'), 'size curve inverted 700 ml');
    assert.ok(audit.includes('B-SH-ANTIDANDRUFF'), 'anti-dandruff listed as not compared');
    assert.ok(!/delist|شيل المنتج/i.test(audit), 'no delisting advice');
    const counts = await text('#counts');
    assert.match(counts, /Size curve: مقلوب/);
    await shot('ladder-regular');
    await clean('ladder');
  });

  await check('price ladder: conditioner shows the missing tier, not a bridged gap', async () => {
    await selectGroup(/Conditioner/);
    const gapTable = await page.locator('#audit table').first().textContent();
    assert.ok(gapTable.includes('ما اتقاسش') && gapTable.includes('Mainstream'), gapTable.slice(0, 400));
    assert.ok(!gapTable.includes('+219'), 'Entry→Premium 219% must not be shown as a tier gap');
    const audit = await page.locator('#audit').textContent();
    assert.ok(audit.includes('بيعدّي فوق درجة ناقصة (Mainstream). ده مش Tier gap'), 'shelf step labelled as skipping a missing tier');
  });

  await check('price ladder: promo scenario flags diaper inversion (+22.3%)', async () => {
    await selectGroup(/Diapers/);
    await page.check('input[name="scenario"][value="promo"]');
    const audit = await page.locator('#audit').textContent();
    assert.ok(audit.includes('+22.3%') && audit.includes('مقلوب'), audit.slice(0, 400));
    const tbl = await page.locator('#viz-table').textContent();
    assert.ok(tbl.includes('44.95 (عرض)'), 'visualizer follows the promo filter');
    await noOverflow('ladder promo');
    await shot('ladder-promo-diapers');
  });

  await check('price ladder: chart view plots points; selecting one shows details and close points', async () => {
    await page.click('#view-chart');
    await selectGroup(/Shampoo/);
    await page.check('input[name="scenario"][value="regular"]');
    const pts = page.locator('#chart .pt');
    assert.equal(await pts.count(), 4);
    await noOverflow('ladder chart');
    await pts.nth(1).focus();
    await page.keyboard.press('Enter');
    const d = await text('#detail');
    assert.match(d, /SH-A-400|SH-B-400/);
    assert.equal(await page.locator('#legend li').count(), 3);
    await shot('ladder-chart');
    await clean('ladder chart');
  });

  await check('price ladder: edits re-run; thresholds editable; reset restores the sample', async () => {
    const csv = await page.inputValue('#csv');
    await page.fill('#csv', csv.replace('SH-C-400,Shampoo,Brand C,C-SH-SENSITIVE,Premium,400,ml,32.95', 'SH-C-400,Shampoo,Brand C,C-SH-SENSITIVE,Premium,400,ml,abc'));
    await page.click('#analyze');
    assert.match(await text('#data-msgs'), /regular_price/);
    await page.click('summary');
    await page.fill('#th-tier-large', '100');
    await page.click('#reset');
    assert.equal((await page.inputValue('#csv')).trim().split('\n').length, 15);
    assert.equal(await page.inputValue('#th-tier-large'), '60');
    assert.ok((await page.locator('#audit').textContent()).includes('+94.4%'));
  });

  await check('price ladder: CSV and XLSX import stay local (no requests), formulas not run, markup shown as text', async () => {
    const before = requests.length;
    await page.setInputFiles('#file', path.join(ROOT, '08-pricing/tools/samples/price-ladder-template.csv'));
    await page.waitForFunction(() => /اتفتح الملف/.test(document.getElementById('data-msgs').textContent));
    await page.setInputFiles('#file', path.join(ROOT, '08-pricing/tools/tests/fixtures/ladder-with-formula.xlsx'));
    await page.waitForFunction(() => /formula/.test(document.getElementById('data-msgs').textContent));
    assert.ok((await page.locator('#audit').textContent()).includes('+94.4%'), 'saved value 18.95 used');
    await page.setInputFiles('#file', path.join(ROOT, '08-pricing/tools/tests/fixtures/ladder-hostile-text.xlsx'));
    await page.waitForFunction(() => /ladder-hostile-text/.test(document.getElementById('data-msgs').textContent));
    await page.click('#view-table');
    assert.equal(await page.locator('img').count(), 0, 'no <img> injected');
    assert.equal(await page.locator('#audit b, #viz-table b, #data-msgs b').count(), 0, 'no <b> injected');
    assert.ok((await page.locator('body').textContent()).includes('<img src=x onerror=alert(1)>'), 'markup visible as text');
    assert.equal(requests.length, before, 'requests during import: ' + requests.slice(before).join(', '));
    const blocked = await page.evaluate(() => fetch(location.origin + '/x').then(() => 'sent', () => 'blocked'));
    assert.equal(blocked, 'blocked', 'fetch must be blocked by CSP');
    // The blocked fetch is the one expected CSP report; clear it.
    await page.evaluate(() => { window.__csp = window.__csp.filter((v) => !/connect-src/.test(v)); });
    problems.splice(0, problems.length, ...problems.filter((p) => !/Content Security Policy|Failed to fetch/.test(p)));
    await noOverflow('ladder after import');
    await shot('ladder-hostile-import');
    await clean('ladder import');
  });

  await check('price ladder: wrong file type is refused with a message', async () => {
    const tmp = path.join(require('node:os').tmpdir(), 'pt-e2e-macro.xlsm');
    fs.writeFileSync(tmp, 'x');
    await page.setInputFiles('#file', tmp);
    await page.waitForFunction(() => /xlsm/.test(document.getElementById('data-msgs').textContent));
    fs.unlinkSync(tmp);
  });

  // --------------------------------------------------------- gap filler
  await check('gap filler: 24.95 between 18.95 and 32.95 with both gaps; no-feasible vs no-.95', async () => {
    await open('gap-filler/');
    await noOverflow('gap filler');
    let out = await text('#out');
    assert.ok(out.includes('24.95') && out.includes('+31.7%') && out.includes('+32.1%') && out.includes('23.95') && out.includes('25.95'), out);
    await shot('gap-filler');
    await page.fill('#lower', '16.95'); await page.fill('#upper', '18.95');
    out = await text('#out');
    assert.match(out, /مفيش أي سعر ينفع/);
    await page.fill('#lower', '10'); await page.fill('#upper', '14.52'); await page.fill('#bmax', '21');
    out = await text('#out');
    assert.match(out, /مفيش \.95/);
    await page.fill('#upper', 'abc');
    assert.match(await text('#msgs'), /اكتب رقم/);
    await page.click('#reset');
    assert.ok((await text('#out')).includes('24.95'));
    await clean('gap filler');
  });

  // ------------------------------------------------------- promo ladder
  await check('promo checker: diapers inversion, breakpoints, try-fix rechecks the full curve', async () => {
    await open('promo-ladder/');
    await noOverflow('promo');
    let curve = await text('#curve');
    assert.ok(curve.includes('1.499') && curve.includes('1.374') && curve.includes('1.124') && curve.includes('+22.3%'), curve);
    const bp = await text('#bp');
    assert.ok(bp.includes('54.975') && bp.includes('54.98') && bp.includes('89.900') && bp.includes('89.89'), bp);
    await shot('promo-checker');
    await page.getByRole('button', { name: /جرّب 89\.89/ }).click();
    curve = await text('#curve');
    assert.ok(!curve.includes('زوج مقلوب'), 'fixed pair is no longer inverted');
    await page.click('#add');
    const ids = await page.$$eval('#rows input', (ns) => ns.map((n) => n.id));
    const last = ids.filter((i) => /-size$/.test(i)).pop().replace('-size', '');
    await page.fill('#' + last + '-size', '120');
    await page.fill('#' + last + '-regular', '159.95');
    curve = await text('#curve');
    assert.ok(curve.includes('1 زوج مقلوب'), 'third size shows the new inversion: ' + curve.slice(-400));
    await page.fill('#' + last + '-size', '80');
    assert.match(await text('#msgs'), /نفس الحجم متكرر/);
    await page.click('#reset');
    assert.ok((await text('#curve')).includes('+22.3%'));
    await noOverflow('promo after edits');
    await clean('promo');
  });

  // ---------------------------------------------------- value per active
  await check('value per active: per-serving normalisation, separate actives, reset', async () => {
    await open('value-per-active/');
    await noOverflow('value');
    let out = await text('#out');
    assert.ok(out.includes('0.648') && out.includes('0.611') && out.includes('0.322') && out.includes('27000 mg'), out);
    await shot('value-per-active');
    const ids = await page.$$eval('#rows input', (ns) => ns.map((n) => n.id));
    const second = ids.filter((i) => /-active$/.test(i))[1];
    await page.fill('#' + second, 'Vitamin C');
    out = await text('#out');
    assert.match(out, /مواد فعالة مختلفة/);
    assert.equal(await page.locator('#out table').count(), 2);
    await page.fill('#' + second.replace('active', 'price'), '0');
    assert.match(await text('#msgs'), /سعر العبوة/);
    await page.click('#reset');
    assert.ok((await text('#out')).includes('0.648'));
    await clean('value');
  });

  await check('all requests stayed on the local server', async () => {
    const outside = requests.filter((u) => !u.startsWith(origin));
    assert.deepEqual(outside, []);
  });

  await browser.close();
  server.close();
  for (const r of results) console.log(r.join('  '));
  const failed = results.filter((r) => r[0] === 'FAIL').length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
