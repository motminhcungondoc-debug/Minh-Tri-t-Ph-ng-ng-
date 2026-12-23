const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const psh = JSON.parse(fs.readFileSync("data/phat-so-hoc/schemas/registry-item.schema.json", "utf8"));
const hanNom = JSON.parse(fs.readFileSync("data/xuong-han-nom/schemas.json", "utf8"));
const registry = JSON.parse(fs.readFileSync("data/xuong-han-nom/seven-khoa-nghi-registry.json", "utf8"));

test("Phat So Hoc registry schema separates canon, project reflection and evidence limits", () => {
  assert.deepEqual(psh.properties.knowledge_type.enum, [
    "canonical_buddhist_term", "project_authored_reflection", "east_west_dialogue_note"
  ]);
  assert.ok(psh.required.includes("provenance"));
  assert.ok(psh.required.includes("interpretation_limits"));
  assert.ok(psh.properties.provenance.required.includes("rights_status"));
  assert.equal(psh.properties.review_status.enum.includes("scholar_audited"), true);
});

test("Han Nom schemas define text-unit, ritual-template and consent-based family-profile", () => {
  for (const name of ["text-unit", "ritual-template", "family-profile"]) {
    assert.equal(hanNom.$defs[name].type, "object");
  }
  assert.ok(hanNom.$defs["text-unit"].required.includes("vertical_cells"));
  assert.ok(hanNom.$defs["text-unit"].required.includes("layer_status"));
  assert.ok(hanNom.$defs["text-unit"].properties.provenance.required.includes("rights_status"));
  assert.ok(hanNom.$defs["ritual-template"].properties.sections.items.$ref.includes("text-unit"));
  assert.equal(hanNom.$defs["ritual-template"].properties.writing_direction.const, "vertical-rl");
  assert.equal(hanNom.$defs["family-profile"].properties.consent.const, true);
  assert.ok(hanNom.$defs["family-profile"].properties.members.items.properties.birth_date_solar);
});

test("seven ritual categories remain a draft taxonomy and never claim philology verification", () => {
  assert.equal(registry.khoa_nghi_list.length, 7);
  assert.equal(registry.verification_status, "unverified");
  assert.ok(registry.khoa_nghi_list.every(item => item.verification_status === "unverified"));
  assert.equal(new Set(registry.khoa_nghi_list.map(item => item.id)).size, 7);
});
