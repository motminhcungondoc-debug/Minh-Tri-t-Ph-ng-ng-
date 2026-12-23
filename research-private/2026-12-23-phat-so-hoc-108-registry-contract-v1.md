# Phật Số Học 108 — Registry contract

Status: PRIVATE / RESEARCH DRAFT  
Branch: research/han-nom-science-foundation-2026-12-23

## Founder-supplied schema adopted

The registry item contract is stored at:
`data/phat-so-hoc/schemas/registry-item.schema.json`

The schema preserves the Founder-defined fields and 108-item identifier range:
- `PSH-001` through `PSH-108`
- `index` 1 through 108
- operational definition, knowledge type, provenance, review state, reflection prompt, counter-reading and interpretation limits.

## Validation refinements

1. Uses JSON Schema Draft 2020-12 and a full schema URI.
2. Rejects undeclared top-level and provenance fields to prevent silent schema drift.
3. Requires non-empty operational definitions, prompts, counter-readings and citation keys.
4. Constrains source types for canonical Buddhist terms and project-authored reflections.
5. Keeps the interpretation-limits default as documentation. JSON Schema validators do not populate defaults; authoring/build code must insert it explicitly.
6. The identifier suffix must equal the numeric index. Portable JSON Schema does not reliably express this cross-field string/integer equality, so an application-level invariant test is required.
7. A scholar-audited status must point to a real reviewer/audit record in a separate review ledger; the enum alone is not proof of review.

## Knowledge classification rules

- `canonical_buddhist_term`: use only for a term whose canonical or scholarly provenance is cited. Do not label a project-created reflective phrase as a Buddhist canonical term.
- `project_authored_reflection`: clearly identify it as an original Minh Triết composition; it is not a Buddhist doctrine or validated psychological construct.
- `east_west_dialogue_note`: compare traditions without claiming equivalence. Cite each side independently and state the limits of the comparison.

## Provenance requirements

Each citation key must resolve to a maintained source record containing, as applicable:
- author/editor or canonical collection;
- exact work, chapter/section, volume/page or stable locator;
- edition, translator and publication data;
- source type and language;
- rights/license evidence and access date;
- notes on variant readings or translation uncertainty.

A rights label such as `public_domain` must be supported by jurisdiction and edition-level review. The age of an ancient work does not automatically make a modern translation or edited edition public domain.

## Review workflow

`unverified` → `draft_reviewed` → `scholar_audited`

Transitions require recorded evidence. Do not upgrade review status merely because an AI model generated or checked the text.

## Safety and interpretation

Every entry is for education and reflective inquiry. It must not be used to diagnose mental or physical health, infer intelligence or fixed personality, or predict fate. Counter-readings must present a plausible alternative interpretation or a reason the proposed interpretation may not hold.

## Important

This schema validates data shape, not factual accuracy, Buddhist orthodoxy, scholarly quality, rights clearance or empirical validity. The 108 registry is not complete until all 108 records, source records, independent reviews and tests exist.
