# Minh Triết Phương Đông — Copilot repository instructions

## Product intent
Build a lightweight, privacy-conscious, offline-capable PWA for Minh Triết Phương Đông. The product connects East Asian and Vietnamese knowledge traditions with psychology, personality research, philosophy, and behavioral understanding. Do not present traditional metaphysical interpretations as experimentally established facts or deterministic predictions.

## Work boundaries
- Work only on the branch explicitly named in the task. Never merge into `main`, publish a deployment, change access controls, or add paid services unless the owner explicitly approves.
- Preserve existing source data. Do not delete, overwrite, bulk-normalize, or reorganize source collections without approval.
- Do not add secrets, credentials, personal case files, or sensitive user information.
- Prefer static files, browser-native APIs, and no-cost/open formats. Keep the app usable on low-spec phones and older computers.
- Do not claim a feature is complete because a placeholder, catalog entry, mock screen, or schema exists.

## Public packaging invariant
- When running `scripts/build-public-site.mjs`, always package both the original `minh-triet-phuong-dong/` application and `preview-site/` into `dist-public/`.
- Always include the public application surfaces and new features in `public-site/`, including Phật Số Học, Xưởng Sớ, and Bảng giá.
- Preserve the existing UI, desktop sticky navigation, mobile fixed/swipe navigation, route behavior, forms, dialogs, and all existing feature entries. Do not replace the original interface or remove existing features.
- Keep the internal research workspace `research-private/` outside the public release. Never copy `research-private/` or private research metadata/source logs into `dist-public/`.
- Before every commit and `git push`, run both:
  ```sh
  node scripts/build-public-site.mjs
  node scripts/validate-public-site.mjs
  ```
- Do not commit or push if either command reports an error. Fix the packaging or validation issue first.

## Evidence and editorial rules
- Every historical, linguistic, ritual, or textual claim must carry traceable source information and a confidence/editorial status.
- Separate primary-source witness, diplomatic transcription, normalized transcription, Hán-Việt reading, Mandarin Pinyin, literal translation, smooth translation, glossary, and editorial commentary.
- Never invent Pinyin for Nôm-only characters. Do not conflate Hán characters and Nôm characters.
- Preserve variants and uncertainty; never silently replace the source reading with a preferred reading.
- For calligraphy, a style description or Unicode sample is not an artwork. An artwork record requires creator, title, date/period, collection, catalogue/source URL, image provenance, rights status, and credit line.
- For ritual material, do not assign a tradition, region, period, or function without evidence. Distinguish written ritual manuals from local practice and later interpretation.
- Buddhist, Daoist, folk, Confucian, and Christian histories must be sourced and represented as distinct traditions where appropriate. Mark disputed chronology and interpretation.
- Do not ingest full copyrighted books, scans, or third-party dictionary datasets without a documented permission or license.

## Data contracts
- Follow `preview-site/data/schemas/dictionary-entry.schema.json` for dictionary records.
- Follow `preview-site/data/schemas/classical-text-record.schema.json` for digitized texts and ritual editions.
- Keep provenance identifiers resolvable to source records. A record without adequate provenance must remain marked as a sample, unverified, or incomplete.
- Keep Hán and Nôm collections distinct, including search behavior and reading fields.

## Engineering rules
- Escape all untrusted text before inserting it into HTML. Validate external URLs and allow only safe HTTP(S) schemes.
- Avoid `eval`, unsafe HTML insertion, inline event handlers, and unnecessary third-party scripts.
- Keep local-first behavior. Do not transmit personal data or add analytics/trackers without explicit approval.
- Service-worker cache changes must include a version bump when cached application assets change, and old caches must be cleaned up safely.
- Provide accessible labels, keyboard operation, visible focus, responsive layouts, and suitable fallback fonts for CJK and Nôm glyphs.
- Keep code and data modular; do not add heavy frameworks or build dependencies without a clear need.

## Validation
Run:
```sh
node scripts/validate-preview.mjs
```
Also validate all changed JSON files, parse application JavaScript and service-worker JavaScript, and inspect offline cache paths. Report exact commands and results. If a test cannot be run, state that limitation.

## Completion report
For every task, report:
1. Files changed.
2. Evidence or sources used.
3. Commands/tests run and exact results.
4. Known limitations and unverified content.
5. Any owner decision needed before proceeding.
