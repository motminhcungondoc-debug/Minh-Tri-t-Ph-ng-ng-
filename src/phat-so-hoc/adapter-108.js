(function (root) {
  "use strict";
  const REQUIRED_ENTRY_FIELDS = Object.freeze([
    "id", "title", "operational_definition", "content_type",
    "provenance", "rights_status", "interpretation",
    "counter_reading", "limits", "review_status"
  ]);
  function getCoreEngine() {
    if (typeof require === "function") return require("./engine.js");
    if (root && root.MinhTrietPhatSoHoc) return root.MinhTrietPhatSoHoc;
    throw new Error("Khong tim thay MinhTrietPhatSoHoc engine v0.2.0.");
  }
  function normalizeBirthHour(rawHour) {
    if (rawHour === undefined || rawHour === null || rawHour === "" || rawHour === "unknown") return null;
    const parsed = Number(rawHour);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 23) {
      throw new RangeError("Gio sinh phai la so nguyen tu 0 den 23 hoac de trong.");
    }
    return parsed;
  }
  function validateRegistryEntry(entry) {
    if (!entry || typeof entry !== "object") {
      return { valid: false, reason: "invalid_object", missingFields: REQUIRED_ENTRY_FIELDS.slice() };
    }
    const idValid = typeof entry.id === "string" && /^PSH-(00[1-9]|0[1-9]\d|10[0-8])$/.test(entry.id);
    const missingFields = REQUIRED_ENTRY_FIELDS.filter(function (f) {
      const v = entry[f];
      return v === undefined || v === null || String(v).trim() === "";
    });
    if (!idValid) return { valid: false, reason: "invalid_id_range", missingFields: missingFields };
    if (missingFields.length > 0) return { valid: false, reason: "missing_required_metadata", missingFields: missingFields };
    if (entry.review_status !== "approved") return { valid: false, reason: "not_approved", missingFields: [] };
    return { valid: true, reason: "ok", missingFields: [] };
  }
  function buildPhatSoHoc108Proposal(input, options) {
    const payload = input && typeof input === "object" ? input : {};
    const opts = options && typeof options === "object" ? options : {};
    const engine = opts.engine || getCoreEngine();
    const normalizedHour = normalizeBirthHour(payload.birthHour);
    const coreReport = engine.buildReport(payload.birthDate, payload.reflectionAnswers || {});
    const registry = Array.isArray(opts.registry) ? opts.registry : [];
    let entryRecord = {
      status: "not_selected", entry: null,
      notice: "Chua chon muc 108; khong tu suy dien trang thai 108 tu ngay/gio sinh."
    };
    if (payload.entryId) {
      const found = registry.find(function (item) { return item && item.id === payload.entryId; });
      const check = validateRegistryEntry(found);
      if (check.valid) {
        entryRecord = {
          status: "verified_entry", entry: Object.assign({}, found),
          notice: "Noi dung chiem nghiem thuoc du an Minh Triet Phuong Dong."
        };
      } else {
        entryRecord = {
          status: "unverified_or_incomplete", entry: null,
          reason: found ? check.reason : "entry_not_found",
          missingFields: check.missingFields,
          notice: "Muc 108 chua du ho so nguon goc/kiem duyet."
        };
      }
    }
    return {
      adapter_version: "0.1.0-draft",
      core_engine_version: coreReport.method_version,
      privacy_minimized: true,
      birth_hour: normalizedHour,
      birth_hour_status: normalizedHour === null ? "unknown" : "provided",
      core_report: coreReport,
      reflection_108: entryRecord,
      no_clinical_diagnosis: true,
      no_prediction: true
    };
  }
  const api = { REQUIRED_ENTRY_FIELDS: REQUIRED_ENTRY_FIELDS, normalizeBirthHour: normalizeBirthHour, validateRegistryEntry: validateRegistryEntry, buildPhatSoHoc108Proposal: buildPhatSoHoc108Proposal };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MinhTrietPhatSoHoc108Adapter = api;
})(typeof globalThis !== "undefined" ? globalThis : this);