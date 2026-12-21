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

assert.doesNotMatch(html, /id="soLoadModernSample"/, 'The prohibited Quốc ngữ sample loader must not exist');
assert.doesNotMatch(html, /Original Vietnamese drafts for demonstration/, 'No modern Quốc ngữ sớ sample script may remain');
assert.doesNotMatch(html, /option value="quocngu"/, 'The sớ reader must not offer a Quốc ngữ sớ layer');
assert.match(html, /function canPrintHanSow\(d\)/, 'Printing must require specialist and Founder approval');
assert.match(html, /function canPrintHanSow\(d\)\{return false/u, 'Official printing must stay locked until server-side Founder authentication exists');
assert.match(html, /id="soPrint" type="button" disabled/u, 'Single-document print control must remain disabled');
assert.match(html, /id="soPrintBatch" type="button" disabled/u, 'Batch print control must remain disabled');
assert.match(html, /function isHanSowText\(value\)/, 'The Han/Nom-only text validator must exist');
assert.match(html, /navigator\.clipboard\.writeText\(isHanSowText\(d\.content\)\?d\.content:""\)/, 'Copy action must copy only Han/Nom sớ text');
const hanGateStart = source.indexOf('function isHanSowText(value){');
const hanGateEnd = source.indexOf('function makeSowPages(d,layer){', hanGateStart);
assert.ok(hanGateStart >= 0 && hanGateEnd > hanGateStart, 'Han/Nom print gate helpers must be extractable');
const hanGate = new Function(source.slice(hanGateStart, hanGateEnd) + '; return {isHanSowText, canPrintHanSow};')();
assert.equal(hanGate.isHanSowText('謹疏\n伏願慈悲鑒察。'), true);
assert.equal(hanGate.isHanSowText('Kính dâng Tam Bảo, cúi xin chứng giám.'), false);
assert.equal(hanGate.isHanSowText('謹疏 MINH TRIẾT'), false);
assert.equal(hanGate.isHanSowText(''), false);
assert.equal(hanGate.canPrintHanSow({content:'謹疏',editor:'Reviewer Hán văn',ritualReviewer:'Reviewer nghi lễ',reviewStatus:'founder_approved',rights:'project_original'}), false, 'Client-supplied reviewer fields must never unlock official printing');
assert.equal(hanGate.canPrintHanSow({content:'謹疏',editor:'',ritualReviewer:'Reviewer nghi lễ',reviewStatus:'founder_approved',rights:'project_original'}), false);
assert.equal(hanGate.canPrintHanSow({content:'謹疏',editor:'Reviewer Hán văn',ritualReviewer:'Reviewer nghi lễ',reviewStatus:'draft',rights:'project_original'}), false);
assert.equal(hanGate.canPrintHanSow({content:'Kính dâng',editor:'Reviewer Hán văn',ritualReviewer:'Reviewer nghi lễ',reviewStatus:'founder_approved',rights:'project_original'}), false);



const transcriptionWorklist = JSON.parse(await readFile(new URL('../data/content/han-nom-transcriptions/so-transcription-worklist-v1.json', import.meta.url), 'utf8'));
assert.equal(transcriptionWorklist.title_records.length, 181, 'All 181 catalogue titles must remain separate work items');
assert.equal(transcriptionWorklist.witnesses.length, 21, 'Exact witness inventory count must be preserved');
assert.equal(transcriptionWorklist.ritual_evidence_entries.length, 50, 'All 50 evidence entries must remain separate work items');
assert.equal(transcriptionWorklist.summary.source_records, 65, 'Source IDs must resolve against the internal source register');
assert.equal(transcriptionWorklist.summary.transcribed_records, 0, 'Catalogue metadata must not be represented as a transcription');
assert.ok(transcriptionWorklist.title_records.every(item => item.public_allowed === false && item.print_allowed === false), 'Untranscribed titles must never be public or printable');
assert.ok(transcriptionWorklist.ritual_evidence_entries.every(item => item.witness_ids.length === 0 && item.transcription_status === 'not_started'), 'Do not invent witness assignments or transcriptions');
assert.ok(transcriptionWorklist.witnesses.every(item => item.diplomatic_transcription_status === 'not_started' && item.text_rights_status === 'review_required'), 'Witness catalogue records must not imply transcription or cleared rights');
const ritualMatrix = JSON.parse(await readFile(new URL('../data/content/ritual/buddhist-ritual-comparison-matrix-v1.json', import.meta.url), 'utf8'));
assert.equal(ritualMatrix.collections.length, 17, 'Buddhist ritual review matrix must preserve all identified collection records');
assert.equal(ritualMatrix.summary.verified_full_texts, 0, 'No traditional Khoa nghi full text is verified yet');
assert.ok(ritualMatrix.collections.every(item => item.public_allowed === false && item.print_allowed === false && item.witness_ids.length === 0), 'Unverified Khoa nghi must remain blocked from public use and print');
const hanSowLibrary = JSON.parse(await readFile(new URL('../data/content/minh-triet-new-han-so-v1.json', import.meta.url), 'utf8'));
assert.equal(hanSowLibrary.records.length, 8, 'The first Minh Triết original Han-text sớ collection must contain eight complete compositions');
assert.equal(hanSowLibrary.public_allowed, false, 'Unreviewed original Han-text sớ must not be published');
assert.equal(new Set(hanSowLibrary.records.map(record => record.record_id)).size, hanSowLibrary.records.length, 'Every original Han-text sớ must have a unique stable ID');
for (const record of hanSowLibrary.records) {
  assert.equal(record.record_type, 'minh_triet_new_han_composition', 'New texts must never be mislabeled as historical witnesses');

  assert.equal(record.rights_status, 'project_original_pending_rights_review', 'Original authorship does not bypass rights and editorial review');
  assert.deepEqual(record.witness_ids, [], 'New compositions must not invent historical witnesses');
  assert.equal(record.version, '1.0.0');
  assert.equal(record.printable, false);
  assert.equal(record.public_allowed, false);
  assert.equal(record.text_layers.approved_han_print_text.value, null, 'No unreviewed draft may be an approved print layer');
  assert.equal(record.reviewers.founder_approval, false, 'AI must not approve its own output');

  assert.match(record.draft_han_text, /[\u3400-\u9FFF]/u, 'Every sớ body must contain Han characters');
  assert.doesNotMatch(record.text_han, /[A-Za-zÀ-ỹ]/u, 'The sớ body must not contain Latin or Quốc ngữ characters');
  assert.ok(record.meaning_translation_vi && record.text_layers.han_viet_reading.status === 'awaiting_han_nom_specialist', 'Internal translation and reading review must remain separate from the sớ body');
  assert.equal(record.fields.length, record.field_map.length, 'Each form field must have one Han label and mapping');
  const placeholders = [...record.text_han.matchAll(/【([^】]+)】/gu)].map(match => match[1]).sort();
  const mapped = record.field_map.map(field => field.han_label).sort();
  assert.deepEqual(mapped, placeholders, 'Every Han placeholder must map to exactly one input field and no unused field may remain');
  assert.ok(record.field_map.every(field => field.required && field.max_length > 0), 'Every mapped field must have explicit validation limits');
  assert.notEqual(record.review_status, 'founder_approved', 'AI-authored text must not bypass specialist and Founder review');
}

console.log('PASS: sớ workshop scripts, CSV household import, reusable household memory, and AES-GCM vault round-trip tests.');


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
