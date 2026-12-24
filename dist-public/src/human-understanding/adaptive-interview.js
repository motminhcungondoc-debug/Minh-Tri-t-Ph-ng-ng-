(function (root) {
  "use strict";

  function answerMatches(answer, expected) {
    if (Array.isArray(answer)) return answer.includes(expected);
    return answer === expected;
  }

  function hasAnswer(answers, id) {
    if (!Object.prototype.hasOwnProperty.call(answers || {}, id)) return false;
    const value = answers[id];
    if (value === null || value === undefined) return false;
    if (typeof value === "string") return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }

  function shouldAsk(question, allQuestions, answers, options) {
    if (question.sensitive && question.requires_opt_in && !options.sensitiveOptIn) return false;
    const parent = allQuestions.find(function (item) { return item.follow_up === question.id; });
    if (parent) {
      if (!hasAnswer(answers, parent.id)) return false;
      const allowed = parent.follow_up_if || [];
      if (!allowed.some(function (value) { return answerMatches(answers[parent.id], value); })) return false;
    }
    return true;
  }

  function flattenQuestions(questionnaire) {
    return (questionnaire.stages || []).reduce(function (all, stage) {
      return all.concat(stage.questions || []);
    }, []);
  }

  function getNextQuestion(questionnaire, answers, options) {
    const safeAnswers = answers || {};
    const opts = options || {};
    const questions = flattenQuestions(questionnaire);
    for (const question of questions) {
      if (!hasAnswer(safeAnswers, question.id) &&
          !(opts.skippedIds || []).includes(question.id) &&
          shouldAsk(question, questions, safeAnswers, opts)) {
        return {
          id: question.id,
          stage: (questionnaire.stages || []).find(function (stage) {
            return (stage.questions || []).some(function (item) { return item.id === question.id; });
          }).id,
          type: question.type,
          prompt: question.prompt,
          required: Boolean(question.required),
          options: question.options || undefined,
          min: question.min,
          max: question.max,
          labels: question.labels,
          sensitive: Boolean(question.sensitive)
        };
      }
    }
    return null;
  }

  function buildIntakeSummary(questionnaire, answers) {
    const questions = flattenQuestions(questionnaire);
    const included = [];
    for (const question of questions) {
      if (hasAnswer(answers || {}, question.id)) {
        included.push({
          question_id: question.id,
          prompt: question.prompt,
          answer: answers[question.id]
        });
      }
    }
    return {
      questionnaire_id: questionnaire.questionnaire_id,
      stage: "intake_summary_only",
      final_interpretation: false,
      answered_count: included.length,
      answers: included,
      notice: "Đây chỉ là phần tóm tắt câu trả lời do người dùng cung cấp, chưa phải nhận định về tính cách hay kết luận luận giải."
    };
  }

  const api = { getNextQuestion: getNextQuestion, buildIntakeSummary: buildIntakeSummary };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.HumanUnderstandingInterview = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
