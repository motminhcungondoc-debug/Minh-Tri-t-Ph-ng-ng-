# Unified AI Reading Platform — Minh Triết Phương Đông
Version 0.1.0 · 2026-12-15 · SPEC + INTAKE PROTOTYPE

## Product decision
Build one shared AI-assisted reading workflow with independent, versioned domain engines. Tử Vi, Bát Tự, Phong thủy, Sinh trắc học, Thần số học, Phật Số Học, Quan Âm 100 lots and Kinh Dịch 64 hexagrams each retain their own source tradition, inputs, deterministic rules, calculation outputs, interpretive literature and limitations. A synthesis layer may compare outputs, but must never silently merge rules or invent a calculation.

## User journey
1. Visitor selects a reading product or multi-system consultation.
2. A progressive form collects only the data needed for that system. Required/optional fields and uncertainty are explicit.
3. The system validates the form and produces a structured case packet.
4. Deterministic engines calculate only supported items and return versioned, testable outputs.
5. AI drafts an explanation from the verified packet and approved knowledge base. It labels claims as tradition, measured fact, user report, scientific evidence, hypothesis or reflection.
6. Human reviewer or customer reviews the draft; customer can ask follow-up questions.
7. Session state is saved with checkpoints. Paid entitlement is checked server-side before premium sections are revealed.
8. A report is generated as web view/PDF/print, with customer-controlled export and deletion.

## Domain product matrix
| Domain | Required inputs | Calculation / structured tool | Report sections | Current truth |
|---|---|---|---|---|
| Tử Vi | Gregorian birth date, birth time or uncertainty range, birthplace/time zone, calendar conversion policy | Calendar conversion, lunar date, hour branch, 12-palace placement, star placement, transformations, decade/year cycles; each rule-set pinned to a named edition/school | Mệnh/Thân, 12 cung, stars, Tứ Hóa, tam phương tứ chính, đại-tiểu hạn, school differences, life-question synthesis | Article exists; engine not verified |
| Bát Tự | Date, exact/estimated time, birthplace/time zone, calendar and solar-term policy | Four pillars from astronomical solar-term boundaries; day-master, ten gods, hidden stems, five phases, luck pillars; rule version | Four pillars, strength method, useful-god disagreements, luck cycles, event/context questions | Article/evidence brief exists; engine not verified |
| Phong thủy | Property type, approximate location, building/renovation year, compass bearing and measurement method, floor plan/room layout, occupants' goals | Survey record; orientation normalization; separate Bát Trạch, Loan Đầu, Tam Hợp, Huyền Không modules; never mix school formulas | Site/landform, orientation, room functions, light/air/noise/heat/moisture/safety, school-specific findings, practical low-cost changes | Article/evidence brief exists; no field tool verified |
| Sinh trắc học | Explicit opt-in, modality and provenance; only measurements appropriate to a validated task | Measurement/quality checks only; no personality, intelligence, fate or health inference from fingerprints/face/body shape | What was measured, measurement limits, privacy and non-inference notice | Catalogue/article only; no inference engine allowed |
| Thần số học | Birth date; name only if a selected tradition requires it, with script/transliteration rules | Named numerology convention and version; preserve master-number/letter mapping differences | Arithmetic profile, tradition-specific meanings, reflective questions, cross-school comparison | Article exists; calculator needs rule audit |
| Phật Số Học | Birth data plus user-selected reflection goals; no assumption that number rules are Buddhist doctrine | Existing birth-date arithmetic module; expand only with explicit documented conventions | Numeric symbolism, Buddhist textual context, self-reflection, practical questions, limits | Basic calculator and 60-module seed exist; not complete |
| Quan Âm 100 lots | User's chosen lot/result, edition/temple tradition, question and context | 100-lot index with edition-specific text and variants; do not fabricate a lot or claim one universal text | Original text, reading, traditional interpretation, contextual reflection, edition differences | Not yet complete |
| Kinh Dịch 64 quẻ | Question, casting method, six line values from bottom to top, casting time optional | 64 hexagrams/384 lines, nuclear/relating hexagram only when selected method defines it; line transformation rules pinned to edition | Hexagram image, judgment, image, six line texts, changing lines, historical layers, competing readings, decision reflection | Foundational article exists; corpus and engine incomplete |

## Unified form contract
- Shared: case_id, schema_version, created_at, consent, selected_domains, customer_question, language, report_depth, follow_up_allowed.
- Birth fields are collected only for relevant domains: Gregorian date, birth time, confidence/range, birthplace region, timezone and calendar source.
- Feng Shui uses property type, approximate region, building/renovation year, orientation in degrees, instrument/method and floor-plan/room-layout notes. Do not request a private street address by default.
- I Ching uses edition_id, method_id, six line values from bottom to top and question.
- Guanyin uses edition_id, lot_number 1–100 and question; no auto-assigned lot in the first release.
- Biometric fields are separate, optional, consent-gated and excluded from personality/aptitude/fate prediction.
- Never request legal name, government ID, health record or exact home address for a metaphysical reading without a separately approved necessity.

## AI orchestration contract
AI receives validated input, engine output, rights-cleared source passages, edition/school metadata, evidence ledger, user-provided context, previous checkpoint and explicit question.
AI returns: direct answer; domain-by-domain findings; cross-domain convergence/disagreement; evidence labels; uncertainty/missing data; non-coercive next steps; follow-up questions; internal source and rule versions.
AI must not claim scientific validation for divination, guarantee outcomes, diagnose illness, recommend stopping treatment or pressure customers into further purchases.

## Paid product design — no checkout activated
- Free preview: input validation and short sample/one-domain summary; never mislabel it as a full reading.
- Single-domain reports: Tử Vi, Bát Tự or Feng Shui with approved depth/review tier.
- Multi-domain synthesis: combines two or more independently calculated systems.
- Continuing consultation: saved session, checkpoints, follow-up questions and report revisions.
- Add-on tools: printable chart, property survey worksheet, 64-hexagram reference, 100-lot library and downloadable report.
- Prices remain UNPRICED / CHƯA MỞ BÁN until Founder approves scope, price, refund rules and support cost. No payment API, checkout, entitlement gate or real-money collection in this prototype.

## Session and payment state machine
DRAFT → INTAKE_COMPLETE → CALCULATION_PENDING → CALCULATED → AI_DRAFT → REVIEW_REQUIRED → PREVIEW_READY → AWAITING_PAYMENT → PAID → IN_PROGRESS → CHECKPOINTED → COMPLETED.
Exceptions: NEEDS_MORE_DATA, CALCULATION_FAILED, REVIEW_REJECTED, PAYMENT_FAILED, REFUND_PENDING, REFUNDED, CANCELED.
Payment webhooks must be idempotent. Entitlements are server-side; never trust a client-side paid flag. Checkpoints preserve input version, rule-set versions, engine outputs, prompt version, AI draft version and reviewer state. Do not store card credentials.

## Rule-engine release gates
- Tử Vi: choose and document an edition/school; publish rule tables; validate timezone/DST and lunar-calendar conversion; test lunar month/year boundaries, leap months, birth-hour boundaries, 12 palaces, star placements and transformations; compare independent implementations.
- Bát Tự: astronomical solar-term timestamps with timezone; year/month pillar boundary policy; day-pillar epoch; midnight/zi-hour policy; hour pillar; hidden stems/ten gods; keep strength/useful-god methods as separate school profiles; test Lập Xuân and every tiết khí boundary.
- Feng Shui: no single universal engine. Build separate survey and calculation modules; record instrument, magnetic/true north policy, declination, building period, school and measurement uncertainty. Validate orientation calculations; field findings require human review.
- Kinh Dịch: transcribe a chosen base edition; verify 64 names, trigrams, judgments, images and 384 line texts; record variants; test line order and changing-line methods against published examples.
- Quan Âm: choose specific editions; verify order 1–100, text, interpretation and variants; preserve original text; do not conflate traditions.
- Numerology/Phật Số Học: freeze each arithmetic convention; unit-test date parsing, leap days, reductions and master numbers; distinguish arithmetic output from interpretive claims.

## Acceptance criteria for a sellable tool
A tool is sellable only when form validation works; data minimization/consent is tested; rule engine is versioned and independently tested; source rights are clear; AI output is grounded and labeled; session resume/checkpoints work; preview/full access is enforced server-side; export/delete works; security/privacy review passes; mobile accessibility passes; price/refund/support terms are approved. A form or mock AI prompt alone is not a sellable automated reading engine.


## Inclusive human profile and life-guidance layer (v0.2)
- Every person is served without ranking human worth. The purpose is understanding, confidence, agency, practical problem-solving and realistic next steps — not telling people that fate is fixed.
- Identity fields are optional and self-described: gender identity (including trans men, trans women, nonbinary and other diverse identities), gender expression (masculine, feminine, androgynous, fluid), transition status (only if volunteered), and pronouns. Do not infer any of these from face, voice, body, fingerprints, birth data or chart interpretation.
- Relationship roles such as top/bottom/vers are not genders. If a future relationship-compatibility feature genuinely needs them, ask in a separate optional private section, never use them as a personality/fate classification and never expose them by default.
- Two-hand biometrics: the initial form can record a user's optional self-described left/right fingerprint pattern category. It does not collect raw fingerprint images or use fingerprint patterns to infer intelligence, personality, aptitude, health or destiny.
- Face and voice: face-reading/physiognomy can be included as a clearly labeled historical/cultural interpretive tradition, not an objective scientific personality test. The current prototype does not perform face recognition, voice recognition, emotion detection or identity matching, and does not collect photos or recordings. Any later feature requires a separate purpose-specific opt-in, data minimization, retention/deletion controls, bias testing and security review. Never infer gender identity, sexual orientation, intelligence, honesty, emotion, health or fate from facial or voice data.
- Height and weight are optional self-reported measurements with date. They are descriptive only; no diagnosis, moral judgment, or inference of character, ability or destiny.
- Life guidance asks about self-reported strengths, interests, skills, experience, constraints, blockers and goals at 7 days, 30 days and 12 months. Career suggestions must combine those facts with practical opportunities, training routes, income needs and constraints. Traditional readings can prompt reflection but cannot dictate a career or promise success.
- Time-based readings have distinct scopes: week, month, year and life stage. Each must state the exact date range, calendar convention, school/rule version, source basis, uncertainty and update history. Separate a traditional reading from an actionable plan and from recorded real-world outcomes.
- Every customer receives a pseudonymous case code. The code is a reference, not authentication. Server-side identity, access, consent, session checkpoints, deletion and payment entitlements must be implemented before real customer records are stored.

## Current implementation boundary
This branch adds a browser-local intake prototype and machine-readable questionnaire contract, expanded with optional inclusive identity fields, self-reported two-hand pattern descriptors, face/voice self-description (no recognition or raw media), height/weight, career/life-guidance questions and week/month/year/life-stage tracking. It does not yet call an LLM, calculate Tử Vi/Bát Tự/Feng Shui charts, take payments, store customer data on a server or publish to production. These are explicit next gates, not completed claims.
