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


## Optional AI assistant endpoint (not activated)
- POST /api/v1/ai/assistant and OPTIONS /api/v1/ai/assistant.
- Uses the Cloudflare Workers AI binding with the fixed small-model route; no model API key is embedded in the browser or repository.
- Modes are allowlisted (reception, research, Han/Nom, Phật Số Học, Kinh Dịch, Tử Vi, Phong Thủy). Tasks are allowlisted per mode.
- Han/Nom draft task can return only Han characters; any Latin/Quốc ngữ output is rejected. It cannot create a traditional Khoa nghi or claim a historical lineage.
- All outputs require human review; API always returns reviewRequired=true and printAllowed=false.
- Prompts and answers are not stored. D1 stores only daily counters and HMAC-hashed caller IPs. Default cap is five calls/day globally and two per caller/day; the caps can be lowered, not raised above the hard limits.
- The route stays unavailable unless AI_ENABLED=true, AI binding, D1 migration 0003, PUBLIC_ORIGIN and secret AI_RATE_LIMIT_HASH_SECRET are configured. Keep AI_ENABLED=false until the owner approves the Cloudflare plan and cost limits.
- Workers AI is available on Free and Paid plans with a free daily neuron allocation; usage beyond that can incur charges on Paid plans. Check the current Cloudflare dashboard before enabling. No deployment or binding activation is performed by this patch.
