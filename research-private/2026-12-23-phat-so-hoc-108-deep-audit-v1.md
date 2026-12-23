# Phật Số Học 108 — technical and content audit

- Date: 2026-12-23
- Status: PRIVATE / REVIEW DRAFT
- Branch: feat/phat-so-hoc-108-registry-2026-12-23
- Scope: schema, current engine, adapters, current content inventory and provenance readiness.
- No public UI, Worker, payment, pricing, production or deployment changes.

## Executive finding

The repository contains a 108-item registry schema contract, but it does **not** yet contain a canonical 108-entry registry dataset. Existing Phật Số Học content blocks and internal foundation modules are useful source material; they are not interchangeable with the 108 registry entries and must not be auto-converted or counted as completed entries.

## Current inventory observed on the research base branch

| Asset | Observed count | Meaning / limitation |
|---|---:|---|
| `content-blocks-v0.1.json` | 10 blocks | Existing content blocks |
| `content-blocks-v0.2-batch-22.json` | 22 blocks | Existing content blocks |
| `content-blocks-v0.3-batch-15.json` | 17 blocks | Existing content blocks |
| `content-blocks-v0.4-batch-20.json` | 20 blocks | Existing content blocks |
| **Public-tree content block total** | **69 blocks** | Content blocks, not registry items |
| `phat-so-hoc-foundation-batch-v0.2.json` | 32 modules | Private research modules, not registry items |
| `source-map-v0.1.json` | 14 source records | Reference map; rights and edition review remain necessary |
| `phat-so-hoc-provenance-audit-v0.1.json` | 47 provenance groups | Several source-resolution tasks remain open |

The current content block IDs use families such as `PSH-FND`, `PSH-BUD`, `PSH-METHOD`, and `PSH-DATA`; private modules use `PSH-M` and `PSH-R`. The registry schema instead reserves `PSH-001` through `PSH-108`. No mapping between these ID systems is assumed.


## Cross-check against prior Founder materials in Notion

Two prior project records materially affect the interpretation of “108” and must be kept distinct:

- The Project Director plan dated 2026-12-21 sets a **120 content-block quota** for the Phật Số Học product. That quota is a content-library target, not a 108-entry registry count.
- The current GitHub schema defines a separate **108-item registry namespace** (`PSH-001`–`PSH-108`). Do not silently treat the 120 content blocks, the 60-module seed, or the 108 registry as the same collection.

A legacy Notion research item titled around “Buddhist Numerology of 108” proposes the formula `6 × 3 × 2 × 3 = 108` and maps the resulting concepts to Jungian archetypes, CBT exposure/ERP and behavior-change protocols. That page is marked unverified and contains terminology, translation and source-resolution problems. It is not an approved source or a validated clinical framework.

**Do not import that legacy mapping into the registry or product as established Buddhist doctrine or psychology.** Before any use, research must independently establish:
1. Which Buddhist traditions and primary texts actually attest the 108 enumeration, and what the four factors in the formula mean in each textual lineage.
2. Whether “108 defilements” denotes one stable canonical list, a symbolic enumeration, or differing later taxonomies; do not invent 108 individually named canonical defilements.
3. The correct Pāli/Sanskrit/Chinese/Vietnamese terminology and the exact textual witnesses/translations.
4. Why CBT exposure, ERP, ACT and Jungian constructs are being compared; any comparison must remain educational and non-clinical unless separately designed, evidence-reviewed and delivered by qualified professionals.
5. That the legacy page's proposed mental-health screening and emotional-session data collection are not implemented; no sensitive mental-health data or clinical protocol is introduced by this PR.

The Notion plan also explicitly says each Minh Triết product needs its own domain-specific content, method, engine, tests and rights; shared infrastructure must not collapse separate disciplines into one formula. This supports keeping Phật Số Học, Buddhist textual studies, modern numerology, psychology and other divination systems distinct.

## Schema review

The existing Draft 2020-12 schema is the single source of truth for the initial adapter. This patch does not rename fields or create a parallel schema.

The adapter adds application-level checks that JSON Schema cannot conveniently express:
- numeric suffix of `id` must equal `index`;
- duplicate IDs and indexes are rejected;
- a complete registry must contain exactly 108 entries and every index 1–108;
- source citation keys can be resolved against a supplied source register;
- `scholar_audited` requires a separate audit-ledger record when evidence validation is enabled;
- optional strict evidence checks can require a stable locator and explicit rights evidence.

Important schema limitations retained for Founder review:
1. `east_west_dialogue_note` has one `citation_key`; a genuine comparison may require separately traceable sources for each tradition. Consider a future schema v1.1 with a citation-key list or explicit East/West source fields. Do not silently alter v1.0.
2. `rights_status` alone cannot prove jurisdiction, edition, translator, license scope or reuse permission. A rights evidence record is still needed.
3. The schema has no explicit author, tradition/school, language, edition, variant-reading, evidence-grade, claim-type or reviewer-ledger fields. Some may belong in linked source/review records rather than the registry item.
4. `scholar_audited` is a label, not evidence of a real qualified human review. The validator checks a supplied ledger record's required fields, not the truth of the reviewer's credentials.
5. Structural validation cannot establish doctrinal correctness, historical accuracy, scientific validity or psychological measurement validity.

## Engine and adapter review

- `engine.js` v0.2.0 is the existing calculation source of truth: Gregorian date parsing, digit arithmetic, Lo Shu placement and 12 self-reflection lenses.
- The method document explicitly says these calculations are descriptive arithmetic, not scientific prediction, diagnosis, IQ/personality measurement or canonical Buddhist doctrine.
- The 12 lenses are project-authored reflection prompts, not a canonical list of “12 căn cơ” and not a validated psychological scale.
- `gemini-adapter.js` is a thin adapter around the existing engine. This branch makes recognized unknown-time labels (`unknown`, `không rõ`, `chưa rõ`, etc.) normalize to `null`; explicit time strings are preserved. Birth hour is still not used by engine v0.2.0.
- `birth-reading.js` is the existing approved UI integration point. It was not modified.
- No `src/phat-so-hoc/input-validator.js` exists on the inspected base branch; the earlier proposed test import would fail. This patch does not invent a parallel date parser: the engine's `parseISODate` remains authoritative.

The new registry adapter is a pure data boundary. It does not calculate a “108 state”, does not map birth date/name/hour to a registry item, does not alter the engine, and returns a detached deeply frozen copy on lookup.

## Current evidence and content readiness

- Existing source-map records are useful starting points, but the source register must be expanded to include stable locators, edition/translator/publication data, language, access date and rights evidence.
- Existing provenance audit groups show unresolved source attribution; they must be resolved before registry records are treated as source-complete.
- Existing content blocks marked for independent review are not to be relabelled as reviewed by this code patch.
- No record may be promoted to `scholar_audited` because an AI generated, summarized or linted it.
- No `public_domain` label should be trusted without edition- and jurisdiction-specific rights evidence.

## Patch contents

1. `src/phat-so-hoc/registry-108-adapter.js`: schema-aligned pure validator, list-level 108 completeness/uniqueness checks, optional evidence checks and safe lookup.
2. `tests/phat-so-hoc/registry-108-adapter.test.cjs`: schema, identifier, provenance, evidence, duplicate/completeness, deep-freeze, engine-regression and unknown-birth-hour tests.
3. `src/phat-so-hoc/gemini-adapter.js`: normalize explicit unknown birth-hour labels to `null`, preserving real supplied values without using them in the current engine.
4. This audit report.

## Changed narrowly

- `src/phat-so-hoc/gemini-adapter.js`: unknown-hour sentinel normalization only; no calculation change.
- `tests/phat-so-hoc/engine.test.cjs`: corrected a stale test-output version label only.

## Not changed

- `src/phat-so-hoc/engine.js`
- `src/phat-so-hoc/birth-reading.js`
- Existing schema and all content data
- Prototype source, public UI, API/Worker, payments, prices and production configuration

## Required next research tranche before 108 content authoring is called complete

1. Founder approves the taxonomy and the distinction between canonical Buddhist terms, project-authored reflection and East–West dialogue notes.
2. Build a 108-item editorial blueprint with no duplicated concepts, each linked to an explicit learning/reflection purpose.
3. Resolve every citation key to source metadata and exact locator; independently check translation and textual variants.
4. Add rights evidence at edition and jurisdiction level.
5. Add a review ledger with named human reviewer, qualification, scope, date, decision and correction history.
6. Run interdisciplinary review: Buddhist textual studies, history, philology/translation, philosophy, psychology (without diagnostic claims), cognitive science, social science, ethics/legal/privacy and UX/accessibility.
7. Use independent test vectors for any calculation; keep calculation outputs separate from doctrinal interpretation.
8. Only after all 108 records pass structural, provenance, rights and review gates should the registry be considered complete.

## Verification status

The GitHub Actions workflow already includes `tests/phat-so-hoc/*.test.cjs`; the new test file is included by that existing glob. A PR CI run is still required to establish the result on GitHub. This report does not claim CI success or academic approval.
