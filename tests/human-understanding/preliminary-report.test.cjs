const test = require("node:test");
const assert = require("node:assert/strict");
const intake = require("../../data/questionnaires/intake-v1.json");
const reportEngine = require("../../src/human-understanding/preliminary-report.js");

const claim = {
  claim_id: "C-001",
  claim_type: "traditional_interpretation",
  statement: "Một giả thuyết diễn giải theo trường phái đã chọn.",
  method_ref: {domain_id:"tu_vi",method_id:"TUVI-SAMPLE",method_version:"0.1.0"},
  evidence_refs: ["SRC-SAMPLE-001"],
  assumptions: ["Giờ sinh do người dùng cung cấp là chính xác."],
  limitations: ["Chưa được người dùng xác minh."],
  confidence_label: "not_assessed",
  user_feedback: "not_asked",
  status: "preliminary",
  next_question_ids: ["WRK-02","FAM-02"]
};

test("does not invent preliminary claims when domain modules return nothing", () => {
  const report = reportEngine.buildPreliminaryReport({claims:[]});
  assert.equal(report.status,"awaiting_domain_results");
  assert.equal(report.final_conclusion,false);
  assert.equal(report.claim_count,0);
});

test("groups claims by their evidence type and keeps limitations", () => {
  const report = reportEngine.buildPreliminaryReport({claims:[claim]});
  assert.equal(report.status,"ready_for_user_review");
  assert.equal(report.claims_by_type.traditional_interpretation.length,1);
  assert.deepEqual(report.claims_by_type.traditional_interpretation[0].limitations,claim.limitations);
  assert.equal(report.final_conclusion,false);
});

test("user disagreement marks the claim as disputed", () => {
  const updated = reportEngine.applyUserFeedback([claim],{"C-001":"disagrees"});
  assert.equal(updated[0].status,"disputed");
  assert.equal(updated[0].user_feedback,"disagrees");
});

test("follow-up queue asks one requested question and does not repeat", () => {
  const report = reportEngine.buildPreliminaryReport({claims:[claim]});
  const first = reportEngine.getNextFollowUpQuestion(report,intake,[]);
  assert.equal(first.id,"WRK-02");
  const second = reportEngine.getNextFollowUpQuestion(report,intake,["WRK-02"]);
  assert.equal(second.id,"FAM-02");
});

test("withdrawn or incomplete claims are excluded", () => {
  const report = reportEngine.buildPreliminaryReport({claims:[
    Object.assign({},claim,{status:"withdrawn"}),
    {claim_id:"broken"}
  ]});
  assert.equal(report.claim_count,0);
});
