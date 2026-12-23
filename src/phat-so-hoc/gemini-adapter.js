(function (root) {
  "use strict";
  // Thin compatibility layer; engine.js remains the sole calculation engine.
  function normalizeVietnameseText(value) {
    return String(value == null ? "" : value).normalize("NFC");
  }
  function normalizeBirthHour(value) {
    const normalized = normalizeVietnameseText(value).trim();
    if (!normalized) return null;
    const unknownValues = new Set(["unknown", "unspecified", "not sure", "không rõ", "chưa rõ", "không biết"]);
    return unknownValues.has(normalized.toLocaleLowerCase("vi")) ? null : normalized;
  }

  function createAdapter(engine) {
    if (!engine || typeof engine.buildReport !== "function" || typeof engine.parseISODate !== "function") {
      throw new TypeError("Phật Số Học engine v0.2.0 chưa được nạp.");
    }
    function analyze(input) {
      const source = input || {};
      const birthDate = normalizeVietnameseText(source.birthDate).trim();
      if (!birthDate) throw new TypeError("Cần ngày sinh dương lịch YYYY-MM-DD.");
      engine.parseISODate(birthDate);
      const answers = source.reflectionAnswers && typeof source.reflectionAnswers === "object"
        ? source.reflectionAnswers : {};
      const report = engine.buildReport(birthDate, answers);
      return Object.freeze({
        adapterVersion: "1.0.0",
        engineVersion: report.method_version,
        scope: "reflective_education_only",
        birthHour: normalizeBirthHour(source.birthHour),
        report,
        limitations: [
          "Adapter chỉ gọi engine hiện hữu; không tạo thuật toán số học thứ hai.",
          "Giờ sinh không được dùng trong engine v0.2.0; null/unknown được giữ nguyên, không mặc định.",
          "Kết quả không dự báo tính cách, trí tuệ, sức khỏe, tài chính hoặc số phận.",
          "Tên và dữ liệu định danh không được gửi tới máy chủ bởi adapter này."
        ]
      });
    }
    return Object.freeze({ version: "1.0.0", analyze });
  }
  const api = Object.freeze({ version: "1.0.0", normalizeVietnameseText, normalizeBirthHour, createAdapter });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MinhTrietPhatSoHocAdapter = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
