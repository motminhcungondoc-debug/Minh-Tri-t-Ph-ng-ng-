import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const han = await readJson('preview-site/data/han-dictionary.json');
const nom = await readJson('preview-site/data/nom-dictionary.json');
const dictionarySchema = await readJson('preview-site/data/schemas/dictionary-entry.schema.json');
const textSchema = await readJson('preview-site/data/schemas/classical-text-record.schema.json');

function sourceMap(collection) {
  return new Map((collection.sources || []).map(source => [source.id, source]));
}
function validateCommon(entry, sources, label) {
  assert.equal(typeof entry.char, 'string', label + ': char must be a string');
  assert.ok(Array.from(entry.char).length === 1, label + ': each entry must contain exactly one Unicode code point');
  const expected = 'U+' + entry.char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
  assert.equal(entry.unicode, expected, label + ': Unicode code point does not match character');
  assert.ok(Array.isArray(entry.meanings) && entry.meanings.length > 0, label + ': meanings are required');
  assert.ok(Array.isArray(entry.source_ids) && entry.source_ids.length > 0, label + ': provenance source_ids are required');
  for (const id of entry.source_ids) assert.ok(sources.has(id), label + ': unresolved source_id ' + id);
}
const hanSources = sourceMap(han), nomSources = sourceMap(nom);
assert.equal(dictionarySchema.oneOf.length, 2, 'dictionary schema must distinguish Hán and Nôm');
assert.ok(textSchema.properties.witnesses && textSchema.properties.transcription && textSchema.properties.translation, 'text schema must preserve source witnesses and translation layers');
for (const entry of han.entries) {
  validateCommon(entry, hanSources, 'Hán ' + entry.char);
  assert.equal(entry.script, 'han', 'Hán entry script label missing');
  assert.ok(Array.isArray(entry.han_viet) && entry.han_viet.length > 0, 'Hán-Việt reading missing for ' + entry.char);
  if (entry.pinyin) assert.ok(Array.isArray(entry.pinyin), 'Pinyin must be an array for ' + entry.char);
}
for (const entry of nom.entries) {
  validateCommon(entry, nomSources, 'Nôm ' + entry.char);
  assert.equal(entry.script, 'nom', 'Nôm entry script label missing');
  assert.ok(Array.isArray(entry.readings) && entry.readings.length > 0, 'Vietnamese Nôm reading missing for ' + entry.char);
  assert.equal(Object.hasOwn(entry, 'pinyin'), false, 'Do not assign Mandarin Pinyin to Nôm-only entry ' + entry.char);
}
for (const [label, sources] of [['Hán', hanSources], ['Nôm', nomSources]]) {
  for (const source of sources.values()) {
    assert.ok(source.url && /^https?:\/\//i.test(source.url), label + ': source URL must use HTTP(S)');
  }
}
console.log('PASS: Hán/Nôm separation, Unicode code points, source references and text schemas validated.');
console.log('Hán entries: ' + han.entries.length + '; Nôm entries: ' + nom.entries.length);

const translationSample = await readJson('preview-site/data/translation-pipeline-sample.json');
const ritualDossier = await readJson('preview-site/data/ritual-monograph-thuy-luc.json');
const sourceRegister = await readJson('preview-site/data/source-register.json');
const sourceIds = new Set(sourceRegister.sources.map(source => source.id));
assert.equal(translationSample.script, 'han');
assert.ok(translationSample.source_text.text && translationSample.transcription.diplomatic);
assert.ok(translationSample.readings.han_viet.length && translationSample.readings.mandarin_pinyin.length);
assert.ok(translationSample.translation.literal && translationSample.translation.smooth);
assert.ok(translationSample.glossary.length && translationSample.provenance.length);
for (const id of translationSample.provenance.map(source => source.source_id)) assert.ok(sourceIds.has(id), 'unresolved translation source: ' + id);
for (const id of ritualDossier.source_ids) assert.ok(sourceIds.has(id), 'unresolved ritual source: ' + id);
assert.equal(translationSample.editorial_status, 'sample_requires_human_review');
assert.ok(!translationSample.readings.nom_readings || translationSample.readings.nom_readings === 'not_applicable');
assert.equal(ritualDossier.status, 'expanded_bibliographic_dossier_primary_witnesses_identified_full_text_collation_pending');
assert.ok(ritualDossier.evidence.length >= 2 && ritualDossier.source_ids.length >= 2);
assert.ok(ritualDossier.blocked_items.length >= 1);
assert.ok(ritualDossier.manuscript_register.length >= 7);
assert.ok(ritualDossier.source_ids.includes('SRC-VASS-THUY-LUC-CATALOG-001'));
const prayerLibrary = await readJson('preview-site/data/prayer-library.json');
assert.equal(Object.hasOwn(prayerLibrary.product, 'price_vnd'), false);\nassert.equal(prayerLibrary.product.payment_status, 'Chưa mở thanh toán; chưa nhận tiền.');
assert.equal(prayerLibrary.product.payment_status, 'Chưa mở thanh toán; chưa nhận tiền.');
assert.ok(prayerLibrary.prayers.length >= 3);
assert.ok(prayerLibrary.prayers.every(prayer => prayer.composition_status === 'original_contemporary_vietnamese_composition'));
assert.ok(prayerLibrary.prayers.every(prayer => prayer.text && prayer.review_status));
assert.ok(prayerLibrary.research_references.length >= 7);
for (const ref of prayerLibrary.research_references) assert.ok(sourceIds.has(ref.source_id), 'unresolved prayer research source: ' + ref.source_id);
console.log('PASS: Thuy Luc witness register and Vietnamese prayer editorial package validated.');
console.log('PASS: end-to-end Hán translation sample and evidence-bounded ritual research dossier validated.');
