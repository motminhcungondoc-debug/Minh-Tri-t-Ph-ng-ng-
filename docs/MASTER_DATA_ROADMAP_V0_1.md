# Minh Triết Phương Đông — Master Data Roadmap v0.1

Date: 2026-12-10
Status: research plan and data model; not a completed corpus.

## 1. Executive findings
The user's supplied list is a strong domain outline, but it mixes historical texts and ritual manuscripts; living ritual practices with regional/lineage variants; traditional calculation systems with multiple competing rules; and modern interpretive systems and scientific claims. They must not be stored in one undifferentiated JSON file. Store each work, edition, ritual, algorithm, concept, and product as a separate record linked by stable IDs.

## 2. Corrections and important distinctions
### Tạp Tiếu Chư Khoa
A Huệ Quang Library research article identifies three transmission witnesses: Xuân Lôi, Liễu Chàng and Yên Viên. It reports Liễu Chàng: Tự Đức 2 (1848), 5 fascicles, 37 khoa, 380 pages; Yên Viên: Tự Đức 12 (1858), 7 fascicles, 444 pages. The article's comparison table totals 57 khoa for Xuân Lôi, 37 for Liễu Chàng and 56 for Yên Viên. Therefore, do not describe all versions as one fixed 37–60-khoa book. Each witness needs its own contents list, folio/page references, omissions, variants and transcription.
Research source: https://thuvienhuequang.vn/blogs/bai-viet/cac-truyen-ban-tap-tieu-chu-khoa

### Thủy Lục Chư Khoa
The user's proposed sequence (opening/invitation, deliverance, offerings/feeding, completion) is a useful thematic index only. Do not assume these are canonical chapters or that every witness contains every item. Link each ritual title to the exact witness, source pages and tradition after inspection.

### Việt Lạc
Việt Lạc is a commercial reference/competitor and a useful market-research source, not a free source for copying its paid software, databases, templates, scans, images or full texts. Publicly visible product names, short factual descriptions, listed prices, category structure and source URLs have been indexed separately in data/catalog/viet-lac-public-catalog.json. Prices are snapshots and may change.
Public categories observed include software for sớ writing, Hán-Nôm input, khoa cúng layout/transliteration, Buddhist forms, memorial tablets; sớ paper, covers, boxes, prewritten family sớ, printing services; ritual objects, đàn kết components, seals, banners, altar goods and equipment; books and cultural preservation/digitization services.
Research links: https://vietlac.net/phan-mem ; https://vietlac.net/giay ; https://vietlac.net/dan-ket ; https://vietlac.net/collections/all ; https://vietlac.net/phan-mem-soan-khoa-cung-phien-dich-tu-dong-viet-lac-1 ; https://vietlac.net/bo-so-van-khan-quoc-ngu-dinh-mui-2027
Do not log in, purchase, bypass access controls, scrape restricted pages, or copy protected content. If a paid book/software is useful, ask the owner whether to purchase or request a licence; current budget is zero, so first seek public library catalogues and legally reusable sources.

## 3. Recommended corpus architecture
Every item should be one of: intellectual work; a specific manuscript/edition/witness; one ritual entry in a specific witness; a text layer (original scan, diplomatic transcription, normalized text, transliteration, translation, commentary); concept; executable calculation algorithm and version; finite dataset; modern/lineage practice; Minh Triết product; external public competitor product metadata.
Each record includes source, licence, editor, status, dates, checksum and version. Preserve raw originals immutably. Never silently replace an original text with an edited text.

## 4. Calculation modules: required input/output and testability
### Phật Số Học
Treat this as a project-designed reflective framework, not an established Buddhist canonical science. Separate references to Buddhist concepts with citations; project-created numerical mappings; calculation rules and test cases; reflective prompts and non-coercive practices. Do not label birth data as past-life karma or make factual claims about a person's past/future. Use symbolic/reflection language. Map suggestions to well-sourced concepts such as dependent origination, Noble Eightfold Path, six perfections and five wisdoms, while avoiding invented doctrinal equivalence.
### Tử Vi Đẩu Số
Build a versioned engine, not a bag of star descriptions: birth date/time input, calendar type, timezone and uncertainty; conversion to lunar date and calendrical boundaries; stems and branches; bureau and palace placement; 12 palaces and 14 principal stars; secondary stars and transformation rules; major/minor/annual/monthly cycles; school-specific interpretation rules. Every algorithm needs cited rule sources and test charts from more than one school. If birth time is unknown, return uncertainty rather than pretending precision.
### Bát Tự / Tứ Trụ
Version solar-term boundary calculations, timezone, longitude/time correction policy, day rollover convention, stems/branches, hidden stems, ten gods and luck pillars. Dụng thần is school-dependent; do not calculate it by merely counting missing elements.
### Phong thủy / Bát Trạch / Huyền Không
Separate physical environmental observations (light, ventilation, access, safety) from traditional symbolic rules. Store each school and period convention separately. For Huyền Không, preserve period, facing/sitting determination, compass method and annual/monthly flying-star tables. For Bát Trạch, record birth-year boundary and the rule source; allow explicit user override rather than silently assuming.
### Lịch pháp / Trạch nhật
Create separate verified datasets for 60 Hoa Giáp, 24 solar terms, 12 Jianchu days, 28 lunar mansions, day officers, Hoàng Đạo/Hắc Đạo and age-based traditional taboos. Include astronomical/calendar calculation source, timezone and boundary tests. Do not use one static yearly JSON as the calculation engine.
### Kinh Dịch
Store 64 hexagrams, line statements, image/judgment, source/edition, and separate casting engines (Mai Hoa, Lục Hào, coin/yarrow methods). Never mix casting rules without naming the method.
### Thần số học
Implement Pythagorean and Chaldean as separate rule sets. Record spelling, Vietnamese diacritics handling, name normalization, master-number policy, compound numbers, and reduction steps. This is interpretive, not a validated psychometric instrument.
### Sinh trắc học dấu vân tay
Initial release should be educational only. Fingerprint ridge patterns are used in forensic/biometric identification; they do not establish intelligence, personality, career suitability, EQ/AQ/CQ or destiny. TFRC is not a reliable brain-cell count inferred from fingerprints. Gardner's multiple-intelligences framework, VAK learning-style labels and popular fingerprint personality mappings should not be marketed as scientifically validated diagnostic results. Do not collect raw fingerprint images or templates in this version.
### Thiền
Create tradition-specific learning pathways (e.g. Theravāda/Vipassanā, Zen, Trúc Lâm, Tibetan traditions only where sources and teacher lineage are clear). Each practice record includes prerequisites, duration, contraindications/stop signs, teacher/source, secular vs religious framing and when to seek qualified help. Avoid claiming meditation treats disease.

## 5. More domains to add
- Hán Nôm paleography, character variants, glyph images, radical/stroke lookup and OCR correction.
- Vietnamese Buddhist history, temple/lineage/region metadata.
- Folk calendar and local ritual customs with geographic provenance.
- Glossary linking Sanskrit/Pali/Chinese/Hán-Việt/Vietnamese terms.
- Bibliography and manuscript witness registry.
- Ethical service standards, consent, customer privacy and complaints.
- Accessibility: readable type, audio reading only when rights permit, low-bandwidth/offline indexes.
- Search: Vietnamese diacritics-insensitive search, Han-character search, variant title search, full-text search only for rights-cleared documents.

## 6. Prioritized implementation (free-first)
Phase 1 — catalogue and provenance: complete schema and import validator; enter title-level records from public catalogues and user-submitted candidates; no paid text copying, no large binary scans in Git.
Phase 2 — text preservation: acquire public-domain/permission-cleared scans; record original scans and checksums; transcribe small batches with review.
Phase 3 — deterministic calculation engines: start with one bounded engine (e.g. 60 Hoa Giáp/Can Chi) and test vectors; then 24 solar terms/calendar conversions, then Bát Trạch, then Tử Vi/Bát Tự only after choosing documented school rules.
Phase 4 — member/content platform: authentication, admin roles, private file storage, entitlement gate, sync and backup.
Phase 5 — commercial launch: payment provider and bank configuration only after owner approval, test-mode success, privacy/legal review and restore drill.

## 7. Zero-cost operating model
Use local JSON/SQLite during research and development; keep export scripts and schema migrations in Git. Use public catalogues and openly licensed sources; do not buy expensive databases or software at this stage. GitHub is source/version control, not the production database and not a safe store for member data or private documents.
Database migration means moving/exporting records from one database engine/provider to another without losing IDs, relationships, versions or files. It does not mean the project must switch databases immediately.
A free hosted D1 prototype can be considered only after owner approval; it has quotas and is not unlimited. Always keep exportable SQLite/JSON backups. Do not create a cloud account or deploy services until the owner expressly approves the account and deployment step.