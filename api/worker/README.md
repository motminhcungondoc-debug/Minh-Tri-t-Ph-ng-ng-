# Order + payment verification Worker

## Implemented in this folder
- POST /api/v1/orders: creates a pending order for an authenticated member and one of the two configured library products.
- GET /api/v1/orders/:id: returns only the member's own order.
- POST /api/v1/payments/webhooks/sepay: verifies SePay HMAC signature and timestamp, checks incoming transfer, receiving account, order code and exact amount, stores transaction idempotently, marks the order paid and grants only the matching product entitlement.
- Unmatched/incorrect payments are recorded in payment_exceptions for manual review.

## Prerequisites not yet implemented
- A production login system must create member_sessions using SHA-256 hashes of cryptographically random session tokens and set an HttpOnly, Secure, SameSite cookie named mt_session.
- Apply migrations 0001 and 0002 to an owner-created D1 database.
- Deploy Worker to an owner-approved HTTPS endpoint.
- Set secrets BANK_BIN, BANK_ACCOUNT_NUMBER, BANK_ACCOUNT_NAME, SEPAY_WEBHOOK_SECRET and SEPAY_RECEIVING_ACCOUNT only through the hosting provider's secret/environment configuration. Do not commit them.
- Configure SePay webhook using HMAC-SHA256. Do not use unauthenticated webhook mode in production.
- Configure the payment-code extraction format so SePay populates payload.code with the MT order code, or ensure the transfer content contains that exact code.
- Run test-mode webhook tests, duplicate/replay tests, wrong amount/account/order tests, then a real low-value transfer before public launch.

## Current limitations
- This is a backend implementation slice, not a deployed service.
- QR is returned only after owner supplies bank details through secure environment variables.
- No bank account, SePay account, domain, Cloudflare account, or API secret has been created or configured.
- No member registration/login UI or API is included yet. Order creation intentionally rejects requests without an active server-side session.
- Product prices are read from D1; do not accept price from the browser.
- Full paid content delivery must use the same server-side entitlement check before returning any private document bytes.


## Member authentication (draft implementation)
- `POST /api/v1/auth/register`: email/password registration, explicit terms/privacy consent, salted PBKDF2 password hash, creates server session.
- `POST /api/v1/auth/login`: verifies password and creates server session.
- `POST /api/v1/auth/logout`: revokes current session and clears cookie.
- `GET /api/v1/members/me`: returns current member profile when session is valid.
- Password hashes: PBKDF2-HMAC-SHA256, 310,000 iterations, 16-byte random salt; session token: 32 random bytes; only token SHA-256 hash stored.
- Cookie: HttpOnly; Secure; SameSite=Lax; 30 days. Unsafe auth routes require exact Origin match to `APP_ORIGIN` (or same-origin Worker URL).
- Failed login attempts are rate-limited using one-way hashes of email/IP. Migration `0003_auth_hardening.sql` is required.
- Static page: `/account/`; the API base defaults to `/api`.

## Not yet accepted for production
- Email verification and password reset delivery are not implemented because no mail provider has been configured. Do not invent verification status or send reset links without a verified delivery channel.
- Account deletion/export and user-facing session/device management remain outstanding.
- D1 migrations 0001–0003 have not been applied to any production database; no Worker deployment or API routing has been configured.
- The page/API changes are a draft proposal and must pass CI, D1 integration tests, mobile QA, security review and founder release approval. Payment routes remain disabled by default.
