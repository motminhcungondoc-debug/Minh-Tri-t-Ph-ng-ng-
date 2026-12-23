# GEMINI TASK ORDER — MINH TRIẾT PHẬT SỐ HỌC 108 / CODE REVIEW & PATCH PLAN

- Date: 2026-12-23
- Project: Minh Triết Phương Đông
- Repository: `motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-`
- Working branch: `research/han-nom-science-foundation-2026-12-23`
- Related PR: #104 (DRAFT; do not merge)
- Status: PRIVATE HANDOFF / REQUEST FOR PATCH PROPOSAL
- Founder intent: build a scholarly library capable of East–West dialogue, scientific scrutiny, cultural respect, and explicit acknowledgement of limits.

## 1. Assignment

Review and improve the Gemini-originated Phật Số Học 108 prototype as a safe, evidence-aware feature proposal. Do not merely rewrite its prose or produce another standalone demo. Work from the existing repository architecture and propose the smallest additive patch that can be tested and reviewed.

Read these files first:
1. `research-private/prototypes/2026-12-23-gemini-phat-so-hoc-108-ui-submission.html` — original submitted prototype; preserve unchanged.
2. `research-private/2026-12-23-gemini-phat-so-hoc-108-prototype-review-v1.md` — prior technical and safety audit.
3. `src/phat-so-hoc/engine.js` — existing engine v0.2.0; source of truth for currently implemented calculations.
4. `src/phat-so-hoc/birth-reading.js` — existing UI integration point.
5. `docs/PHAT-SO-HOC-METHOD-ENGINE-v0.2.md` and `data/matrix/phat-so-hoc.json` — method and current content data.
6. `api/worker/index.js` — current API/payment boundary.
7. `research-private/2026-12-23-minh-triet-interdisciplinary-scholarship-charter-v1.md` — research and evidence rules.

## 2. Mandatory architecture and product constraints

- Preserve the approved existing public UI. Do not redesign, replace, or introduce a new Bento/Modern layout.
- Preserve all original source files and existing approved content. Do not overwrite the original Gemini prototype.
- Do not create a second Phật Số Học engine. Reuse the existing engine through a thin adapter only where its current contract supports the feature.
- Keep 108 as the Founder-approved core identifier. Do not substitute 81.
- Do not invent a formula that maps a birth date to a person's “108 state”, personality, consciousness, intelligence, health, diagnosis, destiny, or future.
- Treat the existing date-digit calculations as descriptive arithmetic only. Keep the 12 reflection lenses explicitly self-reflection prompts, not canonical Buddhist categories or validated psychological scales.
- Keep Buddhist textual/historical claims separate from project-authored 108 reflection content. Every one of the 108 entries needs a stable ID, title, operational definition, content type, provenance/source record, rights status, interpretation, counter-reading, limits, and review status before it can be called complete.
- Do not merge I Ching, Zi Wei, Ba Zi, numerology, biometric, or physiognomic calculations into one formula. Distinct systems remain distinct; any dialogue happens in the report layer and is labelled as interpretation.
- No default birth hour. If birth time is unknown, store it as unknown/null and do not silently assign noon or a time branch.
- Do not transmit full name, birth date, birth hour, or other personal data to a placeholder endpoint. Use data minimization and explicit consent.
- Do not create a fake Worker URL, endpoint, API key, entitlement token, or payment flow.
- Do not enable payments, create production SKUs, modify public prices, or change payment environment variables. Premium access must be enforced server-side against a verified order/member/SKU entitlement; client flags are never authoritative.
- Do not expose research-private material in public builds.
- Do not claim external expert review, scientific validation, or Gemini/other-agent integration unless there is verifiable evidence.

## 3. Work requested — in this order

### A. Code audit
Produce a concise file-by-file map of:
- what the prototype actually implements;
- what is only visual placeholder;
- existing reusable engine/API/UI components;
- duplicate logic or conflicting assumptions;
- security, privacy, accessibility, and mobile risks.

### B. Minimal integration proposal
Propose a patch plan with:
- exact files to add/change;
- adapter contract and typed input/output schema;
- error and unknown-data handling;
- tests and fixtures;
- public/private data boundary;
- explicit non-goals.

Do not edit the existing approved UI before the plan is reviewed. If a plan-mode or approval gate is available, stop and request approval before changing UI or API behavior.

### C. Safe code changes, only if they are additive and testable
If the repository access permits a branch-only patch without touching protected files:
- implement only pure adapter/validation functions and tests that can run without network calls or personal data;
- keep existing engine behavior unchanged;
- add no new public route or payment capability;
- add no dependency unless essential and justified;
- ensure unknown birth time remains unknown;
- ensure content is rendered as text, not untrusted HTML;
- keep all research-only artifacts under `research-private/`.

If any change would require modifying the existing UI, Worker/payment logic, production environment, public pricing, or user data handling, do not implement it. Return a precise patch proposal instead.

### D. Verification
Run the relevant existing tests and validators. Report exact commands, exit codes, and results. Do not claim success if a test was not run. Include:
- regression tests for the existing engine;
- invalid date and unknown birth time cases;
- missing/invalid 108 registry entries;
- XSS-safe rendering assumptions;
- API schema and entitlement denial cases (mocked only; no live payment);
- mobile/accessibility checks if available.

### E. Deliverables
Return:
1. Executive summary.
2. Findings classified BLOCKER / HIGH / MEDIUM / LOW.
3. Exact changed-file list and rationale.
4. Unified diff or commit SHA on the named working branch.
5. Test log with commands and results.
6. Unresolved questions and assumptions.
7. A clear statement of what remains NOT IMPLEMENTED / NOT VERIFIED.

## 4. Agent collaboration protocol

- Gemini: perform independent code reading, research provenance review, propose/produce a branch-only patch and tests.
- ChatGPT project coordinator: reconcile the proposal with the architecture, inspect the diff, check evidence and safety, and report to Founder.
- GitHub: source of truth for branch, commit, PR, and CI status.
- Notion: decision log and research context only; it does not override the current Founder instruction.
- Other AI agents: may critique a bounded task or review a diff, but must not independently merge, deploy, publish, change permissions, or enable payments.
- Do not assume Make.com, Google Drive, Gemini GitHub access, or any external agent is connected. State exactly which connection was used and provide evidence. If no GitHub connection exists in Gemini, return a patch/diff for manual review rather than claiming to have committed it.
- Do not send secrets, access tokens, customer records, private legal files, or unnecessary personal data to any AI service.

## 5. Stop conditions

Stop and report instead of proceeding if:
- a task requires paid services or new credits;
- a file appears to be a protected original or the approved UI;
- the repository branch/commit differs from the stated target;
- the 108 method is undefined or requires inventing unsupported doctrine;
- payment, entitlement, personal-data, or production changes are required;
- a claim cannot be sourced or its evidence category is unclear.

## 6. Founder approval boundary

This task authorizes private research, code review, additive branch-only changes, tests, and a proposed patch. It does NOT authorize:
- merge of PR #104 or any other PR;
- deployment to Render or production;
- publication of content;
- changes to the approved old UI;
- activation of payments or new SKUs;
- changes to public pricing;
- deletion, movement, or rewriting of original source materials.

The final result must be a reviewable patch and evidence report, not a claim of completion based on a prototype or a polished mockup.
