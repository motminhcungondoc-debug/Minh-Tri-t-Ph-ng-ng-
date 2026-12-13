# Minh Triết Phương Đông — Private Scan Vault & Internal Knowledge Workbench
Version: 0.1.0
Date: 2026-12-13
Status: implementation specification; not a claim that OCR, full-text corpus, or scan holdings are already complete.

## Founder decision: the project is the destination
- Public users search, read, learn, and use tools inside Minh Triết Phương Đông.
- Public-facing research pages must not send visitors to third-party research websites, repositories, catalogues, social accounts, or external source URLs.
- Internal editorial records retain provenance, edition, institution, shelfmark, rights, page/folio, access date, and verification notes. These records are private editorial metadata and are not rendered as outbound links on public pages.
- Do not erase attribution or rights metadata to conceal provenance. Hide external destinations from public navigation while preserving a private audit trail.
- Do not copy restricted scans, scrape gated repositories, or publish third-party editions without permission or a valid public-domain/open licence. Unknown rights = metadata/research-only, not public facsimile.
- The founder's own authored scholarship and original editorial work must be separately versioned and labelled as project-authored. Never present an editorial reconstruction as an ancient witness.

## Product outcomes
1. One internal searchable library with independent workspaces for Khoa nghi, Sớ sách, Kinh Dịch, Tử Vi, Bát Tự, Phong thủy, Phật Số Học, Buddhist/Confucian/Daoist studies, and the three dictionaries.
2. Every manuscript/book witness has a private scan record, page sequence, image-region coordinates, transcription layers, readings, translations, annotations, variants, rights and review history.
3. Public-facing reading and lookup stay on the Minh Triết domain. No external source buttons or raw external URLs in the public UI.
4. A visitor can use the tools (where engines are implemented and tested) rather than merely read a catalogue page.
5. Every feature shows an honest state: catalogue, partial, transcription draft, reviewed, tested, released, or blocked.

## Scan and transcription data model
Keep immutable source images and all derived text in separate records. Never overwrite the image or original transcription.

### Entities
- Work: intellectual work/title, tradition, genre, language, claimed/verified author, date range, region, school, notes.
- Witness/Edition: a specific physical/digital copy; imprint, publisher, date, volume, fascicle, copy owner, shelfmark, completeness, missing leaves, repairs, provenance, rights status, permitted uses.
- ScanPage: witness_id, page_no, original folio label, image file checksum, dimensions, colour profile, scan quality, rotation, crop coordinates, sequence status.
- Region: page_id, bounding polygon/rectangle, column order, line order, region type (title, column, marginal note, seal, illustration, colophon, handwritten correction).
- Transcription: region_id, diplomatic text (as seen), normalized text, editor, confidence, unresolved glyphs, revision and review state.
- CharacterAlignment: image crop/region coordinates mapped to each transcription character or phrase; supports click-on-column and click-on-character navigation.
- Reading: text segment, Hán-Việt reading, Mandarin Pinyin with tone marks, optional other historically justified reading, reading basis and confidence. Pinyin is not the Hán-Việt reading and is not an automatic Nôm reading.
- Translation: word gloss, literal translation, idiomatic/ceremonial translation, explanatory translation, translator, revision, confidence.
- Annotation: Buddhist/Daoist/Confucian/folk terms, ritual function, allusions, person/place names, calendrical terms, formulae, variant readings.
- Variant: witness A/B, exact locus, variant text/image crop, editorial note; never silently merge editions.
- GlyphForm: character, script style (chân/khải, thảo, lệ, triện), exact sample image, calligrapher/source/edition, date, licence, confidence. Only verified samples; no AI-invented form presented as a historical exemplar.
- RightsRecord: owner, licence/permission, territory, term, permitted storage/OCR/display/download/derivative uses, evidence file, reviewer, review date.
- Review: editor, independent reviewer, decision, unresolved issues, signed/versioned record.

### Page interaction
- Viewer shows the complete page and numbered columns in original reading order.
- Clicking a column opens its high-resolution crop and aligned transcription.
- Clicking a character opens a glyph card with the exact source crop and available chân/khải, thảo, lệ, triện exemplars, each tied to its own witness and rights record.
- Side-by-side panels: diplomatic transcription | normalized text | Hán-Việt | Pinyin | literal translation | meaning translation | annotations | variants.
- Users can toggle page image / column crop / character crop. Text selection highlights the corresponding region; selecting a region highlights the corresponding text.
- OCR/HTR suggestions are drafts only. A human editor must accept or correct every uncertain character. Missing/damaged characters remain marked [khuyết] or an uncertainty marker; never auto-complete them.
- Export: private working TXT/JSON/CSV and print/PDF only where rights permit. Public export excludes private provenance fields and never exposes source URLs.

## OCR/HTR strategy — free-first, no paid API by default
- Phase A: establish the scan manifest and image QA; use user-provided files or openly licensed/public-domain images with verified rights.
- Phase B: deskew, crop, dewarp, contrast and binarization as reversible derivatives; preserve the original image byte-for-byte.
- Phase C: OCR/HTR engine adapter. Evaluate open-source engines against a hand-labelled benchmark of traditional Chinese/Hán Nôm pages. Do not claim cursive/thảo recognition is reliable until measured.
- Phase D: column segmentation, reading-order detection, text recognition, confidence scores and uncertainty queue.
- Phase E: editor correction UI with image-to-text alignment and per-character review.
- Phase F: independent review, versioned release and search indexing.
- No scan files or engine models are assumed to exist in this repository until verified. No paid cloud OCR, API key, credit, or subscription without explicit approval.
- Offline mode must remain available for reading locally stored cleared material. Cloud OCR/translation is a separate optional service and must not be required for the core library.

## Independent dictionaries
### Hán-Việt
Character and word entries; multiple readings; meanings by context; compounds; classical examples; usage; variant forms; source witness; editorial confidence. Keep Hán-Việt pronunciation distinct from Mandarin Pinyin.

### Hán ngữ / Pinyin
Simplified and traditional forms; tone-marked Pinyin; pronunciation/audio only if rights and assets are cleared; meanings; usage examples; grammar/collocations. Do not treat this dictionary as Hán-Việt.

### Hán Nôm
Nôm glyph and Unicode mapping where available; variant glyphs; phonetic/semantic components; readings (including multiple readings); source occurrences and page crops; context; meaning; confidence. Do not infer a reading from Mandarin Pinyin.

### Calligraphy forms
Separate glyph specimen collection for chân/khải, thảo, lệ and triện. Record actual exemplar, source, calligrapher, date, edition and rights. The Điền Anh Chương corpus is a possible source only for forms actually by that calligrapher; other verified calligraphers may supply other forms. Do not misattribute all styles to one person.

## Separate research workspaces

### Khoa nghi — its own catalogue and editorial series
Keep each tradition, school, region and witness separate. Research tracks include:
- Buddhist ritual families: Thủy Lục chư khoa 水陸諸科; Pháp Sự; Tạp Tiếu chư khoa; Thiền môn; Cúng Phật khoa 供佛科; Khoa Thỉnh Phật; Tiếp Linh; Triệu Linh; Chúc Thực; Chẩn Tế; Cầu Siêu; Dược Sư; Vu Lan.
- Daoist ritual families: Kỳ Thiên; giải hạn; công văn; an vị; tạ lễ; tinh tú/bản mệnh where supported by a witness.
- Folk/local ritual families: Thành Hoàng; Thổ Công; Hậu Thổ; Sơn Trang; Tứ Phủ; gia tiên; local village and temple forms.
- Every item gets its own record; do not make one generic ritual sequence from unrelated traditions. Record officiant, occasion, prerequisites, sequence, objects, invocations, music/procession if present, regional variants, and restrictions.
- Named source titles already raised: Thủy Lục chư khoa (digitalized 1894, three volumes as a reported lead requiring witness verification); Công văn tâm nang diệu ngữ 攻文心囊妙語 (volumes 2–3/mục lục as a reported lead); Cúng Phật khoa 供佛科. Keep titles distinct; verify exact title, edition and page evidence before claiming a full transcription.

### Sớ sách — independent from Khoa nghi
Document genres separately: sớ, điệp, trạng, tấu, biểu, văn trình, công văn and mixed collections. Separate Buddhist, Daoist, Tứ Phủ/Đạo Mẫu, Trần Triều, ancestor/household, folk and regional traditions. Preserve the exact witness and formulae.

#### Sớ and ritual forms explicitly named by the Founder
- Tứ Phủ / Đạo Mẫu / Trần Triều: Sớ Công Đồng Tứ Phủ; Tam Tòa Thánh Mẫu; Ngũ Vị Tôn Ông; Tứ Phủ Chầu Bà; Tứ Phủ Thánh Hoàng; Tứ Phủ Thánh Cô; Tứ Phủ Thánh Cậu; Quan Hoàng Bảy (Bảo Hà); Quan Hoàng Mười (Nghệ An); Cô Bơ (Thoải Phủ); Cô Chín (Sòng Sơn); Chầu Lục; Bà Chúa Kho; Chúa Thác Bờ; Đức Thánh Trần (Trần Triều); Chúa Sơn Trang; Tiễn Căn–Trả Nợ Tào Quan; Bán Khoán.
- Annual/household: Giao Thừa (Trừ Tịch); Tân Niên; Dâng Sao Giải Hạn (Cửu Diệu tinh quân); Giải Tam Tai; Giải Thái Tuế; Phúc Thọ; Táo Quân; Tất Niên; Rằm–Mùng 1 (Sóc Vọng).
- Other previously named forms to be maintained as separate research targets: cầu an/cầu giải hạn; cầu siêu; giao thừa; cúng cha mẹ; cúng cha mẹ–người xuất gia; tụng Dược Sư; chẩn tế; cúng ngọ; điệp cầu siêu/điệp kỵ; điệp tạ Hậu Thổ; sớ nhập tự; Vu Lan; tuần thất; bách nhật; Phật Đản; Thành Đạo; vía Phật; trai đàn; Thủy Lục; cầu tài; khai trương; nhập trạch; hỷ sự; tang sự; húy nhật; tạ lễ; cầu phúc; giải kết; tạ Thổ Công; bản mệnh; tinh tú.
- Historical catalogue counts such as 152/181 entries are not accepted as verified distinct titles until deduplicated against actual witnesses. Do not inflate the count.

#### Seven-layer editorial output for every sớ/điệp/text
1. Original scan/image and witness/page identifier.
2. Diplomatic transcription preserving original spelling, layout and gaps.
3. Hán-Việt reading, line by line.
4. Mandarin Pinyin with tone marks, only where applicable and independently checked.
5. Word-by-word gloss and literal translation.
6. Ceremonial/idiomatic meaning translation.
7. Annotation: terminology, allusions, ritual use, completion instructions, variants, editorial notes and confidence.

Each record must also include the genre, tradition, school, region, occasion, date, intended recipient/deity/ancestor, user-fill fields, sequence of use, edition, rights, editor and reviewer. No fabricated complete text.

### Kinh Dịch — research and interactive divination
- Distinguish Zhouyi text, Ten Wings, commentarial traditions and later divination schools.
- 64 hexagrams: binary line structure, upper/lower trigrams, sequence, names, judgments, line statements, image, commentarial layers, traditional interpretations and modern reflective prompts.
- Separate engines: yarrow-stalk method, three-coin method, time-based Mei Hua, and Liu Yao only when their rules are explicitly documented. Never merge methods or silently mix line-changing conventions.
- Every engine needs deterministic formulas, calendar/time assumptions where relevant, worked examples, edge cases and independent test vectors.
- User experience: choose method, enter/generate cast, show primary hexagram, changing lines and relating hexagram where applicable, then show text and layered interpretation. No guaranteed prediction claims.

### Tử Vi
- Intake for birth date, exact/approximate birth time, birthplace/timezone, calendar convention and gender setting only when relevant to the selected school; consent and data minimization.
- Calendar conversion, chart generation, 12 palaces, stars, transformations, major/minor cycles, school differences, worked examples and audit of calculation.
- Separate chart-calculation engine from interpretive narrative. Provide an understandable personal report and uncertainty where birth time or calendar is uncertain.

### Bát Tự – Tứ Trụ
- Solar-term boundaries, timezone/location, true solar time policy, lunar/solar date handling, four pillars, stems/branches, hidden stems, ten gods, five phases, luck pillars and school-specific rules.
- Test vectors around solar-term boundaries, midnight, timezone and leap/calendar edge cases. Calculation engine separate from interpretation.

### Phong thủy
- Loan Đầu and Lý Khí separate. Distinguish schools and compass systems; record north reference, building orientation, survey assumptions, environment and date.
- Personal and property assessment must show observed inputs and traditional interpretive rules separately; no unsupported guarantee.

### Phật Số Học / Duyên Khởi Số Học
- Mark as the Minh Triết project's proposed research framework, not a claim that the formula appears in Buddhist scripture.
- Publish definitions, axioms, formulas, worked examples, falsification/limitations, reproducibility, peer critique and ethical use.
- Keep numerological symbolism, Buddhist doctrinal analysis, psychology and empirical evidence as separate layers.

## Customer-facing personal tools
- One consistent intake journey with separate modules for Tử Vi, Bát Tự, Phong thủy, Phật Số Học, Kinh Dịch/quẻ bói and related learning.
- Explain required input, why it is needed, privacy, method/school, calculation status and limits.
- Produce a complete report only when the relevant calculation engine and content have passed tests; otherwise label as preview/research prototype.
- Provide learning and self-reflection, not deterministic fate claims, medical diagnoses, financial promises or guaranteed outcomes.

## Public link and brand rules
- No public outbound source links. Public UI may show bibliographic names and edition metadata without clickable external destinations.
- Internal editorial database keeps full provenance and rights evidence.
- No link to the YouTube channel with approximately 4,180 subscribers previously found; Founder explicitly says it is not theirs. No ownership claim, account modification, or use of its audience metrics.
- Do not link personal TikTok “Nhật ký của Nam”. Only link social accounts after the Founder verifies exact account ownership.
- Beacons, Facebook, TikTok, YouTube and external contact actions are all considered outbound links and require explicit ownership/approval before publication.

## Daily operating loop and deliverables
- Daily 06:00 Asia/Ho_Chi_Minh: review project status and select one bounded research/content/data deliverable; do not modify accounts, spend money, merge or deploy.
- 15:00: report completed outputs, files/records changed, evidence, blockers and next task.
- 19:00: independent audit, tests, correction list and next-day queue.
- Each run must create or update a concrete artifact (chapter, transcription batch, dataset, test suite, content script or issue), not only a status report.
- Keep the Antigravity remote agent inactive until Founder has connected it and approved permissions. Existing ChatGPT reports/reminders do not constitute autonomous code execution.
- Work order for 2026-12-13: (1) freeze public outbound-link policy and brand identity; (2) define scan vault and character alignment; (3) build one complete vertical slice from one rights-cleared scan page to image crop, transcription, Hán-Việt, Pinyin, translation and review; (4) enumerate all Sớ/Khoa nghi items and classify verified vs unverified; (5) define testable Kinh Dịch, Tử Vi, Bát Tự, Phong thủy and Phật Số Học engines; (6) expand livestream scripts from complete research material.
