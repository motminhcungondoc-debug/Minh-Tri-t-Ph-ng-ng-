# CRM / Service Delivery Vertical Slice — Test-only Demo
Date: 2026-12-15
Status: executable local prototype; not connected to production and not a customer CRM.

## Purpose
Give Business/CRM, Product and QA one reproducible demonstration of the path from a consented lead to a delivered service, while keeping payment and personal data out of scope.

## Files
- `tools/crm-demo/index.html`: standalone local interface; all data is synthetic and in-memory only.
- `tools/crm-demo/crm-demo.mjs`: explicit lead and service state machines, consent guard, synthetic-record guard and revenue calculations.
- `tests/crm-demo.test.mjs`: Node test suite for consent, valid transitions, payment/refund arithmetic and rejection of personal fields.

## Operating model
Lead: new → consent_pending → consented → qualified → consultation → quoted → won/lost.
Service: draft → accepted → awaiting_payment → paid → in_progress → review → delivered → completed; cancellation/refund states are separate.
A lead cannot progress into qualification or contact-oriented states without explicit consent. A service cannot jump from accepted directly to work-in-progress; payment and delivery states are distinct.

## KPI definitions
- Consent rate = consented leads / all leads.
- Qualified rate = qualified-or-later leads / consented leads.
- Lead-to-won = won leads / all leads.
- Cash received = sum of service cases with paymentStatus=received only.
- Refunds = sum with paymentStatus=refunded.
- Net cash after refunds = cash received minus refunds.
These are demo arithmetic only. They are not accounting, revenue recognition, tax or profit calculations.

## Security and scope
- No real names, email, phone, address, date of birth, biometric images, or free-text customer narratives.
- No network calls, cookies, browser storage, analytics, payment gateway, email, messaging or social publishing.
- Refresh resets all changes; the only data is hard-coded fictional sample records.
- The public site build script uses an explicit allowlist. This prototype is not under `public-site/` and must remain excluded from `dist-public`.
- Do not use with real leads until a separately approved authenticated application, privacy notice, consent evidence, access controls, retention/deletion, audit logs and incident process are implemented.

## Run locally
Open `tools/crm-demo/index.html` from a local static server (ES modules require an HTTP origin in some browsers). No external package or service is required.
Run tests with `node --test tests/crm-demo.test.mjs`.

## Acceptance for this prototype
1. Five tests pass.
2. Unconsented lead cannot move into qualification/consultation/quote/won.
3. Payment pending is not counted as cash received.
4. Refunds are shown separately and netted from cash received.
5. No personal data or external network integration is present.
6. Public build excludes `tools/crm-demo/`.
