"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const registry = require("../../src/phat-so-hoc/registry-108-adapter.js");
const engine = require("../../src/phat-so-hoc/engine.js");
const geminiAdapter = require("../../src/phat-so-hoc/gemini-adapter.js");

function makeEntry(index, overrides) {
  return {
    id: "PSH-" + String(index).padStart(3, "0"),
    index,
    title: "Mục quán chiếu " + index,
    operational_definition: "Định nghĩa vận hành có thể quan sát và phân biệt.",
    knowledge_type: "project_authored_reflection",
    provenance: {
      source_type: "original_project_synthesis",
      citation_key: "PROJECT-REFLECTION-" + String(index).padStart(3, "0"),
      rights_status: "project_owned"
    },
    review_status: "unverified",
    reflection_prompt: "Câu hỏi giúp người đọc tự xem xét một tình huống cụ thể.",
    counter_reading: "Cách hiểu khác có thể hợp lý trong bối cảnh hoặc dữ kiện khác.",
    interpretation_limits: "Chỉ gợi mở tự phản tư; không chẩn đoán hoặc dự báo."
  , ...(overrides || {}) };
}


test("adapter contract stays synchronized with the committed JSON Schema", () => {
  const schemaPath = path.join(__dirname, "../../data/phat-so-hoc/schemas/registry-item.schema.json");
  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  assert.deepEqual(registry.contract.requiredFields, schema.required);
  assert.deepEqual(registry.contract.enums.knowledge_type, schema.properties.knowledge_type.enum);
  assert.deepEqual(registry.contract.enums.review_status, schema.properties.review_status.enum);
  assert.deepEqual(registry.contract.enums.source_type, schema.properties.provenance.properties.source_type.enum);
  assert.deepEqual(registry.contract.enums.rights_status, schema.properties.provenance.properties.rights_status.enum);
  assert.deepEqual(registry.contract.provenanceFields.slice().sort(), Object.keys(schema.properties.provenance.properties).sort());
});

test("accepts an entry matching the Founder-approved schema contract", () => {
  const result = registry.validateRegistryEntry(makeEntry(1));
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test("rejects missing fields, extra fields and malformed provenance", () => {
  const missing = makeEntry(1);
  delete missing.counter_reading;
  assert.ok(registry.validateRegistryEntry(missing).errors.includes("MISSING_OR_EMPTY_COUNTER_READING"));

  const extra = makeEntry(1, { unapproved_field: "drift" });
  assert.ok(registry.validateRegistryEntry(extra).errors.includes("UNDECLARED_FIELD_unapproved_field"));

  const malformed = makeEntry(1, { provenance: "invented source" });
  assert.ok(registry.validateRegistryEntry(malformed).errors.includes("INVALID_PROVENANCE_OBJECT"));
});

test("enforces PSH-001..108 identifier and matching numeric index", () => {
  assert.ok(registry.validateRegistryEntry(makeEntry(108)).valid);
  assert.ok(registry.validateRegistryEntry(makeEntry(109)).errors.includes("INVALID_ID_FORMAT"));
  assert.ok(registry.validateRegistryEntry(makeEntry(2, { id: "PSH-001" })).errors.includes("ID_INDEX_MISMATCH"));
  assert.ok(registry.validateRegistryEntry(makeEntry(1, { index: 0 })).errors.includes("INVALID_INDEX_RANGE"));
});

test("enforces knowledge-type and provenance compatibility", () => {
  const canonical = makeEntry(1, {
    knowledge_type: "canonical_buddhist_term",
    provenance: { source_type: "original_project_synthesis", citation_key: "SRC-1", rights_status: "needs_audit" }
  });
  assert.ok(registry.validateRegistryEntry(canonical).errors.includes("CANONICAL_TERM_REQUIRES_CANONICAL_OR_ACADEMIC_SOURCE"));

  const project = makeEntry(1, {
    knowledge_type: "project_authored_reflection",
    provenance: { source_type: "academic_reference", citation_key: "SRC-1", rights_status: "needs_audit" }
  });
  assert.ok(registry.validateRegistryEntry(project).errors.includes("PROJECT_REFLECTION_REQUIRES_ORIGINAL_PROJECT_SOURCE"));
});

test("evidence mode requires resolvable source records and a real audit record", () => {
  const entry = makeEntry(1, {
    knowledge_type: "canonical_buddhist_term",
    provenance: { source_type: "primary_canon", citation_key: "SRC-SN56.11", rights_status: "needs_audit" },
    review_status: "scholar_audited"
  });
  const noEvidence = registry.validateRegistryEntry(entry, { requireEvidence: true, sourceRecords: [], reviewLedger: [] });
  assert.ok(noEvidence.errors.includes("CITATION_KEY_NOT_RESOLVED"));
  assert.ok(noEvidence.errors.includes("SCHOLAR_AUDIT_RECORD_NOT_RESOLVED"));

  const withEvidence = registry.validateRegistryEntry(entry, {
    requireEvidence: true,
    sourceRecords: [{ id: "SRC-SN56.11", stable_locator: "SN 56.11", rights_evidence: "Edition and rights reviewed." }],
    requireStableLocator: true,
    requireRightsEvidence: true,
    reviewLedger: [{ entry_id: entry.id, reviewer_name: "Reviewer A", reviewer_qualification: "Qualified Buddhist studies reviewer", audit_record: "AUDIT-001" }]
  });
  assert.equal(withEvidence.valid, true);
});

test("complete registry gate detects duplicates, missing indexes and non-108 counts", () => {
  const partial = [makeEntry(1), makeEntry(2), makeEntry(2)];
  const result = registry.validateRegistryList(partial, { requireComplete: true });
  assert.ok(result.errors.includes("REGISTRY_MUST_CONTAIN_EXACTLY_108_ENTRIES"));
  assert.ok(result.errors.includes("DUPLICATE_ID_PSH-002"));
  assert.ok(result.errors.includes("DUPLICATE_INDEX_2"));
  assert.ok(result.errors.includes("MISSING_INDEX_108"));
});

test("complete 108 unique entries pass structural registry gate", () => {
  const entries = Array.from({ length: 108 }, (_, index) => makeEntry(index + 1));
  const result = registry.validateRegistryList(entries, { requireComplete: true });
  assert.equal(result.valid, true);
  assert.equal(result.count, 108);
});

test("lookup returns a detached, deeply frozen copy and blocks invalid records", () => {
  const source = makeEntry(1);
  const ok = registry.getReflectionEntryById([source], "PSH-001");
  assert.equal(ok.ok, true);
  assert.notEqual(ok.entry, source);
  assert.equal(Object.isFrozen(ok.entry), true);
  assert.equal(Object.isFrozen(ok.entry.provenance), true);
  assert.throws(() => { ok.entry.provenance.citation_key = "CHANGED"; }, TypeError);

  const bad = registry.getReflectionEntryById([{ id: "PSH-001", title: "Incomplete" }], "PSH-001");
  assert.equal(bad.ok, false);
  assert.equal(bad.error, "ENTRY_INVALID_SCHEMA_OR_EVIDENCE");
});

test("existing calculation engine remains deterministic and independent from registry lookup", () => {
  const reportA = engine.buildReport("2000-02-29", {});
  const reportB = engine.buildReport("2000-02-29", {});
  assert.deepEqual(reportA, reportB);
  assert.equal(reportA.method_version, "0.2.0");
  assert.equal(reportA.no_prediction, true);
});

test("Gemini adapter preserves unknown birth hour and does not map birth date to a 108 entry", () => {
  const adapter = geminiAdapter.createAdapter(engine);
  const result = adapter.analyze({ birthDate: "2000-02-29", birthHour: "unknown" });
  assert.equal(result.birthHour, null);
  assert.equal(adapter.analyze({ birthDate: "2000-02-29", birthHour: "không rõ" }).birthHour, null);
  assert.equal(adapter.analyze({ birthDate: "2000-02-29", birthHour: "08:30" }).birthHour, "08:30");
  assert.equal(result.report.date_analysis.date, "2000-02-29");
  assert.equal(Object.prototype.hasOwnProperty.call(result, "registryEntry"), false);
  const noHour = adapter.analyze({ birthDate: "2000-02-29" });
  assert.equal(noHour.birthHour, null);
  assert.throws(() => adapter.analyze({ birthDate: "2001-02-29" }), /không hợp lệ/);
});
