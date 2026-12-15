import test from "node:test";
import assert from "node:assert/strict";
import {DEMO_LEADS,DEMO_CASES,calculateMetrics,transitionLead,transitionCase,assertSyntheticRecord} from "../tools/crm-demo/crm-demo.mjs";

test("synthetic CRM metrics never count pending money as cash received",()=>{
 const m=calculateMetrics(DEMO_LEADS,DEMO_CASES);
 assert.equal(m.leads,4);
 assert.equal(m.consentedLeads,3);
 assert.equal(m.qualifiedLeads,3);
 assert.equal(m.wonLeads,1);
 assert.equal(m.cashReceivedVnd,199000);
 assert.equal(m.refundsVnd,99000);
 assert.equal(m.netCashAfterRefundsVnd,100000);
 assert.equal(m.isSynthetic,true);
});

test("contact workflow blocks non-consented lead from qualification",()=>{
 const lead={id:"DEMO-L-CONSENT-TEST",stage:"new",contactConsent:false};
 const pending=transitionLead(lead,"consent_pending");
 assert.throws(()=>transitionLead(pending,"consented"),/CONTACT_CONSENT_REQUIRED/);
});

test("lead transitions enforce order and allow only consented progression",()=>{
 const lead={id:"DEMO-L-TEST",stage:"new",contactConsent:false};
 const pending=transitionLead(lead,"consent_pending");
 assert.equal(pending.stage,"consent_pending");
 assert.throws(()=>transitionLead(pending,"quoted"),/INVALID_LEAD_TRANSITION/);
 const consented=transitionLead({...pending,contactConsent:true},"consented");
 assert.equal(consented.stage,"consented");
});

test("service case rejects skipping payment and refund states",()=>{
 const c={id:"DEMO-C-TEST",stage:"accepted"};
 assert.throws(()=>transitionCase(c,"in_progress"),/INVALID_CASE_TRANSITION/);
 assert.equal(transitionCase(c,"awaiting_payment").stage,"awaiting_payment");
});

test("personal data fields are rejected in demo records",()=>{
 assert.throws(()=>assertSyntheticRecord({id:"DEMO-L-X",email:"someone@example.test"}),/PERSONAL_DATA_NOT_ALLOWED/);
});
