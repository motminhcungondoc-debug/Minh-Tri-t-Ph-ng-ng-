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

## Single gateway entrypoint
- `gateway.js` is the configured Worker entrypoint. It serves approved static assets through the `ASSETS` binding and dispatches every `/api/*` request to the API application in `index.js`.
- CORS is exact-origin only; no wildcard origin is emitted. Same-origin requests are allowed when `ALLOWED_ORIGIN` is unset. Credentials are allowed only for the exact accepted origin.
- `wrangler.toml.example` configures `gateway.js`, static assets from the approved `dist-public/` directory, and Worker-first handling for `/api/*`.
- The root `worker.js` still present on `main` is a legacy stub and has not been changed by this research branch. It must not be treated as the active entrypoint for this configuration. A future integration into the main deployment requires explicit review of its current Cloudflare service/bindings before replacing or retiring it.
- This configuration is a code-level proposal only; it has not been deployed or verified against an owner-configured Cloudflare account, D1 database, or secrets.
