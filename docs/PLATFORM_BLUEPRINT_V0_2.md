# Minh Triết Phương Đông — Platform Blueprint v0.2

Status: proposed implementation blueprint; not production code. Existing starter files on main are preserved.

## Product decisions already set
- PWA first; responsive on Android, iPhone, and desktop.
- Free-first; no paid service, account creation, public deployment, or external sharing without owner approval.
- Separate products and entitlements:
  - Văn khấn library: 200,000 VND, one-time lifetime access.
  - Ordinary/common khoa nghi library: 1,990,000 VND, one-time lifetime access.
  - Advanced khoa nghi and large đàn services: quote separately; excluded from both lifetime products.
- Public pages and catalogue metadata may be browsed. Paid document bodies must be served only after server-side entitlement checks.
- Bank details and production QR are intentionally absent until public launch.
- Do not store bank credentials, payment-provider secrets, passwords, raw fingerprint images, or private case files in Git.

## Proposed implementation stack
- Frontend: existing lightweight PWA, progressively enhanced.
- Backend: Cloudflare Worker API as a deployable adapter, with a portable SQL schema and explicit repository/service interfaces.
- Database: Cloudflare D1 for hosted prototype; keep migrations SQLite-compatible and exportable to SQLite.
- File storage: private object storage adapter for scans/PDFs; never expose paid source files through public static assets.
- Source of truth: versioned content records + SQL database. Git stores code, schemas, public metadata, and documentation, not customer records or private scans.
- Payment adapter: SePay bank-webhook adapter as the first candidate, behind a provider interface. No provider account or credentials are assumed to exist. Verify current plan, fees, bank support, and webhook authentication before production.
- Backups: scheduled logical export of database and manifest of private files; owner-controlled copies in open formats.

This stack is a proposal, not a commitment to a paid vendor. Keep database, storage, identity, and payment behind adapters so they can be replaced.

## Core services
1. Identity: register, login, logout, email/phone verification, password reset, secure sessions, device/session management.
2. Members: profile, consent records, order history, purchased entitlements, support notes with access audit.
3. Content: public metadata, previews, private full-text/document delivery, versioning, source provenance, copyright status.
4. Orders: product snapshots, amount, currency, order code, pending/paid/failed/refunded/expired states.
5. Payments: create dynamic QR payload, receive authenticated provider webhook, deduplicate provider transaction IDs, reconcile exact amount + order code + receiving account, then mark order paid.
6. Entitlements: grant only the product(s) paid for; lifetime access remains scoped to the purchased product and stated version/update policy.
7. Admin: role-based access, draft/review/publish, price and catalogue management, audit log.
8. Sync: server-backed member data; local offline cache is only a cache and never the authority for payment or access.
9. Export/import: portable JSON/CSV/SQLite and original files with checksums.

## Minimum security rules
- Hash passwords server-side using a modern password-hashing scheme; never store plaintext passwords.
- Use secure, HttpOnly, SameSite cookies for sessions; rotate and revoke sessions; rate-limit login and recovery endpoints.
- Admin MFA and role-based permissions before public launch.
- Validate and authenticate payment webhooks; idempotency key/provider transaction ID unique; never trust a browser redirect or screenshot as proof of payment.
- Paid content files remain private; API checks entitlement on every content request and issues short-lived access where appropriate.
- Validate upload types and size; malware scan where feasible; preserve original uploads immutably.
- Collect the minimum customer data required; provide privacy notice, consent and deletion/export workflow.
- Fingerprint data is sensitive biometric data: do not collect or store raw fingerprint images in the first release. Educational content only until a lawful, secure, justified processing design is approved.
- Numerology, astrology, feng shui and traditional divination must be labelled as traditional/cultural interpretive systems, not scientifically established diagnostics or guaranteed predictions.

## Build sequence
A. Product/data model and content provenance.
B. D1 schema + Worker auth/member/content APIs.
C. Admin console and content workflow.
D. Orders + payment webhook sandbox tests.
E. Private file storage + entitlement-gated delivery.
F. Multi-device sync, backup/restore, security tests.
G. Production launch only after owner approves accounts, provider, bank details, privacy notice, domain and deployment.

## Not implemented yet
This blueprint and catalog seed do not yet provide working registration/login, production database, payment verification, admin console, private object storage, or multi-device sync. Those require the next implementation stages and owner-controlled service setup.
