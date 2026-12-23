# DEEPSEEK TASK ORDER — INDEPENDENT SCHOLARLY RED-TEAM REVIEW

- Date: 2026-12-23
- Project: Minh Triết Phương Đông
- Repository: `motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-`
- Working branch: `research/han-nom-science-foundation-2026-12-23`
- Related PR: #104 (DRAFT; do not merge)
- Status: PRIVATE HANDOFF / REQUEST FOR INDEPENDENT REVIEW
- Role: independent critical reviewer; do not act as author of record or claim a human-scholar review.

## 1. Assignment — deliberately separate from Gemini's code task

Conduct an independent scholarly and methodological red-team review of the Minh Triết 10D research foundation. Gemini's bounded task is the Phật Số Học 108 prototype/code audit. Your task is to challenge the intellectual architecture, evidence discipline, source quality, cross-disciplinary reasoning and overclaim risks. Do not duplicate Gemini's implementation work.

Read first:
1. `research-private/2026-12-23-minh-triet-interdisciplinary-scholarship-charter-v1.md`
2. `research-private/2026-12-23-minh-triet-editorial-constitution-10d-v1.md`
3. `research-private/2026-12-23-minh-triet-foundational-essay-wisdom-and-evidence-v1.md`
4. `research-private/2026-12-23-classical-wisdom-comparative-dossier-v1.md`
5. `research-private/2026-12-23-mencius-1a7-multilens-case-study-v1.md`
6. `research-private/2026-12-23-minh-triet-work-ownership-no-overlap-matrix-v1.md`
7. `research-private/2026-12-23-phat-so-hoc-108-registry-contract-v1.md`
8. `data/phat-so-hoc/schemas/registry-item.schema.json`

## 2. Review questions

### A. Intellectual honesty and conceptual distinctions
- Are Confucian, Daoist, Buddhist, Indian, Greek and modern philosophical traditions represented in their own historical terms rather than collapsed into a synthetic doctrine?
- Are terms translated consistently, with important disagreements and textual variants preserved?
- Does the work distinguish primary text, later commentary, modern scholarship, project-authored synthesis, hypothesis and empirical finding?
- Identify anachronisms, false equivalences, unsupported attributions and claims that exceed the evidence.

### B. Cross-disciplinary method
- Test whether the 10D/16D frameworks add explanatory value or merely inflate headings.
- For each dimension, state when it is essential, useful, optional, critical, or not applicable; explain why.
- Check whether mathematics/statistics, natural science, psychology, economics, law, anthropology, political science and strategy are being used appropriately and only where relevant.
- Identify missing counterarguments, alternative explanations, confounders, selection effects and falsifiable questions.

### C. Phật Số Học 108
- Challenge the epistemic status of each knowledge type: canonical Buddhist term, project-authored reflection, East–West dialogue note.
- Identify any wording that could imply the 108 framework is canonical Buddhist doctrine or a scientifically validated personality/health/fate measure.
- Review the schema's provenance, citation, rights and review-state requirements. Point out invariants that JSON Schema alone cannot enforce.
- Do not invent the missing 108 entries or supply fabricated Buddhist citations.

### D. Source and rights audit
For each source claim you challenge, provide a traceable citation with author/institution, exact title, edition/date, page/section/URL or stable identifier, access date, and rights status where known. Prefer primary texts and official institutional catalogues, then peer-reviewed scholarship and academic publishers. Never invent page numbers, quotations, editions, identifiers or licences. If you cannot verify a source, mark it NOT VERIFIED and state what evidence is missing.

### E. Case study stress test
Use Mencius 1A7 as the worked test:
- Reconstruct the argument from the text without importing modern concepts as if they were original terms.
- Check the textual/translation assumptions.
- Test the livelihood/economic reading and the ethical-political interpretation against plausible counter-readings.
- Distinguish psychological interpretation from empirical psychology.
- Identify what cannot be concluded from this passage alone.

## 3. Required output

Return a structured review with:
1. Executive judgement: sound / conditionally sound / not sound, with reasons.
2. Findings by severity: BLOCKER / HIGH / MEDIUM / LOW.
3. A claim ledger: claim, evidence class, supporting source, counter-source or counter-reading, confidence, required correction.
4. A per-dimension applicability matrix for at least the Mencius 1A7 case.
5. A source audit: verified / partially verified / unverified / rights unclear.
6. Exact proposed wording corrections, with before/after snippets.
7. A list of missing specialist competencies requiring a real human reviewer.
8. What remains NOT IMPLEMENTED / NOT VERIFIED.

## 4. Constraints

- Do not modify production, main, public UI, public pricing, payment configuration, customer data or original source material.
- Do not create new endpoints, dependencies, SKUs or paid service requirements.
- Do not turn metaphysical or traditional claims into empirical claims by changing vocabulary.
- Do not diagnose or infer IQ, personality, health, gender, intelligence, criminality or destiny from birth data, fingerprints, face, voice or other biometrics.
- Do not write invented references or mark any source as checked without opening it.
- Keep any review artifact private under `research-private/`. If GitHub write access is unavailable, return a patch or report for manual review.
- Do not merge PR #104, deploy, publish, change access or claim that another agent has accepted the task.

## 5. Collaboration protocol

- DeepSeek: independent scholarly red-team review only.
- Gemini: bounded technical/code review of the Phật Số Học 108 prototype and adapter.
- ChatGPT project coordinator: reconcile both reports, reject unsupported claims, inspect any patch, run repository checks and report evidence to Founder.
- GitHub is the source of truth for commits, PRs and CI. Notion is shared context only.
- No secrets, tokens, customer records, private legal files or unnecessary personal data may be shared with any AI service.

This file is a task brief only. Its presence in GitHub does not prove that DeepSeek has received or performed the assignment.
