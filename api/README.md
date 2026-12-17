# Backend API

Status: design/specification only. No production endpoint is deployed.

## Required modules
- auth: register, login, logout, refresh/revoke session, password reset, verification.
- members: profile, consent, device/session list, export/delete requests.
- content: public catalogue, preview, private full content with entitlement check.
- orders: create order, inspect status, cancel/expire.
- payments: provider webhook, transaction ledger, reconciliation, refunds.
- entitlements: grant/revoke product-specific access.
- admin: role and permission checks, content review/publish, price management, audit log.

## Payment flow
1. API creates an order with immutable product/price snapshot and unique order code.
2. API creates QR payload for exact amount and order code.
3. Provider sends webhook to server.
4. Server authenticates webhook, validates receiving account, direction=in, amount, order code and provider transaction ID.
5. Database transaction records webhook idempotently, marks order paid once, and grants only the purchased entitlement.
6. Browser polls order status; it cannot mark itself paid.

Never accept a client-side "payment success" flag or screenshot as authoritative. Do not store provider secrets in source control. Production webhook activation requires an owner-controlled provider account, bank linking, secrets, HTTPS endpoint and test transactions.

## Minimum endpoints (target)
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/logout
- GET  /api/v1/members/me
- GET  /api/v1/catalog
- GET  /api/v1/content/:id/preview
- GET  /api/v1/content/:id/full
- POST /api/v1/orders
- GET  /api/v1/orders/:id
- POST /api/v1/payments/webhooks/:provider
- GET  /api/v1/admin/content
- POST /api/v1/admin/content
- PATCH /api/v1/admin/content/:id
- POST /api/v1/admin/content/:id/publish

All endpoints require input validation, authorization, rate limiting and audit logging appropriate to their risk.


## Activation safety — current state
- Order and payment routes are **disabled by default**. The Worker returns `404 PAYMENTS_DISABLED` unless the runtime variable `PAYMENTS_ENABLED` is exactly `"true"`.
- `wrangler.toml.example` explicitly sets `PAYMENTS_ENABLED = "false"`. The D1 database ID remains a placeholder; no production Worker, D1 database, bank account or webhook secret is configured in this repository.
- Do not set the flag to true, create/configure D1, connect a payment provider, or add secrets without the owner's explicit approval.


## Authentication implementation — draft branch
- Added `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, and `GET /api/v1/members/me`.
- Passwords are hashed with PBKDF2-HMAC-SHA256, per-user random salt and 310,000 iterations. Session tokens are 256-bit random values; only SHA-256 hashes are stored.
- Session cookie is HttpOnly, Secure, SameSite=Lax; 30-day expiry; logout revokes the server-side session.
- Registration requires explicit terms/privacy consent. Failed attempts are rate-limited by hashed email/IP; auth events are audited.
- Migration `0003_auth_hardening.sql` adds rate-limit records and indexes. Apply migrations 0001–0003 to a test D1 database before deployment.
- Static member page: `/account/`. Its API base currently defaults to same-origin `/api`; set the hosting route or `mt-api-base` metadata to the actual Worker API origin and configure `APP_ORIGIN` to the exact public origin.
- Email verification, password-reset email delivery, account deletion/export workflows and production security review remain incomplete. The member API can support account sessions after migration/deployment, but do not enable paid checkout until email verification, reset/recovery, D1 migration, origin routing, privacy/legal text and end-to-end tests pass.
- The new member page and Worker code are on a draft PR only; no production deployment or D1 migration has been run.
