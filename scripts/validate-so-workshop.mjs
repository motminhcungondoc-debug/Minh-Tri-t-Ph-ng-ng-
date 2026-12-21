import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile('minh-triet-phuong-dong/khoa-nghi-so-sach.html', 'utf8');
const publicWorkshop = await readFile('public-site/xuong-so/index.html', 'utf8');
const internalApp = await readFile('minh-triet-phuong-dong/index.html', 'utf8');
const internalAppJs = await readFile('minh-triet-phuong-dong/app.js', 'utf8');
const assistant = await readFile('minh-triet-phuong-dong/tro-ly.html', 'utf8');
const ritualCatalogue = JSON.parse(await readFile('data/catalog/ritual-collections.json', 'utf8'));
const hanSowLibrary = JSON.parse(await readFile('data/content/minh-triet-new-han-so-v1.json', 'utf8'));
const transcriptionWorklist = JSON.parse(await readFile('data/content/han-nom-transcriptions/so-transcription-worklist-v1.json', 'utf8'));
const ritualMatrix = JSON.parse(await readFile('data/content/ritual/buddhist-ritual-comparison-matrix-v1.json', 'utf8'));

assert.match(html, /id="soHanLibrarySelect"/, 'The internal workshop must expose the Minh Triết Han-text library');
assert.match(html, /id="soLoadHanTemplate"/, 'A user must explicitly load a selected Han template');
assert.match(html, /id="soTemplateFields"/, 'Each Han document must render its own field set');
assert.match(html, /function loadHanLibrary\(\)/, 'The Han document library loader must exist');
assert.match(html, /function prepareHanDraft\(d\)/, 'Template substitution must pass through strict Han-only validation');
assert.match(html, /data-mt-han-field/, 'Template-specific input fields must be data-bound');
assert.match(html, /Mở Trợ lý Hán văn/, 'The workshop must link to the internal Han-text assistant');
assert.match(html, /href="\.\/tro-ly\.html\?module=han_nom&amp;task=draft_new_han_text"/, 'The Han-text assistant deep link must use the Han/Nom task');

for (const family of ['so','diep','trang','bieu','cao','trat']) {
  assert.match(html, new RegExp('value="' + family + '"'), 'The editor must offer the ' + family + ' document family');
}
for (const fieldId of ['soContent','soNormalizedText','soHanText','soReading','soLiteralTranslation','soTranslation','soCommentary','soVariantApparatus']) {
  assert.match(html, new RegExp('id="' + fieldId + '"'), 'The Hán-Nôm editorial layer ' + fieldId + ' must exist');
}
assert.match(html, /Mã witness nội bộ; không nhập URL/, 'Source metadata must use internal witness IDs, not pasted links');
assert.match(html, /function makeSowPages\(d,layer\)/, 'The reader must separate Han text, witness, normalization, reading, translation and commentary layers');
assert.match(html, /function sheetMarkup\(d,p,index,total\)/, 'Print preview must use a dedicated Han-only sheet renderer');
assert.match(html, /esc\(p\.title\|\|'謹文'\)/, 'The printed title must match the selected document family/template');
assert.match(html, /function canPrintHanSow\(d\)\{return false/u, 'Official printing must remain locked until server-side Founder authentication exists');
assert.match(html, /id="soPrint" type="button" disabled/u, 'Single-document printing must be disabled');
assert.match(html, /id="soPrintBatch" type="button" disabled/u, 'Batch printing must be disabled');
assert.doesNotMatch(html, /function textBody\(|soCsvTemplate|soCsvImport|function csvParse|var types=\[/u, 'The legacy Quốc ngữ body generator, CSV batch import and legacy title list must be removed');
assert.doesNotMatch(html, /https?:\/\//u, 'The app interface must not display or embed external source links');
assert.doesNotMatch(html, /source-register\.json|sourceData|Nom Foundation|VNPF SAT|Scribd|Việt Điển|Tạp chí Hán Nôm|Đại học Đồng Tháp/u, 'Source references must remain in internal research registers, not in the app UI');
assert.doesNotMatch(internalApp, /zalo\.me|0988559920|class="source-panel"|id="sourceList"|ncbi\.nlm|motivationalinterviewing|hannom\.vass|dazangjing|quangduc|commons\.wikimedia|research\/thien-mon/u, 'The main app must not expose source links or unverified Zalo destinations');
assert.doesNotMatch(internalAppJs, /zalo|gemini|chatgpt|copilot|deepseek|sourceList|sourceUrl|sourceData|rightsUrlByStatus|ritual-source-list/iu, 'The main app must not hand users to external AI providers or source-link rendering');
assert.match(internalApp, /href="\.\/tro-ly\.html"/u, 'The existing navigation must lead to the internal AI assistant');
assert.match(assistant, /meta name="mt-ai-endpoint"/u, 'The assistant endpoint must be configurable without embedding credentials');
assert.match(assistant, /AI chưa được kích hoạt/u, 'The assistant must not pretend to be live before endpoint configuration');
assert.doesNotMatch(assistant, /zalo\.me|0988559920|answers=\[|function reply\(/iu, 'The assistant must not contain fake scripted replies or unverified Zalo');
assert.doesNotMatch(assistant, /https?:\/\//u, 'The internal assistant must not expose external source links');
assert.doesNotMatch(publicWorkshop, /LỜI TRÌNH BÀY|Kính dâng trước án|Bản mẫu phổ thông|CÚI XIN CHỨNG GIÁM/u, 'The public workshop must not render a Quốc ngữ sớ body');
assert.doesNotMatch(publicWorkshop, /https?:\/\//u, 'The public workshop must not expose external source links');
assert.match(publicWorkshop, /漢|Hán văn|Hán Nôm/u, 'The public workshop must identify the Han/Nom-only mode');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]).filter(source => source.trim());
for (const [index, source] of scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), 'inline script ' + (index + 1) + ' must parse');
}
const main = scripts.find(value => value.includes('function prepareHanDraft(d)'));
assert.ok(main, 'Main Hán-Nôm editor script must be present');

const helperStart = main.indexOf('function hasExternalSourceUrl(d){');
const helperEnd = main.indexOf('function renderHanTemplateFields', helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, 'URL and date validators must be extractable');
const helperFns = new Function(main.slice(helperStart, helperEnd) + '; return {hasExternalSourceUrl,formatHanDate};')();
assert.equal(helperFns.hasExternalSourceUrl({sourceId:'SRC-MT-001',source:'Bản chứng nội bộ'}), false);
assert.equal(helperFns.hasExternalSourceUrl({sourceId:'https://example.invalid/page',source:''}), true);
assert.equal(helperFns.formatHanDate('2026-12-21'), '2026年12月21日');

const hanGateStart = main.indexOf('function isHanSowText(value){');
const hanGateEnd = main.indexOf('function canPrintHanSow(d){', hanGateStart);
assert.ok(hanGateStart >= 0 && hanGateEnd > hanGateStart, 'Han/Nom text validator must be extractable');
const hanTextCheck = new Function(main.slice(hanGateStart, hanGateEnd) + '; return isHanSowText;')();
const printStart = main.indexOf('function canPrintHanSow(d){');
const printEnd = main.indexOf('function makeSowPages(d,layer){', printStart);
const printCheck = new Function(main.slice(printStart, printEnd) + '; return canPrintHanSow;')();
assert.equal(hanTextCheck('謹疏\n伏願慈悲鑒察。'), true);
assert.equal(hanTextCheck('Kính dâng Tam Bảo, cúi xin chứng giám.'), false);
assert.equal(hanTextCheck('謹疏 MINH TRIẾT'), false);
assert.equal(hanTextCheck(''), false);
assert.equal(printCheck({content:'謹疏',editor:'Reviewer',ritualReviewer:'Reviewer',reviewStatus:'founder_approved',rights:'project_original'}), false);

const prepareStart = main.indexOf('function prepareHanDraft(d){');
const prepareEnd = main.indexOf('\nvar hanLibrary=', prepareStart);
assert.ok(prepareStart >= 0 && prepareEnd > prepareStart, 'Han template renderer must be extractable');
const prepareHanDraft = new Function('hanLibrary','hasExternalSourceUrl','formatHanDate','isHanSowText',main.slice(prepareStart, prepareEnd) + '; return prepareHanDraft;')(
  {records:hanSowLibrary.records}, helperFns.hasExternalSourceUrl, helperFns.formatHanDate, hanTextCheck
);
const firstRecord = hanSowLibrary.records[0];
const validValues = Object.fromEntries(firstRecord.field_map.map(field => [field.key, field.input_type === 'date' ? '2026-12-21' : '明哲']));
const validDraft = prepareHanDraft({
  templateId:firstRecord.record_id, templateFieldValues:validValues, content:firstRecord.draft_han_text,
  sourceId:firstRecord.record_id, source:'Tác phẩm mới Minh Triết; chưa thẩm định.', type:firstRecord.document_family
});
assert.equal(validDraft.ok, true, 'A fully completed Han-only template must render');
assert.match(validDraft.draft.renderedContent, /2026年12月21日/u);
assert.doesNotMatch(validDraft.draft.renderedContent, /【[^】]+】|[A-Za-zÀ-ỹ]/u);
const badValues = {...validValues,[firstRecord.field_map[0].key]:'Nguyen Van A'};
assert.equal(prepareHanDraft({templateId:firstRecord.record_id,templateFieldValues:badValues,content:firstRecord.draft_han_text,sourceId:firstRecord.record_id,source:'',type:firstRecord.document_family}).ok,false,'Latin/Quốc ngữ field values must be rejected');
const missingValues = {...validValues,[firstRecord.field_map[0].key]:''};
assert.equal(prepareHanDraft({templateId:firstRecord.record_id,templateFieldValues:missingValues,content:firstRecord.draft_han_text,sourceId:firstRecord.record_id,source:'',type:firstRecord.document_family}).ok,false,'Missing required fields must be rejected');
assert.equal(prepareHanDraft({templateId:'',templateFieldValues:{},content:'Kính dâng Tam Bảo',sourceId:'',source:'',type:'so'}).ok,false,'Manual Quốc ngữ body must be rejected');
assert.equal(prepareHanDraft({templateId:'',templateFieldValues:{},content:'謹疏',sourceId:'https://example.invalid',source:'',type:'so'}).ok,false,'External source URLs must be rejected');

assert.equal(hanSowLibrary.records.length, 24, 'The six-family Minh Triết Hán document library must contain 24 original compositions');
assert.equal(hanSowLibrary.public_allowed, false, 'Unreviewed original Han compositions must not be published');
assert.deepEqual(hanSowLibrary.summary.by_family,{so:8,diep:4,trang:3,bieu:3,cao:3,trat:3});
assert.equal(new Set(hanSowLibrary.records.map(record => record.record_id)).size, hanSowLibrary.records.length, 'Every original Han document must have a unique stable ID');
for (const record of hanSowLibrary.records) {
  assert.equal(record.record_type, 'minh_triet_new_han_composition');
  assert.ok(['so','diep','trang','bieu','cao','trat'].includes(record.document_family));
  assert.equal(record.rights_status, 'project_original_pending_rights_review');
  assert.deepEqual(record.witness_ids, []);
  assert.equal(record.version, '1.0.0');
  assert.equal(record.printable, false);
  assert.equal(record.public_allowed, false);
  assert.equal(record.text_layers.approved_han_print_text.value, null);
  assert.equal(record.reviewers.founder_approval, false);
  assert.match(record.draft_han_text, /[\u3400-\u9FFF]/u);
  assert.doesNotMatch(record.draft_han_text, /[A-Za-zÀ-ỹ]/u);
  assert.ok(record.meaning_translation_vi && record.text_layers.han_viet_reading.status === 'awaiting_han_nom_specialist');
  assert.equal(record.fields.length, record.field_map.length);
  const placeholders = [...record.draft_han_text.matchAll(/【([^】]+)】/gu)].map(match => match[1]).sort();
  const mapped = record.field_map.map(field => field.han_label).sort();
  assert.deepEqual(mapped, placeholders, 'Every Han placeholder must map to exactly one input field');
  assert.ok(record.field_map.every(field => field.required && field.max_length > 0));
}
assert.equal(transcriptionWorklist.title_records.length,181);
assert.equal(transcriptionWorklist.witnesses.length,21);
assert.equal(transcriptionWorklist.ritual_evidence_entries.length,50);
assert.equal(transcriptionWorklist.summary.source_records,65);
assert.equal(transcriptionWorklist.summary.transcribed_records,0);
assert.equal(transcriptionWorklist.summary.publication_eligible,0);
assert.ok(transcriptionWorklist.title_records.every(item => item.public_allowed === false && item.print_allowed === false));
assert.ok(transcriptionWorklist.ritual_evidence_entries.every(item => item.witness_ids.length === 0 && item.transcription_status === 'not_started'));
assert.ok(transcriptionWorklist.witnesses.every(item => item.diplomatic_transcription_status === 'not_started' && item.text_rights_status === 'review_required'));
assert.equal(ritualMatrix.collections.length,17);
assert.equal(ritualMatrix.summary.verified_full_texts,0);
assert.equal(ritualMatrix.summary.reviewed_sequences,0);
assert.equal(ritualMatrix.summary.publication_eligible,0);
assert.ok(ritualMatrix.collections.every(item => item.public_allowed === false && item.print_allowed === false && item.witness_ids.length === 0));
for (const id of ['RIT-CAO-LINH-TPTHN-001','RIT-TPTHN-001','RIT-CUNG-NGO-BAC-001','RIT-UY-NGHI-TIEN-MON-001','RIT-DAN-MONG-SON-001','RIT-SO-MONG-SON-001','RIT-CAO-LINH-KHOA-CUNG-052']) {
  assert.ok(ritualCatalogue.collections.some(item => item.id === id), 'Research catalogue must preserve ' + id);
}
assert.match(html, /Đàn Mông Sơn · Sớ Mông Sơn · Khoa nghi liên quan/u, 'Mong Son must remain distinct from unrelated traditions');

const vaultStart = main.indexOf('function bytesToBase64(bytes){');
const vaultEnd = main.indexOf('$("soSyncExport").onclick', vaultStart);
assert.ok(vaultStart >= 0 && vaultEnd > vaultStart, 'Encrypted local backup helpers must be extractable');
const vaultHelpers = new Function(main.slice(vaultStart, vaultEnd) + '; return {mergeById,deriveVaultKey,bytesToBase64,base64ToBytes};')();
const merged = vaultHelpers.mergeById(
  [{id:'draft-1',updatedAt:'2026-12-10T00:00:00Z',content:'謹疏'},{id:'draft-2',content:'牒文'}],
  [{id:'draft-1',updatedAt:'2026-12-11T00:00:00Z',content:'新疏'},{id:'draft-2',content:'舊牒'},{id:'draft-3',content:'新文'}]
);
assert.equal(merged.items.length,3);
assert.equal(merged.items.find(x=>x.id==='draft-1').content,'新疏');
assert.equal(merged.items.find(x=>x.id==='draft-2').content,'牒文');
assert.equal(merged.added,1);
assert.equal(merged.updated,1);
assert.equal(merged.kept,1);

console.log('PASS: 24 Han-only Minh Triết documents, six families, Hán-Nôm layers, strict field validation, internal-only evidence, locked printing and encrypted local backup.');
