(function (root) {
  "use strict";

  function parseSolarDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      throw new TypeError("Ngày phải có định dạng YYYY-MM-DD.");
    }
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day) {
      throw new RangeError("Ngày dương lịch không tồn tại.");
    }
    return { year, month, day };
  }

  function resolveCalendar(engine) {
    const calendar = engine || (root && root.MinhTrietVietnameseLunar);
    if (!calendar || typeof calendar.convertSolar2Lunar !== "function") {
      throw new Error("Thiếu engine lịch âm Việt Nam hiện hữu; không dùng bảng ngày Tết suy đoán.");
    }
    return calendar;
  }

  function getLunarYearFromSolarDate(solarDateStr, timeZone = 7, calendarEngine) {
    const { year, month, day } = parseSolarDate(solarDateStr);
    const calendar = resolveCalendar(calendarEngine);
    const converted = calendar.convertSolar2Lunar(day, month, year, timeZone);
    if (!converted || !Number.isInteger(converted.year)) {
      throw new Error("Engine lịch âm không trả về năm âm lịch hợp lệ.");
    }
    return converted.year;
  }

  function calculateLunarTuoiMu({
    lunarBirthYear,
    currentLunarYear,
    isBornInLunarDecember = false,
    variant = "standard_lunar_new_year",
    variantAdjustment,
    variantSourceId,
    variantEvidence
  }) {
    if (!Number.isInteger(lunarBirthYear) || !Number.isInteger(currentLunarYear) ||
        lunarBirthYear < 1800 || lunarBirthYear > 2199 ||
        currentLunarYear < lunarBirthYear || currentLunarYear > 2199) {
      throw new RangeError("Năm âm lịch không hợp lệ.");
    }
    let age = currentLunarYear - lunarBirthYear + 1;
    if (variant === "standard_lunar_new_year") return age;
    if (variant !== "born_in_twelfth_lunar_month_variant") {
      throw new TypeError("Biến thể tuổi mụ không được hỗ trợ.");
    }
    if (!isBornInLunarDecember) return age;
    if (!Number.isInteger(variantAdjustment) || variantAdjustment < -1 ||
        variantAdjustment > 1 || typeof variantSourceId !== "string" ||
        !variantSourceId.trim() || typeof variantEvidence !== "string" ||
        !variantEvidence.trim()) {
      throw new Error("Biến thể tháng Chạp cần mức điều chỉnh, mã nguồn và ghi chú chứng cứ tập quán; không tự cộng tuổi.");
    }
    return age + variantAdjustment;
  }

  function calculateTuoiMuFromSolarDates({
    birthDateSolar,
    currentDateSolar,
    timeZone = 7,
    variant = "standard_lunar_new_year",
    isBornInLunarDecember = false,
    variantAdjustment,
    variantSourceId,
    variantEvidence
  }, calendarEngine) {
    const lunarBirthYear = getLunarYearFromSolarDate(birthDateSolar, timeZone, calendarEngine);
    const currentLunarYear = getLunarYearFromSolarDate(currentDateSolar, timeZone, calendarEngine);
    return calculateLunarTuoiMu({
      lunarBirthYear,
      currentLunarYear,
      isBornInLunarDecember,
      variant,
      variantAdjustment,
      variantSourceId,
      variantEvidence
    });
  }

  const api = {
    parseSolarDate,
    getLunarYearFromSolarDate,
    calculateLunarTuoiMu,
    calculateTuoiMuFromSolarDates
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.MinhTrietXuongHanNomLunarAge = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
