# Preview-site deployment notes

## Purpose
This folder is the isolated, static review build for the Minh Triết interface. It is not the production app and contains no real account, database, payment, webhook, or member functions.

## Cloudflare Pages settings
- Connect the existing **private** GitHub repository. Do not change repository visibility.
- Production branch for the isolated review project: `feature/han-nom-research-library-v0.1`. This project must remain a private review deployment; do not merge or promote it to the main product.
- Root directory: leave blank.
- Build command: leave blank (static HTML).
- Build output directory: `preview-site`.
- Do not add environment variables, API tokens, D1 databases, Workers, or payment integrations for this preview.

## Mandatory access protection before sharing the URL
1. Create a Cloudflare Access application for the exact Pages hostname.
2. Protect the entire hostname, including preview/deployment hostnames if enabled.
3. Use an Allow policy limited to the owner's email address and one-time PIN authentication.
4. Add no public/bypass policy. Do not rely on an obscure URL as security.
5. Test in a signed-out/private browser: the page must show the Access login screen and must not reveal the app.
6. Test successful email OTP sign-in from the owner's own mailbox.
7. Keep the GitHub repository private. Never enable GitHub Pages for this repository.

## Preview data boundary
- Static sample content only.
- No external network requests, analytics, cookies, or database writes are used by this static preview. The digitization editor stores draft records in the current browser profile's `localStorage` on this device only; it does not sync or transmit them. The interview demonstration does not persist answers. Do not enter personal or sensitive information. Clear drafts by clearing this site's browser storage.
- The interview flow is illustrative and must not collect real personal or sensitive data.
- Search and navigation operate locally in the page.
- No payment, pricing, account registration, or bank information is enabled.
- `robots.txt` and the HTML robots meta tag discourage indexing; they are not access controls.

## Review checklist before every deployment
- Confirm the Pages project points to this folder only.
- Confirm Access is active on the hostname and deployment previews.
- Inspect the latest deployed commit and verify no secrets, bank data, legal case files, or personal records are included.
- Verify the signed-out test and owner OTP test.
- Do not promote this folder to production or merge to `main` without separate approval.
