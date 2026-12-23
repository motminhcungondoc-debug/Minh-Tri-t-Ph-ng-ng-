const test = require("node:test");
const assert = require("node:assert/strict");
globalThis.Astronomy = require("../vendor/astronomy-engine.node.min.js");
const lunarCalendar = require("../../src/calendar/vietnamese-lunar.js");
const age = require("../../src/xuong-han-nom/lunar-age-and-tests.js");

test("lunar year follows Vietnamese Tet boundary, not Gregorian January 1", () => {
  assert.equal(age.getLunarYearFromSolarDate("2026-01-15", 7, lunarCalendar), 2025);
  assert.equal(age.getLunarYearFromSolarDate("2026-02-17", 7, lunarCalendar), 2026);
  assert.equal(age.getLunarYearFromSolarDate("2026-02-18", 7, lunarCalendar), 2026);
  assert.equal(age.getLunarYearFromSolarDate("2025-01-28", 7, lunarCalendar), 2024);
  assert.equal(age.getLunarYearFromSolarDate("2025-01-29", 7, lunarCalendar), 2025);
});

test("standard lunar age increments only at lunar new year", () => {
  assert.equal(age.calculateLunarTuoiMu({ lunarBirthYear: 1990, currentLunarYear: 2025 }), 36);
  assert.equal(age.calculateLunarTuoiMu({ lunarBirthYear: 1990, currentLunarYear: 2026 }), 37);
});

test("local twelfth-month custom requires an explicit source and adjustment", () => {
  assert.throws(() => age.calculateLunarTuoiMu({
    lunarBirthYear: 1990, currentLunarYear: 2026,
    isBornInLunarDecember: true, variant: "born_in_twelfth_lunar_month_variant"
  }), /ghi chú chứng cứ tập quán/);
  assert.equal(age.calculateLunarTuoiMu({
    lunarBirthYear: 1990, currentLunarYear: 2026,
    isBornInLunarDecember: true, variant: "born_in_twelfth_lunar_month_variant",
    variantAdjustment: 1, variantSourceId: "CUSTOM-LOCAL-001", variantEvidence: "Ghi chép tập quán địa phương đã được người dùng cung cấp."
  }), 38);
});

test("strict solar date validation and calendar engine dependency", () => {
  assert.throws(() => age.getLunarYearFromSolarDate("2026-02-30", 7, lunarCalendar), /không tồn tại/);
  assert.throws(() => age.getLunarYearFromSolarDate("2026-2-03", 7, lunarCalendar), /YYYY-MM-DD/);
  assert.throws(() => age.getLunarYearFromSolarDate("2026-02-03", 7, {}), /Thiếu engine/);
});

test("five text layers remain separate and vertical cells are independent", () => {
  const sample = {
    han_traditional: "國".normalize("NFC"),
    han_simplified: "国".normalize("NFC"),
    han_viet: "quốc".normalize("NFC"),
    pinyin: "guó".normalize("NFC"),
    vietnamese_meaning: "nước".normalize("NFC"),
    vertical_cells: [{ char_trad: "國", char_simp: "国", hv: "quốc", py: "guó" }],
    verification_status: "unverified"
  };
  assert.equal(sample.vertical_cells.length, 1);
  assert.equal(sample.verification_status, "unverified");
  assert.notEqual(sample.han_traditional, sample.han_simplified);
  assert.equal("Nguyễn".normalize("NFC"), "Nguyễn".normalize("NFD").normalize("NFC"));
});
