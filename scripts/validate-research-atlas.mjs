import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const register = await readJson('preview-site/data/source-register.json');
const atlas = await readJson('preview-site/data/research-witness-register.json');
const schema = await readJson('preview-site/data/schemas/research-witness-register.schema.json');
const sourceIds = new Set(register.sources.map(source => source.id));
const workIds = new Set();
const witnessIds = new Set();
const allowedRights = new Set([
  'catalogue_only',
  'permission_required',
  'research_only',
  'noncommercial_sharealike_default_item_check_required',
  'public_domain_item_verified',
  'open_license_item_verified',
  'permission_granted'
]);

assert.equal(atlas.schema_version, '0.1.0');
assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
assert.ok(schema.$defs?.record && schema.$defs?.witness, 'work and witness schema definitions required');
assert.ok(atlas.records.length >= 1, 'at least one research record required');

let witnessCount = 0;
for (const record of atlas.records) {
  assert.ok(record.work_id && !workIds.has(record.work_id), 'missing or duplicate work_id: ' + record.work_id);
  workIds.add(record.work_id);
  assert.ok(Array.isArray(record.source_ids) && record.source_ids.length > 0, record.work_id + ': source_ids required');
  for (const id of record.source_ids) assert.ok(sourceIds.has(id), record.work_id + ': unresolved source_id ' + id);
  assert.ok(['han', 'nom', 'mixed', 'other', 'unknown'].includes(record.script), record.work_id + ': invalid script');
  assert.ok(['verified', 'probable', 'disputed', 'unknown'].includes(record.tradition_status), record.work_id + ': invalid tradition_status');
  assert.ok(Array.isArray(record.witnesses), record.work_id + ': witnesses must be an array');

  for (const witness of record.witnesses) {
    witnessCount++;
    assert.ok(witness.witness_id && !witnessIds.has(witness.witness_id), 'missing or duplicate witness_id');
    witnessIds.add(witness.witness_id);
    assert.ok(witness.repository && witness.shelfmark, witness.witness_id + ': repository and shelfmark required');
    assert.ok(/^https:\/\//i.test(witness.catalogue_url), witness.witness_id + ': catalogue URL must be HTTPS');
    assert.ok(allowedRights.has(witness.rights.status), witness.witness_id + ': rights status required');
    assert.ok(Array.isArray(witness.rights.permitted_uses) && Array.isArray(witness.rights.prohibited_uses), witness.witness_id + ': rights use lists required');
    assert.ok(/^https:\/\//i.test(witness.rights.evidence_url), witness.witness_id + ': rights evidence URL required');
    assert.equal(witness.rights.reviewed_on.length, 10, witness.witness_id + ': reviewed_on must be YYYY-MM-DD');
    if (witness.rights.status === 'permission_granted') {
      assert.ok(witness.rights.permission_reference, witness.witness_id + ': permission evidence reference required');
    }
    assert.equal(witness.digital_surrogate.local_image_in_repository, false, witness.witness_id + ': do not import an uncleared scan into the repository');
    for (const url of [witness.digital_surrogate.viewer_url, witness.digital_surrogate.manifest_url]) {
      if (url) assert.ok(/^https:\/\//i.test(url), witness.witness_id + ': external viewer/manifest URL must be HTTPS');
    }
    if (['catalogue_only', 'permission_required', 'research_only'].includes(witness.rights.status)) {
      assert.ok(witness.rights.prohibited_uses.length > 0, witness.witness_id + ': restricted rights must declare prohibited uses');
    }
  }
}
console.log('PASS research witness register: ' + workIds.size + ' works/collections, ' + witnessCount + ' witnesses, ' + sourceIds.size + ' source IDs; rights evidence and no-local-scan rules checked.');
