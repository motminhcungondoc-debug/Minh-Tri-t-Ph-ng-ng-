(function (root) {
  "use strict";

  const TYPE_LABELS = {
    user_report: "Thông tin người dùng tự khai báo",
    deterministic_result: "Kết quả tính toán có thể tái lập",
    research_evidence: "Thông tin có căn cứ nghiên cứu",
    traditional_interpretation: "Diễn giải theo truyền thống/trường phái",
    project_hypothesis: "Giả thuyết của dự án cần kiểm chứng",
    reflective_prompt: "Câu hỏi chiêm nghiệm"
  };

  function validClaim(claim) {
    return Boolean(claim && claim.claim_id && claim.claim_type &&
      TYPE_LABELS[claim.claim_type] && claim.statement &&
      claim.method_ref && claim.method_ref.domain_id &&
      claim.method_ref.method_id && claim.method_ref.method_version &&
      Array.isArray(claim.limitations));
  }

  function buildPreliminaryReport(input) {
    const data = input || {};
    const claims = (Array.isArray(data.claims) ? data.claims : [])
      .filter(validClaim)
      .filter(function (claim) { return claim.status !== "withdrawn"; });
    const grouped = {};
    Object.keys(TYPE_LABELS).forEach(function (type) { grouped[type] = []; });
    const questionIds = [];
    claims.forEach(function (claim) {
      grouped[claim.claim_type].push({
        claim_id: claim.claim_id,
        statement: claim.statement,
        label: TYPE_LABELS[claim.claim_type],
        method_ref: claim.method_ref,
        evidence_refs: claim.evidence_refs || [],
        assumptions: claim.assumptions || [],
        limitations: claim.limitations,
        confidence_label: claim.confidence_label || "not_assessed",
        user_feedback: claim.user_feedback || "not_asked",
        status: claim.status || "draft"
      });
      (claim.next_question_ids || []).forEach(function (id) {
        if (!questionIds.includes(id)) questionIds.push(id);
      });
    });
    const hasClaims = claims.length > 0;
    return {
      stage: "preliminary",
      status: hasClaims ? "ready_for_user_review" : "awaiting_domain_results",
      final_conclusion: false,
      user_context_summary: data.intakeSummary || null,
      claims_by_type: grouped,
      claim_count: claims.length,
      questions_to_verify: questionIds,
      unresolved: hasClaims ? [] : ["Chưa có kết quả từ mô-đun tri thức đã chọn; không đủ căn cứ để tạo nhận định sơ bộ."],
      next_step: hasClaims ? "ask_user_to_review_claims" : "select_and_run_domain_modules",
      notice: "Đây là bản nhận định sơ bộ để người dùng kiểm tra. Không phải chẩn đoán, kết luận định mệnh hoặc quyết định thay người dùng."
    };
  }

  function applyUserFeedback(claims, feedbackByClaimId) {
    const feedback = feedbackByClaimId || {};
    return (claims || []).map(function (claim) {
      const value = feedback[claim.claim_id];
      if (!value || !["agrees", "partly_agrees", "disagrees", "unclear", "skipped"].includes(value)) return claim;
      const next = Object.assign({}, claim, { user_feedback: value });
      if (value === "disagrees") next.status = "disputed";
      else if (value === "agrees") next.status = "accepted_as_user_reflection";
      else if (value === "partly_agrees" || value === "unclear") next.status = "under_review";
      return next;
    });
  }

  function getNextFollowUpQuestion(report, questionnaire, askedQuestionIds) {
    const asked = askedQuestionIds || [];
    const requested = (report && report.questions_to_verify) || [];
    const questions = (questionnaire.stages || []).reduce(function (all, stage) {
      return all.concat(stage.questions || []);
    }, []);
    for (const id of requested) {
      if (asked.includes(id)) continue;
      const question = questions.find(function (item) { return item.id === id; });
      if (question) return { id: question.id, prompt: question.prompt, type: question.type };
    }
    return null;
  }

  const api = {
    buildPreliminaryReport: buildPreliminaryReport,
    applyUserFeedback: applyUserFeedback,
    getNextFollowUpQuestion: getNextFollowUpQuestion
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.HumanUnderstandingReport = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
