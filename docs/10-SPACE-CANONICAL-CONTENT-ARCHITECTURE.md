# Minh Triết 10-space canonical content architecture

Version: 1.0.0  
Date: 2026-12-22  
Status: implementation proposal; not a completion or release claim.

## Purpose

Make the existing product a ten-space system without multiplying knowledge repositories. The ten spaces have distinct responsibilities; each of the 27 current knowledge domains has exactly one canonical owner. Other spaces consume approved content by stable IDs.

## Ten spaces

| ID | Space | Responsibility | Canonical knowledge ownership |
|---|---|---|---|
| SPACE-01 | Minh Triết | Foundational philosophy, religion studies, history, culture, research methods and evidence-informed human understanding | 13 domains |
| SPACE-02 | Mệnh học | Tử Vi, Bát Tự, Feng Shui and calendrical foundations; school-specific rules remain separate | 4 domains |
| SPACE-03 | Số học | Pythagorean, Chaldean, Phật Số Học, Duyên Khởi Số Học, Bói Kiều and card methods | 5 domains |
| SPACE-04 | Sinh trắc học | Educational study of biometrics and traditional physiognomy; no unsupported individual profiling | 1 domain |
| SPACE-05 | Khoa cúng | Ritual collections, traditions, regional practices and variants | 2 domains |
| SPACE-06 | Sớ Hán Nôm | Canonical Sớ/Điệp/Trạng textual witnesses, transcription layers, variants and rights | 1 domain |
| SPACE-07 | Phần mềm viết sớ | Software workflow consuming approved records from SPACE-06; does not own duplicate ritual texts | Application only |
| SPACE-08 | Tư vấn & dịch vụ | Intake, service operations, outputs, limitations and approved fees | Service layer only |
| SPACE-09 | Thành viên & thư viện | Membership/access plus general Hán-Nôm and text-library catalogue | 1 domain |
| SPACE-10 | Học viện Minh Triết | Curricula, lesson plans, exercises, assessments and learner progress, linked to canonical content | Learning artifacts only |

## Canonical ownership map

The source catalogue remains the authority for the 27 domain IDs. data/catalog/product-spaces.json assigns each ID exactly once. Do not change domain ownership by copying content into a second space. Cross-space links are references, not duplicate records.

- SPACE-01: HM-MT-005, 006, 007, 008, 009, 017, 018, 021, 022, 023, 024, 025, 027.
- SPACE-02: HM-MT-010, 011, 012, 026.
- SPACE-03: HM-MT-013, 014, 015, 019, 020.
- SPACE-04: HM-MT-016.
- SPACE-05: HM-MT-001, 002.
- SPACE-06: HM-MT-004.
- SPACE-09: HM-MT-003.
- SPACE-07, SPACE-08 and SPACE-10 are application/service/learning layers; they own no duplicate knowledge-domain catalogue entries.

## Existing Academy artifact — upgrade, do not duplicate

The existing learning path is public-site/research/lo-trinh-hoc-tap.html. It is the source artifact for /hoc-vien/. The build must:
- publish it as /hoc-vien/;
- retain its existing curriculum as a draft/learning outline until each module is independently reviewed;
- remove unapproved course prices and keep registration/payment closed;
- remove external source URLs from the public artifact while retaining provenance in internal research records;
- keep links to routes that are actually built;
- link each lesson to canonical content IDs rather than copying full articles.

The existing app navigation entry is reused and relabeled “Học viện Minh Triết”; do not add a duplicate navigation item.

## Canonical content record contract

See data/schemas/content-record.schema.json. Every record has a stable ID, one canonical owner, a version, status, rights/review status and references to related or source records. Course lessons may own original pedagogical framing and exercises; they must reference canonical content IDs for the underlying subject matter.

## Anti-duplication workflow

1. Inventory all files and records before drafting new content.
2. Normalize title, aliases, language, tradition, school, source witness and version.
3. Compare stable IDs, normalized titles, content hashes and semantic overlap.
4. Preserve every original record. Mark suspected duplicates with a duplicate cluster; do not delete or overwrite.
5. Appoint one proposed canonical record and record the rationale, differences, rights and provenance.
6. Require editorial, subject, source/rights and Founder review before any merge or public release.
7. A changed content hash invalidates prior approval for that version.
8. Cross-space use is by ID and must not count again toward unique-content quotas.

## Acceptance gates

- Catalogue: domain and space IDs resolve, no domain has multiple owners or no owner.
- Editorial: substantive content, not a title, outline or generated filler.
- Evidence: claim-level provenance stored internally; public display follows the no-source-link policy.
- Rights: source, transcription, translation, derivative and commercial rights checked separately.
- Technical: schema validation, reproducible calculation tests, privacy/security checks and mobile QA.
- Expert: independent review by the appropriate subject specialist; AI self-review is not independent.
- Founder: content approval and release/deploy approval are separate gates.

## Explicit non-goals

This architecture does not assert that all ten spaces, all 27 domains, all engines or all courses are complete. It does not authorize merge, deployment, payments, new spending, permission changes or public release. The existing classic UI remains the design constraint.
