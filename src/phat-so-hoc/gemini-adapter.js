(function (root) {
  "use strict";
  const ADAPTER_VERSION = "1.1.0";
  const REQUIRED_ENGINE_VERSION = "0.2.0";

  function normalizeVietnameseText(value) {
    return String(value == null ? "" : value).normalize("NFC").trim();
  }

  function normalizeBirthHour(value) {
    if (value == null) return null;
    const normalized = normalizeVietnameseText(value);
    if (!normalized || normalized.toLowerCase() === "unknown") return null;
    return normalized;
  }

  function createAdapter(engine) {
    if (!engine || engine.version !== REQUIRED_ENGINE_VERSION ||
        typeof engine.buildReport !== "function" ||
        typeof engine.parseISODate !== "function") {
      throw new TypeError("Adapter yêu cầu chính xác Phật Số Học engine v0.2.0.");
    }

    function normalizeInput(input) {
      const source = input && typeof input === "object" ? input : {};
      return Object.freeze({
        fullName: normalizeVietnameseText(source.fullName),
        birthDate: normalizeVietnameseText(source.birthDate),
        birthHour: normalizeBirthHour(source.birthHour),
        reflectionAnswers: source.reflectionAnswers &&
          typeof source.reflectionAnswers === "object" &&
          !Array.isArray(source.reflectionAnswers)
          ? source.reflectionAnswers : {}
      });
    }

    function analyze(input) {
      const normalizedInput = normalizeInput(input);
      const errors = [];
      if (!normalizedInput.birthDate) {
        errors.push("Cần ngày sinh dương lịch theo định dạng YYYY-MM-DD.");
      } else {
        try {
          engine.parseISODate(normalizedInput.birthDate);
        } catch (error) {
          errors.push(error && error.message ? error.message : "Ngày sinh không hợp lệ.");
        }
      }

      if (errors.length) {
        return Object.freeze({
          adapterVersion: ADAPTER_VERSION,
          engineVersion: REQUIRED_ENGINE_VERSION,
          isValid: false,
          errors: Object.freeze(errors),
          normalizedInput,
          report: null,
          scope: "reflective_education_only"
        });
      }

      const report = engine.buildReport(
        normalizedInput.birthDate,
        normalizedInput.reflectionAnswers
      );
      return Object.freeze({
        adapterVersion: ADAPTER_VERSION,
        engineVersion: report.method_version,
        isValid: true,
        errors: Object.freeze([]),
        normalizedInput,
        report,
        scope: "reflective_education_only",
        limitations: Object.freeze([
          "Adapter chỉ gọi engine hiện hữu v0.2.0; không tạo thuật toán số học thứ hai.",
          "Giờ sinh không được dùng trong engine v0.2.0; giá trị rỗng/unknown luôn là null.",
          "Kết quả không dự báo tính cách, trí tuệ, sức khỏe, tài chính hoặc số phận.",
          "Tên và dữ liệu định danh không được gửi tới máy chủ bởi adapter này."
        ])
      });
    }

    return Object.freeze({ version: ADAPTER_VERSION, engineVersion: REQUIRED_ENGINE_VERSION, normalizeInput, analyze });
  }

  const api = Object.freeze({
    version: ADAPTER_VERSION,
    requiredEngineVersion: REQUIRED_ENGINE_VERSION,
    normalizeVietnameseText,
    normalizeBirthHour,
    createAdapter
  });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MinhTrietPhatSoHocAdapter = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
