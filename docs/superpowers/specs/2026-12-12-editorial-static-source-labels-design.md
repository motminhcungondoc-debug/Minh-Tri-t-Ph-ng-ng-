# Editorial source labels — design note

Date: 2026-12-12
Status: Implemented on feature branch; pending CI and review.

## Intent
Keep Biên khảo pages readable without sending visitors away through outbound hyperlinks. Source institutions and publication names remain visible as static text.

## Approaches
1. Keep all outbound links — rejected because the owner explicitly asked for static source names.
2. Remove every hyperlink, including internal navigation — rejected because it would break the site's own navigation and article discovery.
3. Convert external source anchors to plain text while preserving internal links, image URLs, schema metadata and source wording — selected.

## Scope
- Editorial index and the six published research/trend pages.
- Research-center index where the external bibliography is displayed.
- No change to image loading, canonical URLs, JSON-LD schema identifiers, internal navigation or sitemap.

## Acceptance
- No external HTTP(S) anchor remains in the covered pages.
- Source names remain readable as plain text.
- Internal links still work.
- CI/build passes before merge.
- This branch is not merged or deployed automatically.
