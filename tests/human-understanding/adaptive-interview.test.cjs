const test = require("node:test");
const assert = require("node:assert/strict");
const intake = require("../../data/questionnaires/intake-v1.json");
const engine = require("../../src/human-understanding/adaptive-interview.js");

test("returns one question at a time", () => {
  const next = engine.getNextQuestion(intake, {}, {});
  assert.equal(next.id, "PUR-01");
});

test("does not ask sensitive questions without opt-in", () => {
  const answers = {"PUR-01":["Gia đình và các mối quan hệ"],"PER-01":"Tùy hoàn cảnh","PER-02":"Tập trung xử lý ngay","WRK-01":"Khác","WRK-02":"x","WRK-03":"x","STB-01":3};
  const next = engine.getNextQuestion(intake, answers, {sensitiveOptIn:false});
  assert.equal(next.id, "FAM-02");
});

test("asks conditional follow-up only when trigger matches", () => {
  const questions = {"PUR-01":["Tính cách và cách ứng xử"],"PER-01":"Phân tích thông tin rồi quyết định","PER-02":"Dễ bị quá tải hoặc trì hoãn"};
  assert.equal(engine.getNextQuestion(intake, questions, {}).id, "PER-03");
  questions["PER-02"] = "Tập trung xử lý ngay";
  assert.notEqual(engine.getNextQuestion(intake, questions, {}).id, "PER-03");
});

test("summary does not create a personality conclusion", () => {
  const summary = engine.buildIntakeSummary(intake, {"PER-01":"Tùy hoàn cảnh"});
  assert.equal(summary.final_interpretation, false);
  assert.equal(summary.stage, "intake_summary_only");
  assert.equal(summary.answered_count, 1);
});

test("skipped questions are not repeated", () => {
  assert.equal(engine.getNextQuestion(intake, {}, {skippedIds:["PUR-01"]}).id, "PER-01");
});

test("empty selections and whitespace are not treated as answers", () => {
  const next = engine.getNextQuestion(intake, {"PUR-01":[],"PER-01":"   "}, {});
  assert.equal(next.id, "PUR-01");
});

test("asks a work follow-up when the user is between jobs", () => {
  const answers = {"PUR-01":["Công việc và định hướng"],"PER-01":"Tùy hoàn cảnh","PER-02":"Tập trung xử lý ngay","WRK-01":"Đang tìm việc/chuyển việc","WRK-02":"Đang tìm cơ hội phù hợp","WRK-03":"Ổn định thu nhập"};
  assert.equal(engine.getNextQuestion(intake, answers, {}).id, "WRK-04");
});

test("asks a stability follow-up after a low self-rating", () => {
  const answers = {"PUR-01":["Sự ổn định trong cuộc sống"],"PER-01":"Tùy hoàn cảnh","PER-02":"Tập trung xử lý ngay","WRK-01":"Khác","WRK-02":"x","WRK-03":"x","STB-01":2};
  assert.equal(engine.getNextQuestion(intake, answers, {}).id, "STB-03");
});
