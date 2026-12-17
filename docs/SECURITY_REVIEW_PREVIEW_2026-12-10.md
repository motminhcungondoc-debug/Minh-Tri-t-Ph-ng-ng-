# Security review — isolated interface preview

Date: 2026-12-10
Scope: `preview-site/` static review artifact only; not a full repository or production security audit.

## Findings from source inspection
- The review page is a single self-contained HTML document with embedded CSS/JavaScript.
- No external script, stylesheet, image, API, analytics, or font URL was found in the page.
- The page uses `fetch()` only for same-origin JSON files inside `preview-site/data/`; it does not call an external API. The digitization editor stores draft records in `localStorage` under `minh-triet-classical-records-v0.1`. These drafts remain in the current browser profile and are not encrypted or synchronized. The interview demonstration does not persist answers. Avoid entering personal or sensitive material.
- The interactive questionnaire is a demonstration; it does not persist responses.
- No login, membership, payment, QR generation, webhook, or backend is connected.
- One interaction updates the page using `innerHTML`; its current inserted value comes from a fixed on-page choice, not a remote or user-typed field. Keep it that way or replace with DOM text nodes before adding free-text input.

## Hosting protections added
- `_headers`: MIME sniffing protection, no-referrer, frame denial, restrictive Permissions-Policy, HSTS, and a same-origin CSP with inline script/style allowances required by this single-file prototype.
- `robots.txt` and a noindex meta tag discourage search indexing. They do not provide confidentiality.
- Cloudflare Access must be configured in the Cloudflare dashboard to enforce email OTP allowlisting. Hosting is not considered private until signed-out access is tested and denied.

## Important limits
- This is a focused preview-source inspection, not a penetration test, secret scan of all Git history, dependency audit, or legal/IP ownership verification.
- The existing production-oriented PWA and API/payment code are deliberately excluded from this deployment folder.
- The repository remains private and `main` remains untouched.
- Never commit credentials, API tokens, private keys, real bank details, customer data, or private legal case records.


## Addendum — verified behavior after the 11-screen data integration (10/12/2026)
- The earlier statement that the page did not use localStorage is superseded by the digitization editor described above.
- The service worker caches same-origin HTML, JSON, icons and local HanaMin WOFF2 subsets for offline preview. It deletes only cache names with the `minh-triet-preview-` prefix.
- The page uses no third-party script, analytics, payment provider, login, cookies or remote API in this preview.
- Browser localStorage is not an encrypted vault. Anyone with access to the same browser profile/device may be able to inspect its draft records. Use browser site-data controls to clear them.
- This remains a focused static-preview review, not a full security audit or physical Android assessment.
