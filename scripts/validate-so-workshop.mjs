import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('minh-triet-phuong-dong/khoa-nghi-so-sach.html', 'utf8');
assert.match(html, /id="soCsvTemplate"/, 'CSV template button must exist');
assert.match(html, /id="soCsvImport"/, 'CSV import input must exist');
assert.match(html, /tối đa 500 hộ/, 'CSV import must have a safe batch limit');

const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1]).filter(source => source.trim());
for (const [index, source] of scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), 'inline script ' + (index + 1) + ' must parse');
}
const source = scripts.find(value => value.includes('function csvParse(text)'));
assert.ok(source, 'CSV parser must be present');
const start = source.indexOf('function csvParse(text){');
const end = source.indexOf('\\n$("soCsvTemplate").onclick', start);
assert.ok(start >= 0 && end > start, 'CSV parser functions must be extractable for unit tests');
const parserCode = source.slice(start, end);
const parser = new Function(parserCode + '; return { csvParse, csvHeader };')();

assert.deepEqual(parser.csvParse('\\uFEFFname,household,address\\r\\n"Nguyễn Văn A","Hộ A","Số 1, ngõ 2"'), [
  ['name', 'household', 'address'],
  ['Nguyễn Văn A', 'Hộ A', 'Số 1, ngõ 2']
]);
assert.deepEqual(parser.csvParse('name;household\\nA;B'), [['name', 'household'], ['A', 'B']]);
assert.deepEqual(parser.csvParse('name,request\\nA,"Dòng 1\\nDòng 2"'), [['name', 'request'], ['A', 'Dòng 1\\nDòng 2']]);
assert.equal(parser.csvHeader('Họ tên'), 'ho_ten');
assert.throws(() => parser.csvParse('name,request\\nA,"chưa đóng'), /chưa đóng/);
console.log('PASS: sớ workshop scripts and CSV household import tests.');
