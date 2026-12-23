const test = require("node:test");
const assert = require("node:assert/strict");
const cal = require("../../src/calendar/sexagenary-day-hour.js");

function addDays(dateText, amount) {
  const [y, m, d] = dateText.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + amount));
  return date.toISOString().slice(0, 10);
}

test("Gregorian JDN advances exactly one across month and leap-year boundaries", () => {
  for (const date of [
    "2000-02-28", "2000-02-29", "1900-02-28", "1999-12-31",
    "2024-02-28", "2024-02-29", "2100-02-28", "2026-12-31"
  ]) {
    assert.equal(
      cal.gregorianToJdn(addDays(date, 1)) - cal.gregorianToJdn(date),
      1,
      "JDN must advance by one civil day after " + date
    );
  }
});

test("sexagenary day cycle is periodic every 60 Gregorian days", () => {
  const dates = ["1582-10-15", "1900-01-01", "2000-02-29", "2024-02-29", "2026-12-23"];
  for (const date of dates) {
    assert.equal(
      cal.dayPillar(addDays(date, 60)).cycle_index_zero_based,
      cal.dayPillar(date).cycle_index_zero_based
    );
  }
});

test("each sexagenary index has compatible stem/branch parity", () => {
  for (let i = 0; i < 60; i += 1) {
    const pillar = cal.sexagenaryFromIndex(i);
    assert.equal(pillar.stem_index_zero_based % 2, pillar.branch_index_zero_based % 2);
    assert.equal(pillar.cycle_index_zero_based, i);
  }
});

test("hour branch mapping covers all twelve branches in two-hour intervals", () => {
  const expected = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  const expectedByHour = [
    "Tý", "Sửu", "Sửu", "Dần", "Dần", "Mão", "Mão", "Thìn",
    "Thìn", "Tỵ", "Tỵ", "Ngọ", "Ngọ", "Mùi", "Mùi", "Thân",
    "Thân", "Dậu", "Dậu", "Tuất", "Tuất", "Hợi", "Hợi", "Tý"
  ];
  for (let hour = 0; hour < 24; hour += 1) {
    assert.equal(cal.hourBranch(hour).name, expectedByHour[hour], "hour " + hour);
  }
  assert.equal(cal.hourBranch(23).time_range, "23:00–00:59");
  assert.equal(cal.hourBranch(1).time_range, "01:00–02:59");
  assert.equal(cal.hourBranch(22).time_range, "21:00–22:59");
});

test("hour stem formula is stable for every day-stem group and branch", () => {
  for (let dayIndex = 0; dayIndex < 60; dayIndex += 1) {
    const date = addDays("2019-01-27", dayIndex);
    const day = cal.dayPillar(date);
    for (let hour = 0; hour < 24; hour += 1) {
      const pillar = cal.hourPillar(date, hour);
      const branch = cal.hourBranch(hour);
      const expectedStem = ((day.stem_index_zero_based % 5) * 2 + branch.index) % 10;
      assert.equal(pillar.stem, cal.stems[expectedStem]);
      assert.equal(pillar.branch, cal.branches[branch.index]);
    }
  }
});

test("Zi-hour boundary policy changes the effective date only at 23:00", () => {
  assert.equal(cal.hourPillar("2024-02-29", 22, "zi_hour_start").effective_day_for_hour_stem, "2024-02-29");
  assert.equal(cal.hourPillar("2024-02-29", 23, "zi_hour_start").effective_day_for_hour_stem, "2024-03-01");
  assert.equal(cal.hourPillar("2024-03-01", 0, "zi_hour_start").effective_day_for_hour_stem, "2024-03-01");
});
