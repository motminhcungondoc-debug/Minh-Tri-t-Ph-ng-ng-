const assert = require("node:assert/strict");
const engine = require("../../src/phat-so-hoc/engine.js");
const adapterApi = require("../../src/phat-so-hoc/gemini-adapter.js");

function runPhatSoHocAdapterTests(adapterFn) {
  const results = [];
  const res1 = adapterFn({ fullName: "Nguyễn Văn An", birthDate: "1990-05-15", birthHour: null });
  assert.equal(res1.isValid, true);
  assert.equal(res1.normalizedInput.birthHour, null);
  results.push("PASS: valid date and null birth hour");

  const leap = adapterFn({ birthDate: "2000-02-29", birthHour: null });
  assert.equal(leap.isValid, true);
  const nonLeapCentury = adapterFn({ birthDate: "1900-02-29", birthHour: null });
  assert.equal(nonLeapCentury.isValid, false);
  const malformedLeap = adapterFn({ birthDate: "2024-02-30", birthHour: null });
  assert.equal(malformedLeap.isValid, false);
  results.push("PASS: Gregorian leap-year and century boundary validation");

  const res2 = adapterFn({ fullName: "Trần Thị Bình", birthDate: "1990-02-30", birthHour: 8 });
  assert.equal(res2.isValid, false);
  results.push("PASS: reject impossible Gregorian date");

  const res3 = adapterFn({ fullName: "", birthDate: "" });
  assert.equal(res3.isValid, false);
  results.push("PASS: reject missing birth date");

  const nfc = "Nguyễn Minh Triết".normalize("NFC");
  const nfd = "Nguyễn Minh Triết".normalize("NFD");
  const resNfc = adapterFn({ fullName: nfc, birthDate: "1988-10-10", birthHour: null });
  const resNfd = adapterFn({ fullName: nfd, birthDate: "1988-10-10", birthHour: null });
  assert.equal(resNfc.normalizedInput.fullName, resNfd.normalizedInput.fullName);
  assert.equal(resNfd.normalizedInput.fullName, nfc);
  results.push("PASS: NFC and NFD normalize to the same NFC string");

  for (const value of ["", undefined, "unknown", "UNKNOWN", null]) {
    assert.equal(adapterFn({ birthDate: "1990-05-15", birthHour: value }).normalizedInput.birthHour, null);
  }
  results.push("PASS: empty and unknown birth hours remain null");

  assert.throws(() => adapterApi.createAdapter({ ...engine, version: "0.1.0" }), /v0.2.0/);
  results.push("PASS: reject incompatible engine version");

  const missingAnswers = adapterFn({ birthDate: "1990-05-15" });
  assert.equal(missingAnswers.isValid, true);
  assert.equal(missingAnswers.report.reflection.status, "insufficient_data");
  results.push("PASS: missing reflection answers do not infer a profile");

  return results;
}

const run = runPhatSoHocAdapterTests(adapterApi.createAdapter(engine).analyze);
process.stdout.write(run.join("\n") + "\n");
module.exports = { runPhatSoHocAdapterTests };
