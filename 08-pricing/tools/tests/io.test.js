// Run from the repository root:  node --test 08-pricing/tools/tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const IO = require('../shared/io.js');
const C = require('../shared/calc.js');

const fixture = (...p) => fs.readFileSync(path.join(__dirname, ...p));

test('CSV: quotes, embedded commas and newlines, CRLF, BOM, semicolons', () => {
  assert.deepEqual(IO.parseCSV('﻿a,b\r\n"x, y","say ""hi""\nthere"\r\n'), [['a', 'b'], ['x, y', 'say "hi"\nthere']]);
  assert.deepEqual(IO.parseCSV('a;b\n1;2'), [['a', 'b'], ['1', '2']]);
  assert.throws(() => IO.parseCSV('a,b\n"open,1'), { code: 'csv-unclosed-quote' });
  const rows = [['sku', 'note'], ['=1+1', 'a "q", b\nc']];
  assert.deepEqual(IO.parseCSV(IO.toCSV(rows)), rows);
});

test('CSV: size limits', () => {
  assert.throws(() => IO.parseCSV('a\n' + 'x\n'.repeat(IO.LIMITS.rows + 5)), { code: 'too-many-rows' });
  assert.throws(() => IO.parseCSV(Array(40).fill('c').join(',')), { code: 'too-many-cols' });
  assert.throws(() => IO.parseCSV('a\n' + 'x'.repeat(600)), { code: 'cell-too-long' });
});

test('XLSX template reads the same rows as the CSV template', async () => {
  const x = await IO.readXlsx(fixture('..', 'samples', 'price-ladder-template.xlsx'));
  const csv = IO.parseCSV(fixture('..', 'samples', 'price-ladder-template.csv').toString('utf8').trim());
  // CSV keeps "19.90" as typed; XLSX stores the number 19.9. Compare as validated values.
  const a = C.validateLadderRows(x.rows, ['Entry', 'Mainstream', 'Premium']);
  const b = C.validateLadderRows(csv, ['Entry', 'Mainstream', 'Premium']);
  assert.equal(a.errors.length, 0);
  assert.deepEqual(a.items, b.items);
  assert.equal(x.formulas, 0);
  assert.equal(x.sheetName, 'Price ladder');
});

test('XLSX formulas are never evaluated: the saved value is used and counted', async () => {
  const x = await IO.readXlsx(fixture('fixtures', 'ladder-with-formula.xlsx'));
  assert.equal(x.formulas, 1);
  const row = x.rows.find((r) => r[0] === 'SH-B-400');
  assert.equal(row[7], '18.95'); // the formula text is =1+1; computing it would give 2
});

test('XLSX text that looks like HTML stays plain text', async () => {
  const x = await IO.readXlsx(fixture('fixtures', 'ladder-hostile-text.xlsx'));
  assert.equal(x.rows[1][0], '<img src=x onerror=alert(1)>');
  assert.equal(x.rows[1][2], '<b>Brand X</b>');
  assert.equal(x.sheetName, '<script>');
});

test('XLSX: non-zip, wrong file type, and zip without a workbook are refused', async () => {
  await assert.rejects(IO.readXlsx(Buffer.from('not a zip file at all, just text padding padding')), { code: 'xlsx-not-zip' });
  await assert.rejects(IO.readTableFile({ name: 'macro.xlsm', size: 10 }), { code: 'file-type' });
  await assert.rejects(IO.readTableFile({ name: 'big.csv', size: IO.LIMITS.fileBytes + 1 }), { code: 'file-too-big' });
  // A one-file zip (stored) that is not a workbook.
  const name = Buffer.from('hello.txt'), data = Buffer.from('hi');
  const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(name.length, 26);
  local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22);
  const cd = Buffer.alloc(46); cd.writeUInt32LE(0x02014b50, 0); cd.writeUInt32LE(data.length, 20); cd.writeUInt32LE(data.length, 24);
  cd.writeUInt16LE(name.length, 28); cd.writeUInt32LE(0, 42);
  const cdOff = local.length + name.length + data.length;
  const eocd = Buffer.alloc(22); eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(1, 8); eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(cd.length + name.length, 12); eocd.writeUInt32LE(cdOff, 16);
  await assert.rejects(IO.readXlsx(Buffer.concat([local, name, data, cd, name, eocd])), { code: 'xlsx-not-workbook' });
});

test('XLSX: decompression is capped (zip-bomb guard), even when the zip lies about sizes', async () => {
  const saved = IO.LIMITS.entryBytes;
  IO.LIMITS.entryBytes = 1000;
  try {
    const buf = Buffer.from(fixture('..', 'samples', 'price-ladder-template.xlsx'));
    // Declared size check.
    await assert.rejects(IO.readXlsx(buf), { code: 'xlsx-too-big' });
    // Now claim every entry unzips to 10 bytes: the streaming counter must still stop it.
    for (let p = buf.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02])); p >= 0; p = buf.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]), p + 4)) {
      buf.writeUInt32LE(10, p + 24);
    }
    await assert.rejects(IO.readXlsx(buf), { code: 'xlsx-too-big' });
  } finally { IO.LIMITS.entryBytes = saved; }
});

test('XML entities and OOXML escapes decode to text', () => {
  const d = IO._internal.decodeXml;
  assert.equal(d('&lt;b&gt; &amp; &#1605; &#x41; _x000D_'), '<b> & م A \r');
  assert.equal(IO._internal.colIndex('AB12'), 27);
  const ss = IO._internal.parseSharedStrings('<sst><si><r><t>A</t></r><r><t xml:space="preserve"> B</t></r><rPh><t>ignored</t></rPh></si><si/></sst>');
  assert.deepEqual(ss, ['A B', '']);
});
