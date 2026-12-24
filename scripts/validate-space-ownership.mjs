import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';

const root = process.cwd();
const domains = JSON.parse(await readFile(resolve(root, 'data/catalog/knowledge-domains.json'), 'utf8'));
const registry = JSON.parse(await readFile(resolve(root, 'data/catalog/product-spaces.json'), 'utf8'));
assert.equal(registry.spaces.length, 10, 'Registry must define exactly ten product spaces.');
const spaceIds = registry.spaces.map(space => space.space_id);
assert.equal(new Set(spaceIds).size, 10, 'Space IDs must be unique.');
const domainIds = domains.domains.map(domain => domain.id);
assert.equal(new Set(domainIds).size, domainIds.length, 'Knowledge-domain IDs must be unique.');
const ownershipIds = registry.domain_ownership.map(item => item.domain_id);
assert.equal(new Set(ownershipIds).size, ownershipIds.length, 'Each domain must have exactly one canonical owner.');
assert.deepEqual([...ownershipIds].sort(), [...domainIds].sort(), 'Every catalogue domain must map to exactly one canonical owner.');
for (const item of registry.domain_ownership) assert.ok(spaceIds.includes(item.canonical_space_id), 'Unknown canonical space: ' + item.canonical_space_id);
for (const space of registry.spaces) {
  const owned = registry.domain_ownership.filter(item => item.canonical_space_id === space.space_id).map(item => item.domain_id).sort();
  assert.deepEqual([...(space.canonical_domain_ids || [])].sort(), owned, 'Space ownership list mismatch: ' + space.space_id);
}
const academy = registry.spaces.find(space => space.space_id === 'SPACE-10');
assert.equal(academy.route, '/hoc-vien/');
assert.equal(academy.existing_source, 'public-site/research/lo-trinh-hoc-tap.html');
assert.deepEqual(academy.canonical_domain_ids, [], 'Academy is a learning-delivery layer, not a second knowledge repository.');
console.log('Space ownership validation: PASS (10 spaces, ' + domainIds.length + ' domains, one canonical owner per domain).');
