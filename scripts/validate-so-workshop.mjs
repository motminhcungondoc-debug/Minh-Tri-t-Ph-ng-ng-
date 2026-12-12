import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('minh-triet-phuong-dong/khoa-nghi-so-sach.html', 'utf8');
const ritualCatalogue = JSON.parse(await readFile('data/catalog/ritual-collections.json', 'utf8'));

assert.match(html, /id="soCsvTemplate"/, 'CSV template button must exist');
assert.match(html, /id="soCsvImport"/, 'CSV import input must exist');
assert.match(html, /tối đa 500 hộ/, 'CSV import must have a safe batch limit');
assert.match(html, /id="soProfileSelect"/, 'Reusable household profile selector must exist');
assert.match(html, /id="soProfileSave"/, 'Explicit save profile control must exist');
assert.match(html, /id="soProfileApply"/, 'Profile apply control must exist');
assert.match(html, /id="soProfileDelete"/, 'Profile delete control must exist');
assert.match(html, /minhtriet\.so\.profiles\.v1/, 'Profiles must use a separate local storage namespace');
assert.match(html, /profiles:read\(profileKey,\[\]\)/, 'JSON backup must include reusable profiles');
assert.match(html, /function refreshProfiles\(\)/, 'Profile list must be refreshable');
assert.match(html, /function applyProfile\(\)/, 'Saved profile must populate the form');
assert.match(html, /function deleteProfile\(\)/, 'Profiles must be deletable by the user');
assert.match(html, /id="soContent"/, 'The main lòng sớ content field must be visible and editable');
assert.match(html, /function makeSowPages\(d,layer\)/, 'Sớ must be laid out as separate semantic pages');
for (const size of ['A0', 'A1', 'A2', 'A3', 'A4', 'A5']) {
  assert.match(html, new RegExp('<option(?: selected)?>' + size + '<\\/option>'), 'Paper size ' + size + ' must be selectable');
}
assert.ok(html.includes('@page A0{size:A0 portrait'), 'A0 print page size must be defined');
assert.ok(html.includes('@page A5{size:A5 portrait'), 'A5 print page size must be defined');
assert.match(html, /soContent:"content"/, 'Saved drafts must restore lòng sớ content');
assert.ok(html.includes('#soPrintStack,#soPrintStack *{visibility:visible!important}'), 'The print stack must be visible in print mode');
assert.doesNotMatch(html, /kỳ siêu/i, 'The sớ catalogue must use cầu siêu terminology');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1]).filter(source => source.trim());
for (const [index, source] of scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), 'inline script ' + (index + 1) + ' must parse');
}
const source = scripts.find(value => value.includes('function csvParse(text)'));
assert.ok(source, 'CSV parser must be present');
const start = source.indexOf('function csvParse(text){');
const end = source.indexOf('\n$("soCsvTemplate").onclick', start);
assert.ok(start >= 0 && end > start, 'CSV parser functions must be extractable for unit tests');
const parserCode = source.slice(start, end);
const parser = new Function(parserCode + '; return { csvParse, csvHeader };')();

assert.deepEqual(parser.csvParse('\uFEFFname,household,address\r\n"Nguyễn Văn A","Hộ A","Số 1, ngõ 2"'), [
  ['name', 'household', 'address'],
  ['Nguyễn Văn A', 'Hộ A', 'Số 1, ngõ 2']
]);
assert.deepEqual(parser.csvParse('name;household\nA;B'), [['name', 'household'], ['A', 'B']]);
assert.deepEqual(parser.csvParse('name,request\nA,"Dòng 1\nDòng 2"'), [['name', 'request'], ['A', 'Dòng 1\nDòng 2']]);
assert.equal(parser.csvHeader('Họ tên'), 'ho_ten');
assert.throws(() => parser.csvParse('name,request\nA,"chưa đóng'), /chưa đóng/);
console.log('PASS: sớ workshop scripts, CSV household import, and reusable household memory tests.');


assert.match(html, /id="atlas-map-home"/, 'Khoa nghi atlas must open as a category map, not a long scrolling page');
assert.match(html, /atlas-map-grid/, 'Top-level ritual categories must be navigable as map cards');
assert.match(html, /function openPanel\(panel\)/, 'Selecting a top-level category must open a focused panel');
assert.match(html, /Các mục con trong nhóm này/, 'Each category must expose its subcategory navigation');
assert.match(html, /Đàn Mông Sơn · Sớ Mông Sơn · Khoa nghi liên quan/, 'Mong Son research must not be relabeled as Chuan Te');
for (const id of ['RIT-CAO-LINH-TPTHN-001','RIT-TPTHN-001','RIT-CUNG-NGO-BAC-001','RIT-UY-NGHI-TIEN-MON-001','RIT-DAN-MONG-SON-001','RIT-SO-MONG-SON-001','RIT-CAO-LINH-KHOA-CUNG-052']) {
  assert.ok(ritualCatalogue.collections.some(item => item.id === id), 'Research catalogue must include ' + id);
}
assert.match(html, /Video Chùa Cao Linh · Trung Phong Thời 1/, 'Cao Linh primary video reference must be discoverable');
assert.match(html, /Khoa cúng Phật · Cúng Ngọ miền Bắc/, 'Northern Cung Ngo research must be separately discoverable');
assert.match(html, /Uy nghi Thiền môn · bản dịch của thầy Tiến ở Hà Đông/, 'Unverified Uy nghi lead must be visible without inventing identity');

assert.match(html, /Khoa Cúng Phương Tiện có 52 cuốn/, 'Cao Linh 52-book Khoa Cung collection must be discoverable');
assert.ok(html.includes('https://apps.apple.com/us/app/nh'), 'Cao Linh collection must link to its App Store source');
assert.ok(html.includes('https://lib.nomfoundation.org/collection/2/volume/1328/page/1'), 'Primary digitized book page viewer must be linked');
