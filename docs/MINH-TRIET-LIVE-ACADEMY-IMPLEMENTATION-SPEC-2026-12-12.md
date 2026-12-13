# Minh Triết Live & Học viện Khoa Nghi — implementation specification
Date: 2026-12-12
Status: approved direction; implementation branch only. No merge, deploy, paid service, permission change, or destructive edit.

## Product and canonical URL
- Product is one responsive web ecosystem: public website + installable web app/PWA, not a separate native-only app.
- Preserve the existing public URL and service: https://minh-triet-phuong-dong-public.onrender.com/minh-triet-phuong-dong/
- Accept the supplied legacy URL with query and #san-pham; use the clean URL above for canonical links. Do not rename the Render service or create a replacement site.
- Existing Render service is static site `minh-triet-phuong-dong-public`, currently configured to deploy branch `release/public-review-2026-12-11-v2`, build `node scripts/build-public-site.mjs`, publish `dist-public`. This branch is not the deployment branch.
- Preserve all existing modules and the dedicated “Trợ lý tiếp đón” entry.

## UX/navigation work
- Replace the long, scroll-heavy left rail with a compact, collapsible, grouped navigation; keep labels legible and icons consistent.
- Use a responsive app shell with a top header, breadcrumb, search, and one main content viewport. On mobile, convert the rail to a drawer/bottom navigation; never force horizontal scrolling.
- Keep landing/product section reachable by #san-pham. Use route-level pages/tabs for major workspaces rather than one giant page.
- Accessibility: keyboard navigation, visible focus, sensible contrast, scalable Vietnamese fonts, no clipped diacritics, reduced motion.

## MINH TRIẾT LIVE — BÀN LUẬN GIẢI TRỰC TUYẾN
Build a live desk with two views: private operator workspace and clean audience/share-screen view.
- Intake: customer alias/code, consent, date/time/place of birth (optional by method), question, selected method, order/status. Avoid collecting unnecessary identifying data.
- Workspaces: Tử Vi, Bát Tự, lịch pháp/Can Chi, phong thủy (clearly selected school and required house/site inputs), Thần số học (named formula), Phật Số Học and Duyên Khởi Số Học (explicitly labelled project-defined methods until independently reviewed), and integrated summary.
- Cross-discipline knowledge map links relevant fields: astronomy/calendar science, mathematics/statistics, geography/environment/building science, psychology/behavioral science, history, philology/Hán-Nôm, philosophy/religious studies, anthropology/sociology, and traditional schools. Do not claim traditional metaphysical interpretations are validated natural science.
- Every result separates: (a) reproducible calculation and rule/version, (b) sourced historical/traditional interpretation with school/source, (c) reflective/non-deterministic commentary, (d) evidence-based scientific information. Show uncertainty and conflicting schools.
- A 0–100 rubric may be used only for transparent completeness/criteria (e.g. data completeness, source quality, method adherence); do not manufacture a universal fate/luck score. No medical, legal, financial, or guaranteed-outcome claims.
- Include live cue cards: opening, explain method/limitations, ask clarifying questions, handle skeptical questions, handle sensitive questions, explain price/service, close/order. Operator can select a question and reveal a concise response script.
- Audience view must hide customer contact details, private notes, and payment data. No public exposure of birth data without consent.
- Initial MVP works without paid AI/API: manual input, deterministic validated calculations, editable notes, local export/print. AI-generated readings are optional and must not block the MVP.

## HỌC VIỆN KHOA NGHI MINH TRIẾT
- Catalog courses, modules, lessons, video/audio assets, transcripts, handouts, source edition, rights/license, teacher/editor, review state, pricing and access entitlement.
- Preserve original recordings. Build a repeatable pipeline: import user-owned video/audio -> extract audio -> local transcription -> segmented transcript -> correction against source -> lesson outline -> learning objectives -> handout/slide draft -> quizzes -> editorial review -> publish.
- Prefer local free/open-source transcription (e.g. whisper.cpp with small/base multilingual model) on the user's Windows laptop; test memory/CPU first, process long recordings in chunks, keep originals unchanged. Do not promise perfect transcription. No automatic upload to third-party AI.
- AI can draft and organize; human review is required for ritual text, pronunciation, doctrinal/historical claims, safety and rights. Never fabricate missing lines.
- Sell only original or licensed materials. Keep source attribution, edition, owner, license and permission evidence. Separate public preview from paid course files.

## Deliverables and acceptance
1. Audit current route/app shell and existing assets before editing.
2. Navigation redesign in a feature branch; preserve all existing routes and the welcome assistant.
3. Live desk MVP with intake, method selector, private/audience views, cue cards, print/export and privacy tests.
4. Academy catalog/editorial pipeline MVP with one sample course using material the owner has rights to.
5. Verify Vietnamese font rendering, desktop/mobile layouts, route deep links, offline behavior where supported, accessibility and no console errors.
6. Run repository validators and report exact command/results. Test on real Android and laptop before release.
7. Create PR to the existing development branch for review. Do not merge or deploy until separately approved.

## Constraints
- Zero new spend; do not add paid plans, API dependencies, cloud transcription, payment processing, or paid AI.
- Preserve original data and existing content. Add new files/branches; do not delete, overwrite or reorganize without explicit approval.
- Report actual commits, tests, PRs and limitations. A spec or mockup is not a completed feature.