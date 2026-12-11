# Minh Triết — Research Source Atlas: Hán-Nôm, ritual texts, calligraphy and PWA

- Research date: 2026-12-11
- Branch: `research/han-nom-source-atlas-2026-12-11`
- Parent: `feature/han-nom-research-library-v0.1` at `76a697d03089e7ed1f6be0af359be3a96b6756a9`
- Scope: source discovery, item-level bibliography, reuse rights, text-encoding standards, fonts and offline PWA.
- This is a research inventory, not a statement that every listed source is licensed for redistribution.
- The machine-readable registry is `preview-site/data/source-register.json`. It now contains 62 source records. Original source files and existing dictionary entries were not overwritten.

## 1. Executive findings

1. A concrete Vietnamese ritual-book lead is available: **水陸諸科 — Thủy Lục chư khoa**, catalogued by the National Library of Vietnam in four volume records: R.1052 (q.1, 54 pages, 1924), R.1053 (q.2, 66 pages, 1924), R.1373 (q.3, 72 pages; date not established from the record inspected), and R.1054 (q.4, 60 pages). The catalogue descriptions identify ritual sections including Nghênh sư, Thỉnh kinh, Triệu linh, Phóng sinh, Mông Sơn and Phóng đăng. These are strong bibliographic leads, but **not yet an image-reuse permission**.
2. A particularly valuable Hán-Nôm comparative collection is Kyoto University's **Cảnh Phước Collection**: 98 printed and manuscript religious items, estimated late 19th to mid-20th century. It includes two catalogued Hán-Nôm witnesses titled 慈悲水懺法: RB00034036 (49 leaves) and RB00034054 (34 leaves). This is excellent for variant comparison. The item records route reuse inquiries to CSEAS Library; CSEAS policy requires prior consent for secondary use. Therefore the images remain link-only until written permission is obtained.
3. Dartmouth's **Sino-Viet Ritual Texts**, Codex 003209, describes three unique Chinese/Nôm ritual manuscripts, one dated 1924, concerning death, healing and natural disasters. This is a high-value research lead; originals are held at Rauner Special Collections and image/reproduction permission has not been established.
4. The British Library EAP Vietnam catalogue includes EAP219/1, an unregistered Hán-Nôm collection (105 files / 19,039 TIFF images), and EAP219/1/1, *Việt Nam Phật điển tùng san* (1943; 695 TIFF images). The EAP access principles distinguish free research access from commercial reuse, which is referred back to owners/archival partners.
5. CBETA has a directly relevant digital ritual text: **X74 No.1497 法界聖凡水陸勝會修齋儀軌**, six fascicles, plus **J19 No.B044 諸經日誦集要**, which includes 蒙山施食. CBETA's default terms are CC BY-NC-SA 4.0 for applicable texts, with named exceptions. This makes CBETA useful for a controlled non-commercial research prototype, **not a safe commercial product corpus without separate permission**.
6. The current five Nôm sample entries point to VNPF's dictionary. VNPF's terms reserve rights in its website resources and require prior written permission for republication, modification, distribution or commercial use. Keep the existing sample intact as historical project data, but do not expand or publish a derivative corpus until rights are resolved or entries are independently re-authored from sources that permit reuse.
7. The current font coverage file lists only 17 code points for HanaMinA/B and claims OFL 1.1, but no separate font license/notice file was found at the expected paths in the repository. Add the exact upstream license and attribution before a release. Use Noto CJK for normal multilingual UI; retain HanaMin as a rare-glyph fallback only after its license bundle and actual font coverage are verified.
8. The PWA's next scholarly step is not simply more text. It needs a record model for **work → witness/edition → digital surrogate → rights → diplomatic transcription → normalized transcription → readings → translation layers → annotations → critical apparatus**. TEI P5 and IIIF are the best standards to align with.

## 2. Primary Hán-Nôm and Vietnamese archival sources

| Source | What it contributes | Rights / use decision |
|---|---|---|
| [National Library of Vietnam — Kho tàng thư tịch cổ Hán Nôm](https://hannom.nlv.gov.vn/) | Catalogue records, shelfmarks, digitized manuscripts and imprints | Catalogue and links are research leads; confirm image rights per item |
| [Thủy Lục chư khoa q.1, R.1052](https://hannom.nlv.gov.vn/hannom/cgi-bin/hannom?a=d&d=CdjlbdgGlQRXVXxw1924&e=-------vi-20--1--txt-txIN%7CtxME------) | 1924, Hưng Phúc Tự, Bắc Ninh; 54 pages | Link/cite; no image redistribution permission verified |
| [Thủy Lục chư khoa q.2, R.1053](https://hannom.nlv.gov.vn/hannom/cgi-bin/hannom?a=d&d=CdjlbdgGlQRXVXxx1924&e=-------vi-20--1--txt-txIN%7CtxME-NLVNPF%252D0108-----) | 1924; 66 pages | Link/cite; no image redistribution permission verified |
| [Thủy Lục chư khoa q.3, R.1373](https://hannom.nlv.gov.vn/hannom/cgi-bin/hannom?a=d&d=CdjlbdgGlQRXXaOm&e=-------vi-20--1--txt-txIN%7CtxME-NLVNPF%252D0108-----) | 72 pages | Publication date must be checked from the witness itself |
| [Thủy Lục chư khoa q.4, R.1054](https://hannom.nlv.gov.vn/hannom/cgi-bin/hannom?a=d&d=CdjlbdgGlQRXVXxz&e=-------vi-20--1--txt-txIN%7CtxME-NLVNPF%252D0108-----) | 60 pages; catalogue describes Phóng sinh, Mông Sơn and Phóng đăng sections | Link/cite; no image redistribution permission verified |
| [Digitizing Việt Nam — Hán-Nôm Collection](https://www.digitizingvietnam.com/vi/our-collections/han-nom-collection) | About 1,100 rare texts from NLV, Thắng Nghiêm and Phổ Nhân; integrated discovery | Discover and cite; inspect item-level rights |
| [Digitizing Việt Nam — Hán-Nôm Research Hub](https://www.digitizingvietnam.com/en/research/han-nom) | Unified lookup, OCR, dictionary, date converter, MARKUS/IMMARKUS research tools | Use as external research tools; verify output and terms |
| [VNPF Digital Library](https://lib.nomfoundation.org/) | NLV, Thắng Nghiêm and Phổ Nhân digital collections | VNPF terms apply; do not bulk-download or republish without written permission |
| [VNPF Terms of Use](https://pilot-www.nomfoundation.org/About-the-Foundation/Terms-of-use?uiLang=vn) | Explains limits on copying, editing, republishing, distribution and commercial use | Treat source images/data as restricted until written authorization |
| [Vietnamica](https://carto.vietnamica.online/) | 20,980 EFEO Vietnamese stele rubbings (1910–1944) | Collection attributed to the Institute of Hán-Nôm Studies; request permission for images |
| [Temple University — Vietnam Nôm Manuscripts](https://digital.library.temple.edu/digital/collection/p16002coll24) | Digital facsimiles from collaboration with Thừa Thiên Huế General Library | Item example uses InC-RUU / private study, scholarship and research; contact Temple for reproduction |
| [British Library EAP Vietnam](https://searcharchives.bl.uk/?f%5Bcollection_area_ssi%5D%5B%5D=Endangered+Archives+Programme&f%5Brelated_places_ssim%5D%5B%5D=Vietnam%2C+Asia&per_page=100&search_field=all_fields&sort=hierarchy) | EAP219 Hán-Nôm materials and 1943 Vietnamese Buddhist Scriptures | Research access; commercial permissions referred to archive owners/partners |
| [Yale — Maurice Durand Collection](https://guides.library.yale.edu/c.php?g=296172&p=1976564) | Hán-Nôm manuscripts, woodblocks, handwritten copies, photos and research notes | Finding aid and research lead; reproduction request required |
| [Mộc bản triều Nguyễn](https://mocban.vn/en/about-us/significant-collections/) | 34,619 boards / 55,320 sides, 1802–1945; history, law, religion, literature and language | Catalogue/reading-room lead; image reuse permission not established |
| [Columbia — Vietnamese Hán-Nôm Digital Collection](https://dlc.library.columbia.edu/npf_vietnamese) | Current stewardship of the NPF collection | Check rights statement on each item; public viewing is not a blanket reuse license |

## 3. Ritual manuscripts and the best next sample

### A. Vietnam-first candidate: Thủy Lục chư khoa

Keep the four NLV records together as a **multi-volume work with four witness/volume records**, not as four unrelated titles. The metadata already supplies shelfmarks and useful content summaries. Next research steps:

- Record each volume's shelfmark, digitization ID, page count, physical dimensions, printing method, colophon, temple/publisher, place and date.
- Inspect the title page, preface, colophon and representative pages for each volume; do not infer q.3's date from q.1/q.2.
- Compare section titles and order across volumes; make a table of ritual units and page/leaf locators.
- Request written permission from the rights holder/collection steward for research copies, transcription, edited excerpts, web display and any later commercial use separately.
- If permission is not granted, keep catalogue metadata, scholarly citations and external links only.

### B. Strong comparative Hán-Nôm witnesses: Kyoto Cảnh Phước

- [Cảnh Phước Collection](https://rmda.kulib.kyoto-u.ac.jp/en/collection/cseas/canhphuoc)
- [慈悲水懺法 RB00034036](https://rmda.kulib.kyoto-u.ac.jp/item/rb00034036): Chinese and Vietnamese; 49 leaves; Hán-Nôm manuscript; shelfmark IV WS||040.
- [慈悲水懺法 RB00034054](https://rmda.kulib.kyoto-u.ac.jp/item/rb00034054): Chinese and Vietnamese; 34 leaves; Hán-Nôm manuscript; shelfmark IV WS||058.
- [CSEAS Site Policy](https://kyoto.cseas.kyoto-u.ac.jp/en/site-policy/): prior consent is required for reproduction, reprint, alteration, distribution and public transmission.

These are more useful than an unproven generic ritual sample because two separately catalogued witnesses of the same title allow actual comparison. They are **not yet cleared for publication**.

### C. Additional comparison leads

- [Dartmouth Sino-Viet Ritual Texts](https://www.library.dartmouth.edu/digital/digital-collections/sino-viet-ritual-texts), Codex 003209: three manuscripts, Chinese and Nôm; one dated 1924. Ask for image/reproduction permission and item metadata.
- [British Library EAP219](https://searcharchives.bl.uk/?f%5Bcollection_area_ssi%5D%5B%5D=Endangered+Archives+Programme&f%5Brelated_places_ssim%5D%5B%5D=Vietnam%2C+Asia&per_page=100&search_field=all_fields&sort=hierarchy): investigate *Việt Nam Phật điển tùng san* (1943), 695 TIFF images, and determine whether it contains a suitable ritual unit.
- [CBETA X74 No.1497](https://tripitaka.cbeta.org/mobile/index.php?index=X74n1497): *法界聖凡水陸勝會修齋儀軌*, six fascicles. This is a strong comparative Chinese ritual text but not a Vietnamese witness.
- [CBETA J19 No.B044, fascicle 3](https://taipei3.cbeta.org/sutra/JB044_003.php): includes *蒙山施食*. Useful for a small non-commercial pipeline test if the exact item is covered by CBETA's default CC BY-NC-SA 4.0 and no exception applies.
- [CBETA copyright declaration](https://cbeta.org/copyright): non-commercial ShareAlike terms apply by default, with excluded collections listed separately. Do not put CBETA-derived content into a commercial corpus without written permission.

**Recommendation:** keep Thủy Lục chư khoa as the Vietnam-first research dossier; use RB00034036/RB00034054 as comparison witnesses after permission. If an immediate text-processing test is needed, use a short CBETA excerpt only in a non-commercial research branch and label its license clearly. Do not present it as a Vietnam-specific edition.

## 4. Text corpora and reference works

| Source | Best use | Important limit |
|---|---|---|
| [Unicode Unihan / UAX #38](https://www.unicode.org/reports/tr38/) | Code points, radical/stroke metadata, Mandarin, Vietnamese readings, variants and source indices | Not a complete Hán-Việt dictionary; store Unihan version and property provenance |
| [Chinese Text Project](https://ctext.org/) | Discover classical Chinese texts, compare wording and locate references | Its FAQ prohibits bulk automated downloads and republication without permission; use as reference/link only |
| [CBETA](https://cbeta.org/en/) | Chinese Buddhist canon and ritual literature in XML/TEI-like formats | Default CC BY-NC-SA 4.0 with exceptions; not commercially reusable by default |
| [Buddhist Digital Resource Center](https://www.bdrc.io/access-policies/) | Buddhist manuscripts, catalogues and open-access works | Only item-marked Open Access/Public Domain materials may be reused; some materials are restricted for copyright or cultural reasons |
| [Kanripo](https://www.kanripo.org/) | Premodern Chinese corpus across classics, histories, Daoist and Buddhist canons | Confirm the license of the actual repository snapshot and each item |
| [Digitizing Việt Nam external archives](https://www.digitizingvietnam.com/en/research/han-nom/external-archives) | Discovery map to Vatican, Yale, British Library, Temple, Kyoto, Internet Archive, BULAC, EFEO and more | Discovery index, not a blanket rights license |
| [Shidian Guji / 识典古籍](https://www.digitizingvietnam.com/en/research/han-nom/external-archives) | Search and collate Chinese editions against scans | External platform; check terms and item rights |
| [VNPF Nôm dictionaries](https://nomfoundation.org/nom-tools/Nom-Dictionary?uiLang=en) | Lexical research, readings, variants and attestations | Do not copy entries wholesale into a distributable corpus without permission |
| [Nôm Na Việt](https://nomnaviet.com/en/about) | Benchmark dictionary, OCR, conversion and search experience | Competitor/source for feature research; no copying data or UI |
| [Hán Thông](https://play.google.com/store/apps/details?id=com.hanthong) | Benchmark Pinyin, Bopomofo, Hán-Việt and offline lookup | Competitor benchmark only |

## 5. Scholarly encoding and image-viewer standards

- [TEI P5 Header](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/HD.html): bibliographic and revision metadata for the digital text.
- [TEI P5 Primary Sources](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/PH.html): facsimiles, transcription, damage, uncertain readings, additions, deletions and layout.
- [TEI P5 Critical Apparatus](https://www.tei-c.org/release/doc/tei-p5-doc/en/html/TC.html): witnesses and variant readings.
- [IIIF API specifications](https://iiif.io/api/): Image API 3 and Presentation API 3 for zoomable page images, multi-page objects and linked annotations.
- [Unicode Normalization FAQ](https://www.unicode.org/faq/normalization.html): use NFC for general search normalization; do not replace the archival original with NFKC, which can erase compatibility distinctions.

### Recommended data model

1. **Work**: abstract work/title, alternate titles, tradition, language/script, work-level bibliography.
2. **Witness**: physical manuscript/print edition, shelfmark, repository, date, place, colophon, material, foliation, condition.
3. **Digital surrogate**: image URI, IIIF manifest/canvas, scan provider, image version, checksum, access route.
4. **Rights record**: rights holder, license, allowed purposes, commercial permission, derivative permission, image permission, attribution, evidence URL, review date.
5. **Diplomatic transcription**: exact character forms and layout; preserve uncertainty and gaps.
6. **Normalized transcription**: a separate layer with a change log; never overwrite diplomatic text.
7. **Readings**: Hán-Việt, Mandarin Pinyin, Nôm readings, alternate readings, source and confidence.
8. **Translation layers**: literal translation, idiomatic translation, editorial paraphrase, each with author/reviewer and version.
9. **Annotations**: glossary, historical persons, places, doctrinal and ritual terminology, citations and confidence.
10. **Critical apparatus**: witness-by-witness variants, line/leaf location, responsible editor and rationale.
11. **Editorial events**: who changed what, when, why, and approval status.
12. **Publication package**: exact files/records cleared for a specific distribution channel and license.

## 6. Fonts, glyphs and multilingual UI

- [Noto CJK source](https://github.com/notofonts/noto-cjk) and [font license notes](https://github.com/notofonts/noto-cjk/blob/main/Sans/README-third_party.md): good base for Simplified Chinese, Traditional Chinese, Japanese and Korean UI; choose region-specific faces rather than one generic Han font.
- [HanaMin / Hanazono](https://glyphwiki.org/hanazono/): useful fallback for rare CJK and Nôm glyphs. The project publishes Hanazono Font License and SIL OFL 1.1 options; preserve the exact upstream LICENSE and Reserved Font Name terms.
- Current project file `preview-site/fonts/font-coverage.json` lists only 17 code points and reports OFL 1.1. No `LICENSE.txt`, `OFL.txt` or `NOTICE.txt` was found at the expected font paths in the feature branch. Release blocker: add the correct license text and attribution from the exact font source/version, then pin hashes for the bundled subsets.
- Use Unicode code point and variation-sequence-aware display tests. A font that renders the base code point does not guarantee the correct regional glyph form or every rare extension character.
- Use explicit HTML language tags: `vi`, `en`, `ja`, `zh-Hans`, `zh-Hant`. Keep the UI language separate from the source language and script of a historical text.

## 7. Calligraphy and image sources

- [The Metropolitan Museum of Art Open Access](https://www.metmuseum.org/hubs/open-access): selected public-domain artwork images and metadata are CC0; filter for Open Access on each work record.
- [Wikimedia Commons Chinese calligraphy](https://commons.wikimedia.org/wiki/Category:Chinese_calligraphy): useful discovery index only; inspect each file's own author, source, license, attribution and ShareAlike conditions.
- [Kyoto reuse guide](https://rmda.kulib.kyoto-u.ac.jp/en/reuse): some collections permit reuse with attribution and a direct link; CSEAS-held materials follow their own rights route, so do not apply the Main Library's permission to all collections.
- No generated or generic calligraphy image should be attributed to a historical calligrapher. For the first implementation, show Unicode text, style descriptions and side-by-side font/glyph variants; add artwork only after item-level rights clearance.

## 8. PWA and offline engineering references

- [MDN PWA Caching](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching): install-time precache, runtime cache and user-requested offline downloads.
- [IIIF](https://iiif.io/api/): load facsimiles remotely only when the source allows it; do not silently cache/re-host restricted images.
- Separate cache groups: app shell, fonts, public metadata, distributable texts and user-created local workbench records. Do not cache content whose license forbids redistribution or local copies.
- Every content bundle should include `source_ids`, `rights_status`, `license_id`, `version`, `checksum` and `updated_at`.
- On a new content release, bump the Service Worker cache version and verify the old cache is retired without deleting local user work.
- Test airplane mode after a clean install and after one successful online visit; test update activation, missing assets, storage pressure, corrupted JSON, slow CPU and low-memory devices.

## 9. Immediate release blockers and corrective work

| Priority | Gap | Required action |
|---|---|---|
| P0 | VNPF-derived five Nôm sample entries lack redistribution permission | Keep original file preserved; do not expand or publish derivative entries. Create a separately approved clean sample from independently licensed material or obtain written permission |
| P0 | HanaMin license file/notice absent at expected paths | Add exact upstream license/attribution, verify version and hashes; rerun font coverage |
| P1 | No item-level rights for NLV Thủy Lục scans | Request written permission covering research, transcription, web display, derivatives and commercial future use separately |
| P1 | Kyoto Cảnh Phước items route rights to CSEAS | Request written permission for RB00034036 and RB00034054; retain link-only until approval |
| P1 | Dartmouth and British Library scans not cleared | Ask each holding institution/partner for the exact intended use |
| P1 | CBETA default is non-commercial ShareAlike | Restrict to internal non-commercial research or secure a separate commercial license |
| P1 | Source records are not yet item-level linked to a work/witness model | Add `work_id`, `witness_id`, `manifest_uri`, `rights_evidence` and per-field provenance in a new schema version |
| P1 | Mobile QA on the latest branch was still running in last observed status | Re-check run #82 and inspect screenshots/logs; then test a physical Android device |
| P1 | Render cannot clone the private GitHub repository | Connect GitHub private repo in Render's Git provider settings; do not make repository public to bypass this |
| P2 | UI translations and CJK regional glyph forms not fully tested | Add locale snapshots and glyph specimen pages for VI/EN/JA/zh-Hans/zh-Hant |

## 10. Development sequence

1. **Source/rights gate**: complete the 62-entry source registry, item-level rights matrix, license evidence and source review dates.
2. **Data model**: version the schema for Work, Witness, Digital Surrogate, Rights, Transcription, Translation, Apparatus and Editorial Event.
3. **Nôm data safety**: preserve the existing VNPF-derived sample as a historical artifact; create a separate clean dataset only after rights/independent-source approval.
4. **Text sample**: select either (a) a permitted NLV/Kyoto scan after written permission, or (b) a CBETA non-commercial sample for a clearly segregated research-only pipeline. Do not call either a cleared commercial corpus prematurely.
5. **Viewer**: IIIF manifest + page/canvas locator + line/zone anchors; link transcription to exact page and region.
6. **Dictionary**: keep Hán/Nôm separate; enrich Hán with versioned Unihan fields; enrich Nôm only with source records that permit the intended use; add radical/stroke/variant search without collapsing original forms.
7. **Calligraphy**: first build specimen viewer and glyph comparison; only add art assets with per-file rights and attribution.
8. **PWA**: split offline bundles by rights and size; add cache invalidation, import/export, storage diagnostics and device QA.
9. **Editorial QA**: two-person review for uncertain characters, independent reading verification, translation review and change log.
10. **Release**: public review site only after P0 blockers, file allowlist, license audit, secret scan, actual browser checks and explicit owner approval.

## 11. Current conclusion

A large set of useful research sources has now been identified and recorded, including actual Vietnamese ritual-book catalogue records and two separately catalogued Hán-Nôm manuscripts of 慈悲水懺法. The missing part is no longer simply "find a scan"; it is obtaining and documenting the **right to use that scan for the exact distribution purpose**. Until that is done, the responsible product is a research catalogue with links, metadata and locally authored notes—not a republished scan archive.

No existing source data, original dictionary file, main branch, or PR #2 was merged or overwritten during this research pass.


## 12. Machine-readable witness and rights register — implementation update

A separate data layer has now been added without changing the existing sample dictionaries or the existing classical-text record schema:

- `preview-site/data/research-witness-register.json` — six research work/collection records and ten individual witness records:
  - Thủy Lục chư khoa: four NLV volumes.
  - 慈悲水懺法: two Kyoto Cảnh Phước witnesses.
  - Dartmouth Sino-Viet Ritual Texts, Codex 003209.
  - CBETA X74 No.1497.
  - CBETA J19 No.B044 / 蒙山施食.
  - British Library EAP219 / 1943 Buddhist scriptures.
- `preview-site/data/schemas/research-witness-register.schema.json` — a separate JSON Schema for work, witness, digital surrogate and rights metadata.
- `scripts/validate-research-atlas.mjs` — checks unique work/witness IDs, resolvable source IDs, HTTPS catalogue/evidence links, allowed rights statuses, review dates and the prohibition on importing local scans before rights clearance.
- `.github/workflows/validate-preview.yml` — includes the new research-atlas validator and the research branch in the workflow path configuration.

Manual runtime-equivalent validation after the last commit: JSON/schema parse PASS; 62 source IDs; six work/collection records; ten witnesses; zero unresolved source IDs or rights-field issues. GitHub Actions did not return a run associated with the new research-branch head at the time of this check, so this is **not reported as a CI PASS**. The existing PWA branch's latest mobile browser QA run #82 did pass separately.

The witness register is not yet wired to a new visible screen and is not yet added to the Service Worker cache. This is intentional: do not ship unused research metadata to the offline bundle before the UI consumes it. The next implementation task is a source/witness browser with explicit rights badges and links, then cache-version and offline tests.
