/*
 * Pricing toolkit: local file reading. Nothing here talks to a network.
 *
 * - CSV: RFC 4180 style parser (quotes, CRLF, BOM), comma / semicolon / tab.
 * - XLSX: a minimal reader written for this toolkit. It opens the .xlsx zip
 *   with the browser's built-in DecompressionStream('deflate-raw'), reads the
 *   first worksheet and its shared strings as TEXT, and returns cell values
 *   as strings. It never evaluates formulas (it only reads the value Excel
 *   saved, and reports how many formula cells it saw), never runs macros
 *   (.xlsm and other files are refused; a vbaProject part is never read),
 *   and never follows external links. No third-party library is used.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.PT = root.PT || {}; root.PT.io = api; }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LIMITS = {
    fileBytes: 5 * 1024 * 1024,      // 5 MB on disk
    entryBytes: 40 * 1024 * 1024,    // 40 MB once unzipped (zip-bomb guard)
    rows: 5000,
    cols: 30,
    cellChars: 500
  };

  function IoError(code, detail) {
    var e = new Error(code);
    e.code = code;
    e.detail = detail;
    return e;
  }

  // -------------------------------------------------------------------- CSV

  function detectDelimiter(text) {
    var firstLine = text.split(/\r?\n/, 1)[0] || '';
    var counts = { ',': 0, ';': 0, '\t': 0 };
    var inQ = false;
    for (var i = 0; i < firstLine.length; i++) {
      var ch = firstLine[i];
      if (ch === '"') inQ = !inQ;
      else if (!inQ && counts[ch] !== undefined) counts[ch]++;
    }
    var best = ',';
    if (counts[';'] > counts[best]) best = ';';
    if (counts['\t'] > counts[best]) best = '\t';
    return best;
  }

  function parseCSV(text) {
    text = String(text == null ? '' : text).replace(/^﻿/, '');
    var d = detectDelimiter(text);
    var rows = [], row = [], field = '', inQ = false, i = 0, n = text.length;
    while (i < n) {
      var ch = text[i];
      if (inQ) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
          inQ = false; i++; continue;
        }
        field += ch; i++; continue;
      }
      if (ch === '"' && field === '') { inQ = true; i++; continue; }
      if (ch === d) { row.push(field); field = ''; i++; continue; }
      if (ch === '\r' || ch === '\n') {
        row.push(field); rows.push(row); row = []; field = '';
        if (ch === '\r' && text[i + 1] === '\n') i++;
        i++;
        if (rows.length > LIMITS.rows + 1) throw IoError('too-many-rows', LIMITS.rows);
        continue;
      }
      field += ch; i++;
    }
    if (inQ) throw IoError('csv-unclosed-quote');
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return capTable(rows);
  }

  function capTable(rows) {
    if (rows.length > LIMITS.rows + 1) throw IoError('too-many-rows', LIMITS.rows);
    return rows.map(function (r) {
      if (r.length > LIMITS.cols) throw IoError('too-many-cols', LIMITS.cols);
      return r.map(function (c) {
        c = c == null ? '' : String(c);
        if (c.length > LIMITS.cellChars) throw IoError('cell-too-long', LIMITS.cellChars);
        return c;
      });
    });
  }

  function csvField(v) {
    var s = v == null ? '' : String(v);
    return /[",;\r\n\t]/.test(s) || /^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCSV(rows) {
    return rows.map(function (r) { return r.map(csvField).join(','); }).join('\n');
  }

  // ------------------------------------------------------------------- ZIP

  function u16(b, o) { return b[o] | (b[o + 1] << 8); }
  function u32(b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; }

  function readZipDirectory(bytes) {
    var min = Math.max(0, bytes.length - 22 - 65535), eocd = -1;
    for (var p = bytes.length - 22; p >= min; p--) {
      if (u32(bytes, p) === 0x06054b50) { eocd = p; break; }
    }
    if (eocd < 0) throw IoError('xlsx-not-zip');
    var count = u16(bytes, eocd + 10), cdOffset = u32(bytes, eocd + 16);
    if (count === 0xffff || cdOffset === 0xffffffff) throw IoError('xlsx-zip64');
    var entries = {}, off = cdOffset;
    var dec = new TextDecoder('utf-8');
    for (var i = 0; i < count; i++) {
      if (off + 46 > bytes.length || u32(bytes, off) !== 0x02014b50) throw IoError('xlsx-bad-zip');
      var flags = u16(bytes, off + 8), method = u16(bytes, off + 10);
      var csize = u32(bytes, off + 20), usize = u32(bytes, off + 24);
      var nlen = u16(bytes, off + 28), xlen = u16(bytes, off + 30), clen = u16(bytes, off + 32);
      var local = u32(bytes, off + 42);
      var name = dec.decode(bytes.subarray(off + 46, off + 46 + nlen));
      entries[name] = { name: name, flags: flags, method: method, csize: csize, usize: usize, local: local };
      off += 46 + nlen + xlen + clen;
    }
    return entries;
  }

  async function inflateRaw(data, maxBytes) {
    if (typeof DecompressionStream === 'undefined') throw IoError('xlsx-no-decompress');
    var stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    var reader = stream.getReader(), chunks = [], total = 0;
    for (;;) {
      var r = await reader.read();
      if (r.done) break;
      total += r.value.length;
      if (total > maxBytes) { try { await reader.cancel(); } catch (e) { /* ignore */ } throw IoError('xlsx-too-big'); }
      chunks.push(r.value);
    }
    var out = new Uint8Array(total), pos = 0;
    chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  async function readEntry(bytes, entry) {
    if (entry.flags & 1) throw IoError('xlsx-encrypted');
    if (entry.usize > LIMITS.entryBytes) throw IoError('xlsx-too-big');
    var p = entry.local;
    if (u32(bytes, p) !== 0x04034b50) throw IoError('xlsx-bad-zip');
    var start = p + 30 + u16(bytes, p + 26) + u16(bytes, p + 28);
    var data = bytes.subarray(start, start + entry.csize);
    var raw;
    if (entry.method === 0) raw = data;
    else if (entry.method === 8) raw = await inflateRaw(data, LIMITS.entryBytes);
    else throw IoError('xlsx-compression', entry.method);
    return new TextDecoder('utf-8').decode(raw);
  }

  // ------------------------------------------------------------- XML (text)

  function decodeXml(s) {
    return s.replace(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-fA-F]+);/g, function (m, e) {
      if (e === 'lt') return '<'; if (e === 'gt') return '>'; if (e === 'amp') return '&';
      if (e === 'quot') return '"'; if (e === 'apos') return "'";
      var code = e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
    }).replace(/_x([0-9A-Fa-f]{4})_/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); });
  }

  function attr(tag, name) {
    var m = new RegExp('\\s' + name + '="([^"]*)"').exec(tag);
    return m ? decodeXml(m[1]) : null;
  }

  function textOfRuns(xml) {
    // Concatenate <t> text, skipping phonetic runs (<rPh>).
    xml = xml.replace(/<rPh\b[\s\S]*?<\/rPh>/g, '');
    var out = '', re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>|<t(?:\s[^>]*)?\/>/g, m;
    while ((m = re.exec(xml))) out += m[1] ? decodeXml(m[1]) : '';
    return out;
  }

  function parseSharedStrings(xml) {
    var list = [], re = /<si\b[^>]*>([\s\S]*?)<\/si>|<si\b[^>]*\/>/g, m;
    while ((m = re.exec(xml))) list.push(m[1] ? textOfRuns(m[1]) : '');
    return list;
  }

  function colIndex(ref) {
    var m = /^([A-Z]+)/.exec(ref || '');
    if (!m) return -1;
    var n = 0;
    for (var i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return n - 1;
  }

  function parseSheet(xml, shared) {
    var rows = [], formulas = 0, errorsCells = 0;
    var rowRe = /<row\b([^>]*)>([\s\S]*?)<\/row>|<row\b[^>]*\/>/g, rm;
    var nextRow = 0;
    while ((rm = rowRe.exec(xml))) {
      var rAttr = rm[1] ? attr(rm[1], 'r') : null;
      var rIdx = rAttr ? parseInt(rAttr, 10) - 1 : nextRow;
      nextRow = rIdx + 1;
      if (rIdx > LIMITS.rows + 1) throw IoError('too-many-rows', LIMITS.rows);
      var cells = [];
      var body = rm[2] || '';
      var cellRe = /<c\b([^>]*?)\/>|<c\b([^>]*)>([\s\S]*?)<\/c>/g, cm, nextCol = 0;
      while ((cm = cellRe.exec(body))) {
        var tag = cm[1] !== undefined ? cm[1] : cm[2];
        var inner = cm[3] || '';
        var ref = attr(' ' + tag, 'r');
        var ci = ref ? colIndex(ref) : nextCol;
        nextCol = ci + 1;
        if (ci >= LIMITS.cols) throw IoError('too-many-cols', LIMITS.cols);
        var type = attr(' ' + tag, 't') || 'n';
        if (/<f\b/.test(inner)) formulas++;
        var vm = /<v>([\s\S]*?)<\/v>/.exec(inner);
        var v = vm ? decodeXml(vm[1]) : '';
        var value;
        if (type === 's') value = v === '' ? '' : (shared[parseInt(v, 10)] != null ? shared[parseInt(v, 10)] : '');
        else if (type === 'inlineStr') value = textOfRuns(inner.replace(/<f\b[\s\S]*?<\/f>/g, ''));
        else if (type === 'e') { value = ''; errorsCells++; }
        else value = v; // n, str, b, d: the saved text, as is
        if (value.length > LIMITS.cellChars) throw IoError('cell-too-long', LIMITS.cellChars);
        cells[ci] = value;
      }
      for (var k = 0; k < cells.length; k++) if (cells[k] === undefined) cells[k] = '';
      rows[rIdx] = cells;
    }
    for (var r = 0; r < rows.length; r++) if (!rows[r]) rows[r] = [];
    return { rows: rows, formulas: formulas, errorCells: errorsCells };
  }

  function resolvePath(target) {
    var t = target.replace(/^\//, '');
    if (!/^xl\//.test(t)) t = 'xl/' + t;
    var parts = [];
    t.split('/').forEach(function (p) { if (p === '..') parts.pop(); else if (p && p !== '.') parts.push(p); });
    return parts.join('/');
  }

  /** Read the first worksheet of an .xlsx file (ArrayBuffer / Uint8Array). */
  async function readXlsx(buffer) {
    var bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    if (bytes.length > LIMITS.fileBytes) throw IoError('file-too-big', LIMITS.fileBytes);
    var entries = readZipDirectory(bytes);
    if (!entries['xl/workbook.xml']) throw IoError('xlsx-not-workbook');
    var hasMacros = Object.keys(entries).some(function (n) { return /vbaProject\.bin$/i.test(n); });
    var wb = await readEntry(bytes, entries['xl/workbook.xml']);
    var sheetTag = /<sheet\b[^>]*>/.exec(wb);
    if (!sheetTag) throw IoError('xlsx-no-sheet');
    var rid = attr(sheetTag[0], 'r:id');
    var sheetName = attr(sheetTag[0], 'name') || '';
    var sheetPath = 'xl/worksheets/sheet1.xml';
    if (rid && entries['xl/_rels/workbook.xml.rels']) {
      var rels = await readEntry(bytes, entries['xl/_rels/workbook.xml.rels']);
      var relRe = /<Relationship\b[^>]*>/g, m;
      while ((m = relRe.exec(rels))) {
        if (attr(m[0], 'Id') === rid) {
          if (attr(m[0], 'TargetMode') === 'External') throw IoError('xlsx-no-sheet');
          sheetPath = resolvePath(attr(m[0], 'Target') || '');
        }
      }
    }
    if (!entries[sheetPath]) throw IoError('xlsx-no-sheet');
    var shared = [];
    if (entries['xl/sharedStrings.xml']) shared = parseSharedStrings(await readEntry(bytes, entries['xl/sharedStrings.xml']));
    var sheet = parseSheet(await readEntry(bytes, entries[sheetPath]), shared);
    // Drop trailing empty rows.
    var rows = sheet.rows;
    while (rows.length && rows[rows.length - 1].every(function (c) { return String(c).trim() === ''; })) rows.pop();
    return { rows: capTable(rows), sheetName: sheetName, formulas: sheet.formulas, errorCells: sheet.errorCells, hasMacros: hasMacros };
  }

  /**
   * Read a File chosen by the user. Only .csv and .xlsx are accepted.
   * Returns { rows, kind, notes } — notes are warnings (formula cells, ...).
   */
  async function readTableFile(file) {
    var name = String(file && file.name || '').toLowerCase();
    if (file.size > LIMITS.fileBytes) throw IoError('file-too-big', LIMITS.fileBytes);
    if (/\.csv$/.test(name)) {
      var text = await file.text();
      return { rows: parseCSV(text), kind: 'csv', notes: [] };
    }
    if (/\.xlsx$/.test(name)) {
      var res = await readXlsx(await file.arrayBuffer());
      var notes = [];
      if (res.formulas) notes.push({ code: 'xlsx-formulas', count: res.formulas });
      if (res.errorCells) notes.push({ code: 'xlsx-error-cells', count: res.errorCells });
      if (res.hasMacros) notes.push({ code: 'xlsx-macros-ignored' });
      return { rows: res.rows, kind: 'xlsx', notes: notes, sheetName: res.sheetName };
    }
    throw IoError('file-type');
  }

  return { LIMITS: LIMITS, parseCSV: parseCSV, toCSV: toCSV, readXlsx: readXlsx, readTableFile: readTableFile,
    _internal: { decodeXml: decodeXml, parseSheet: parseSheet, parseSharedStrings: parseSharedStrings, colIndex: colIndex } };
}));
