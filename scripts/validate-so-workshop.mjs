import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('minh-triet-phuong-dong/khoa-nghi-so-sach.html', 'utf8');
const hanNomWorkshop = await readFile('public-site/xuong-so/index.html', 'utf8');
const ritualCatalogue = JSON.parse(await readFile('data/catalog/ritual-collections.json', 'utf8'));

assert.match(hanNomWorkshop, /<meta charset="utf-8">/i, 'Hán-Nôm workshop must declare UTF-8');
assert.match(hanNomWorkshop, /writing-mode:vertical-rl/, 'Hán-Nôm print preview must use vertical right-to-left writing');
assert.match(hanNomWorkshop, /text-orientation:upright/, 'Hán-Nôm glyphs must remain upright');
assert.ok(hanNomWorkshop.includes("const han=/\\p{Script=Han}/u;"), 'Hán-Nôm validation must include supplementary-plane Han/Nôm characters');
assert.ok(/\p{Script=Han}/u.test('𡗶'), 'Unicode Script=Han must recognize a supplementary-plane Nôm sample');
assert.ok(hanNomWorkshop.includes("new Intl.Segmenter(\"zh\",{granularity:\"grapheme\"})"), 'Glyphs must be segmented by grapheme, not UTF-16 code unit');
assert.ok(hanNomWorkshop.includes("cell.textContent"), 'Every vertical cell must render through textContent');
assert.doesNotMatch(hanNomWorkshop, /innerHTML/, 'Hán-Nôm text must never be inserted through innerHTML');
assert.match(html, /id="soCsvTemplate"/, 'CSV template button must exist');
assert.match(html, /id="soCsvImport"/, 'CSV import input must exist');
assert.match(html, /tối đa 500 hộ/, 'CSV import must have a safe batch limit');
assert.match(html, /id="soProfileSelect"/, 'Reusable household profile selector must exist');
assert.match(html, /id="soProfileSave"/, 'Explicit save profile control must exist');
assert.match(html, /id="soProfileApply"/, 'Profile apply control must exist');
assert.match(html, /id="soProfileDelete"/, 'Profile delete control must exist');
assert.match(html, /minhtriet\.so\.profiles\.v1/, 'Profiles must use a separate local storage namespace');
assert.match(html, /id="soSyncPassphrase"/, 'Encrypted cross-device vault must require a passphrase');
assert.match(html, /id="soSyncExport"/, 'Encrypted vault export control must exist');
assert.match(html, /id="soSyncImport"/, 'Encrypted vault import control must exist');
assert.match(html, /AES-GCM-256/, 'Vault must use AES-GCM-256 authenticated encryption');
assert.match(html, /PBKDF2-SHA-256/, 'Vault must derive its key with PBKDF2-SHA-256');
assert.match(html, /iterations=250000/, 'Vault must use the declared PBKDF2 work factor');
assert.match(html, /function mergeById\(local,incoming\)/, 'Vault import must merge by stable record ID');
assert.match(html, /chưa phải đồng bộ đám mây tự động/, 'The UI must disclose that encrypted file transfer is not live cloud sync');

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
const vaultStart = source.indexOf('function bytesToBase64(bytes){');
const vaultEnd = source.indexOf('$("soSyncExport").onclick', vaultStart);
assert.ok(vaultStart >= 0 && vaultEnd > vaultStart, 'Encrypted vault helper functions must be extractable');
const vaultHelpers = new Function(source.slice(vaultStart, vaultEnd) + '; return { mergeById, deriveVaultKey, bytesToBase64, base64ToBytes };')();
const merged = vaultHelpers.mergeById(
  [{id:'draft-1',updatedAt:'2026-12-10T00:00:00Z',content:'local'},{id:'draft-2',content:'keep'}],
  [{id:'draft-1',updatedAt:'2026-12-11T00:00:00Z',content:'newer'},{id:'draft-2',content:'older'},{id:'draft-3',content:'new'}]
);
assert.equal(merged.items.length, 3);
assert.equal(merged.items.find(x => x.id === 'draft-1').content, 'newer');
assert.equal(merged.items.find(x => x.id === 'draft-2').content, 'keep');
assert.equal(merged.added, 1);
assert.equal(merged.updated, 1);
assert.equal(merged.kept, 1);
const vaultSalt = crypto.getRandomValues(new Uint8Array(16));
const vaultIv = crypto.getRandomValues(new Uint8Array(12));
const vaultKey = await vaultHelpers.deriveVaultKey('minh-triet-test-passphrase-2026', vaultSalt, 250000);
const vaultPlain = new TextEncoder().encode('minh-triet-encrypted-vault-test');
const vaultCipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: vaultIv }, vaultKey, vaultPlain));
const vaultCipherText = vaultHelpers.bytesToBase64(vaultCipher);
const vaultRoundTrip = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: vaultIv }, vaultKey, vaultHelpers.base64ToBytes(vaultCipherText));
assert.equal(new TextDecoder().decode(vaultRoundTrip), 'minh-triet-encrypted-vault-test');
await assert.rejects(
  crypto.subtle.decrypt({ name: 'AES-GCM', iv: vaultIv }, await vaultHelpers.deriveVaultKey('wrong-passphrase-2026', vaultSalt, 250000), vaultCipher),
  /operation|decrypt|authentication|tag/i
);
console.log('PASS: sớ workshop scripts, CSV household import, reusable household memory, and AES-GCM vault round-trip tests.');


assert.match(html, /id="atlas-map-home"/, 'Khoa nghi atlas must open as a category map, not a long scrolling page');
assert.match(html, /atlas-map-grid/, 'Top-level ritual categories must be navigable as map cards');
assert.match(html, /function openPanel\(panel\)/, 'Selecting a top-level category must open a focused panel');
assert.match(html, /Các mục con trong nhóm này/, 'Each category must expose its subcategory navigation');
assert.match(html, /Đàn Mông Sơn · Sớ Mông Sơn · Khoa nghi liên quan/, 'Mong Son research must not be relabeled as Chuan Te');
for (const id of ['RIT-CAO-LINH-TPTHN-001','RIT-TPTHN-001','RIT-CUNG-NGO-BAC-001','RIT-UY-NGHI-TIEN-MON-001','RIT-DAN-MONG-SON-001','RIT-SO-MONG-SON-001','RIT-CAO-LINH-KHOA-CUNG-052']) {
  assert.ok(ritualCatalogue.collections.some(item => item.id === id), 'Research catalogue must include ' + id);
}
assert.match(html, /Trung Phong Tam Thời Hệ Niệm/, 'Trung Phong content must remain discoverable without exposing source links');
assert.match(html, /Khoa cúng Phật · Cúng Ngọ miền Bắc/, 'Northern Cung Ngo research must be separately discoverable');
assert.doesNotMatch(html, /Uy nghi Thiền môn · bản dịch của thầy Tiến ở Hà Đông/, 'Unverified private lead must not be exposed in the public app');

assert.match(html, /Khoa Cúng Phương Tiện/, 'Khoa Cúng Phương Tiện topic must remain discoverable');
const internalEvidence = ritualCatalogue.collections.flatMap(item => item.evidence || []).join('\n');
assert.ok(internalEvidence.includes('https://apps.apple.com/us/app/nh'), 'Cao Linh App Store provenance must remain in the internal catalogue');
assert.ok(internalEvidence.includes('https://lib.nomfoundation.org/collection/2/volume/1328/'), 'Nom Foundation provenance must remain in the internal catalogue');
assert.doesNotMatch(html, /href=["']https?:\/\//i, 'Public Sớ/Khoa nghi page must not expose external source links');
assert.doesNotMatch(html, /apps\.apple\.com|lib\.nomfoundation\.org|phatgiao\.org\.vn|source-register\.json|ritual-evidence-register\.json|ritual-sources\.html/i, 'Public Sớ/Khoa nghi page must not expose source URLs or internal source registers');
