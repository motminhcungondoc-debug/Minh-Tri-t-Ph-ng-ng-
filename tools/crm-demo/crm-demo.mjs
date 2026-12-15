export const LEAD_STAGES = Object.freeze([
  "new", "consent_pending", "consented", "qualified",
  "consultation", "quoted", "won", "lost"
]);

const LEAD_TRANSITIONS = Object.freeze({
  new: ["consent_pending", "lost"],
  consent_pending: ["consented", "lost"],
  consented: ["qualified", "lost"],
  qualified: ["consultation", "lost"],
  consultation: ["quoted", "lost"],
  quoted: ["won", "lost"],
  won: [],
  lost: ["consent_pending"]
});

export const CASE_STAGES = Object.freeze([
  "draft", "accepted", "awaiting_payment", "paid",
  "in_progress", "review", "delivered", "completed",
  "cancelled", "refund_requested", "refunded"
]);

const CASE_TRANSITIONS = Object.freeze({
  draft: ["accepted", "cancelled"],
  accepted: ["awaiting_payment", "cancelled"],
  awaiting_payment: ["paid", "cancelled"],
  paid: ["in_progress", "refund_requested"],
  in_progress: ["review", "refund_requested"],
  review: ["in_progress", "delivered", "refund_requested"],
  delivered: ["completed", "review", "refund_requested"],
  completed: ["refund_requested"],
  cancelled: [],
  refund_requested: ["refunded", "in_progress"],
  refunded: []
});

const FORBIDDEN_PERSONAL_FIELDS = new Set([
  "email", "phone", "address", "fullName", "identityNumber",
  "dateOfBirth", "fingerprint", "faceImage", "voiceRecording"
]);

export function assertSyntheticRecord(record) {
  if (!record || typeof record !== "object" || !/^DEMO-/.test(String(record.id || ""))) {
    throw new Error("DEMO_RECORD_REQUIRED");
  }
  for (const key of Object.keys(record)) {
    if (FORBIDDEN_PERSONAL_FIELDS.has(key)) throw new Error("PERSONAL_DATA_NOT_ALLOWED:" + key);
  }
  return true;
}

export function transitionLead(lead, nextStage) {
  assertSyntheticRecord(lead);
  if (!LEAD_STAGES.includes(nextStage)) throw new Error("UNKNOWN_LEAD_STAGE");
  if (!(LEAD_TRANSITIONS[lead.stage] || []).includes(nextStage)) throw new Error("INVALID_LEAD_TRANSITION");
  if (["consented", "qualified", "consultation", "quoted", "won"].includes(nextStage) &&
      lead.contactConsent !== true) throw new Error("CONTACT_CONSENT_REQUIRED");
  return { ...lead, stage: nextStage, updatedAt: new Date().toISOString() };
}

export function transitionCase(serviceCase, nextStage) {
  assertSyntheticRecord(serviceCase);
  if (!CASE_STAGES.includes(nextStage)) throw new Error("UNKNOWN_CASE_STAGE");
  if (!(CASE_TRANSITIONS[serviceCase.stage] || []).includes(nextStage)) throw new Error("INVALID_CASE_TRANSITION");
  return { ...serviceCase, stage: nextStage, updatedAt: new Date().toISOString() };
}

export function calculateMetrics(leads, cases) {
  leads.forEach(assertSyntheticRecord);
  cases.forEach(assertSyntheticRecord);
  const consented = leads.filter(x => x.contactConsent === true);
  const qualified = leads.filter(x => ["qualified","consultation","quoted","won"].includes(x.stage));
  const won = leads.filter(x => x.stage === "won");
  const received = cases.filter(x => x.paymentStatus === "received");
  const refunded = cases.filter(x => x.paymentStatus === "refunded");
  const cashReceivedVnd = received.reduce((sum,x)=>sum + Number(x.amountVnd || 0),0);
  const refundsVnd = refunded.reduce((sum,x)=>sum + Number(x.amountVnd || 0),0);
  return Object.freeze({
    leads: leads.length,
    consentedLeads: consented.length,
    qualifiedLeads: qualified.length,
    wonLeads: won.length,
    consentRate: leads.length ? consented.length / leads.length : 0,
    qualifiedRate: consented.length ? qualified.length / consented.length : 0,
    leadToWonRate: leads.length ? won.length / leads.length : 0,
    paidCases: received.length,
    cashReceivedVnd,
    refundsVnd,
    netCashAfterRefundsVnd: cashReceivedVnd - refundsVnd,
    currency: "VND",
    isSynthetic: true
  });
}

export const DEMO_LEADS = Object.freeze([
  {id:"DEMO-L-001",source:"Bài Kinh Dịch",need:"Học và tra cứu",stage:"qualified",contactConsent:true,createdAt:"2026-12-15"},
  {id:"DEMO-L-002",source:"Bài Phong thủy",need:"Tư vấn nhà ở",stage:"consent_pending",contactConsent:false,createdAt:"2026-12-15"},
  {id:"DEMO-L-003",source:"Video Phật Số Học",need:"Báo cáo cá nhân",stage:"won",contactConsent:true,createdAt:"2026-12-14"},
  {id:"DEMO-L-004",source:"Thư viện Sớ sách",need:"Nghiên cứu văn bản",stage:"consultation",contactConsent:true,createdAt:"2026-12-14"}
]);

export const DEMO_CASES = Object.freeze([
  {id:"DEMO-C-001",leadId:"DEMO-L-003",service:"Báo cáo Phật Số Học mẫu",stage:"completed",paymentStatus:"received",amountVnd:199000},
  {id:"DEMO-C-002",leadId:"DEMO-L-004",service:"Phiên nghiên cứu mẫu",stage:"awaiting_payment",paymentStatus:"not_received",amountVnd:500000},
  {id:"DEMO-C-003",leadId:"DEMO-L-001",service:"Bài học Kinh Dịch mẫu",stage:"refunded",paymentStatus:"refunded",amountVnd:99000}
]);
