(function (root) {
  "use strict";

  const REQUIRED_FIELDS = [
    "id", "index", "title", "operational_definition", "knowledge_type",
    "provenance", "review_status", "reflection_prompt", "counter_reading",
    "interpretation_limits"
  ];
  const TOP_LEVEL_FIELDS = new Set(REQUIRED_FIELDS);
  const PROVENANCE_FIELDS = new Set(["source_type", "citation_key", "rights_status"]);
  const ENUMS = {
    knowledge_type: ["canonical_buddhist_term", "project_authored_reflection", "east_west_dialogue_note"],
    source_type: ["primary_canon", "academic_reference", "original_project_synthesis"],
    rights_status: ["public_domain", "cc_by", "project_owned", "needs_audit"],
    review_status: ["unverified", "draft_reviewed", "scholar_audited"]
  };
  const ID_PATTERN = /^PSH-(00[1-9]|0[1-9][0-9]|10[0-8])$/;
  const CITATION_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]*$/;

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function hasText(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function validateRegistryEntry(entry, options) {
    const opts = options || {};
    const errors = [];
    const warnings = [];

    if (!isRecord(entry)) {
      return { valid: false, errors: ["ENTRY_NOT_OBJECT"], warnings };
    }

    for (const field of REQUIRED_FIELDS) {
      if (!Object.prototype.hasOwnProperty.call(entry, field) ||
          (typeof entry[field] === "string" && !entry[field].trim()) ||
          entry[field] === null || entry[field] === undefined) {
        errors.push("MISSING_OR_EMPTY_" + field.toUpperCase());
      }
    }

    for (const field of Object.keys(entry)) {
      if (!TOP_LEVEL_FIELDS.has(field)) errors.push("UNDECLARED_FIELD_" + field);
    }

    if (typeof entry.id !== "string" || !ID_PATTERN.test(entry.id)) {
      errors.push("INVALID_ID_FORMAT");
    }
    if (!Number.isInteger(entry.index) || entry.index < 1 || entry.index > 108) {
      errors.push("INVALID_INDEX_RANGE");
    }
    if (typeof entry.id === "string" && ID_PATTERN.test(entry.id) &&
        Number(entry.id.slice(4)) !== entry.index) {
      errors.push("ID_INDEX_MISMATCH");
    }

    for (const field of ["title", "operational_definition", "reflection_prompt", "counter_reading", "interpretation_limits"]) {
      if (entry[field] !== undefined && !hasText(entry[field])) {
        errors.push("INVALID_TEXT_" + field.toUpperCase());
      }
    }

    if (!ENUMS.knowledge_type.includes(entry.knowledge_type)) errors.push("INVALID_KNOWLEDGE_TYPE");
    if (!ENUMS.review_status.includes(entry.review_status)) errors.push("INVALID_REVIEW_STATUS");

    const provenance = entry.provenance;
    if (!isRecord(provenance)) {
      errors.push("INVALID_PROVENANCE_OBJECT");
    } else {
      for (const key of Object.keys(provenance)) {
        if (!PROVENANCE_FIELDS.has(key)) errors.push("UNDECLARED_PROVENANCE_FIELD_" + key);
      }
      for (const field of PROVENANCE_FIELDS) {
        if (!Object.prototype.hasOwnProperty.call(provenance, field) || !hasText(provenance[field])) {
          errors.push("MISSING_OR_EMPTY_PROVENANCE_" + field.toUpperCase());
        }
      }
      if (!ENUMS.source_type.includes(provenance.source_type)) errors.push("INVALID_SOURCE_TYPE");
      if (!ENUMS.rights_status.includes(provenance.rights_status)) errors.push("INVALID_RIGHTS_STATUS");
      if (hasText(provenance.citation_key) && !CITATION_PATTERN.test(provenance.citation_key)) {
        errors.push("INVALID_CITATION_KEY_FORMAT");
      }

      if (entry.knowledge_type === "canonical_buddhist_term" &&
          !["primary_canon", "academic_reference"].includes(provenance.source_type)) {
        errors.push("CANONICAL_TERM_REQUIRES_CANONICAL_OR_ACADEMIC_SOURCE");
      }
      if (entry.knowledge_type === "project_authored_reflection" &&
          provenance.source_type !== "original_project_synthesis") {
        errors.push("PROJECT_REFLECTION_REQUIRES_ORIGINAL_PROJECT_SOURCE");
      }

      if (Array.isArray(opts.sourceRecords)) {
        const source = opts.sourceRecords.find(item => item && item.id === provenance.citation_key);
        if (!source) errors.push("CITATION_KEY_NOT_RESOLVED");
        else {
          if (opts.requireRightsEvidence && !hasText(source.rights_evidence)) {
            errors.push("SOURCE_RIGHTS_EVIDENCE_MISSING");
          }
          if (opts.requireStableLocator && !hasText(source.stable_locator || source.locator)) {
            errors.push("SOURCE_STABLE_LOCATOR_MISSING");
          }
        }
      } else if (opts.requireEvidence) {
        errors.push("SOURCE_RECORDS_REQUIRED_FOR_EVIDENCE_VALIDATION");
      } else {
        warnings.push("CITATION_RESOLUTION_NOT_CHECKED");
      }

      if (entry.review_status === "scholar_audited") {
        const ledger = Array.isArray(opts.reviewLedger) ? opts.reviewLedger : null;
        const audit = ledger && ledger.find(item => item && item.entry_id === entry.id &&
          hasText(item.reviewer_name) && hasText(item.reviewer_qualification) &&
          hasText(item.audit_record));
        if (!audit) {
          if (opts.requireEvidence) errors.push("SCHOLAR_AUDIT_RECORD_NOT_RESOLVED");
          else warnings.push("SCHOLAR_AUDIT_RECORD_NOT_CHECKED");
        }
      }
      if (provenance.rights_status === "public_domain" && !opts.requireRightsEvidence) {
        warnings.push("PUBLIC_DOMAIN_RIGHTS_EVIDENCE_NOT_CHECKED");
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  function validateRegistryList(registryList, options) {
    const opts = options || {};
    if (!Array.isArray(registryList)) {
      return { valid: false, errors: ["REGISTRY_NOT_ARRAY"], entryErrors: [], count: 0 };
    }

    const errors = [];
    const entryErrors = [];
    const seenIds = new Set();
    const seenIndexes = new Set();

    registryList.forEach((entry, position) => {
      const result = validateRegistryEntry(entry, opts);
      if (!result.valid) entryErrors.push({ position, id: entry && entry.id || null, errors: result.errors });
      if (entry && typeof entry.id === "string") {
        if (seenIds.has(entry.id)) errors.push("DUPLICATE_ID_" + entry.id);
        seenIds.add(entry.id);
      }
      if (entry && Number.isInteger(entry.index)) {
        if (seenIndexes.has(entry.index)) errors.push("DUPLICATE_INDEX_" + entry.index);
        seenIndexes.add(entry.index);
      }
    });

    if (opts.requireComplete === true && registryList.length !== 108) {
      errors.push("REGISTRY_MUST_CONTAIN_EXACTLY_108_ENTRIES");
    }
    if (opts.requireComplete === true) {
      for (let index = 1; index <= 108; index += 1) {
        if (!seenIndexes.has(index)) errors.push("MISSING_INDEX_" + index);
      }
    }
    return { valid: errors.length === 0 && entryErrors.length === 0, errors, entryErrors, count: registryList.length };
  }

  function deepFreezeJson(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      Object.keys(value).forEach(key => deepFreezeJson(value[key]));
      Object.freeze(value);
    }
    return value;
  }

  function getReflectionEntryById(registryList, entryId, options) {
    if (!Array.isArray(registryList)) {
      return { ok: false, error: "REGISTRY_NOT_ARRAY", entry: null };
    }
    const found = registryList.find(item => item && item.id === entryId);
    if (!found) return { ok: false, error: "ENTRY_NOT_FOUND", entry: null };

    const validation = validateRegistryEntry(found, options);
    if (!validation.valid) {
      return { ok: false, error: "ENTRY_INVALID_SCHEMA_OR_EVIDENCE", errors: validation.errors, entry: null };
    }

    const copy = JSON.parse(JSON.stringify(found));
    return { ok: true, error: null, warnings: validation.warnings, entry: deepFreezeJson(copy) };
  }

  const contract = Object.freeze({
    requiredFields: Object.freeze(REQUIRED_FIELDS.slice()),
    enums: Object.freeze(Object.fromEntries(Object.entries(ENUMS).map(([key, values]) => [key, Object.freeze(values.slice())]))),
    provenanceFields: Object.freeze(Array.from(PROVENANCE_FIELDS))
  });
  const api = Object.freeze({ contract, validateRegistryEntry, validateRegistryList, getReflectionEntryById });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MinhTrietPhatSoHoc108Registry = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
