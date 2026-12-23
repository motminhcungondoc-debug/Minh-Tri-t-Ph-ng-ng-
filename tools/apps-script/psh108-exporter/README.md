# Phật Số Học 108 — Google Apps Script exporter

Status: engineering prototype / internal draft. Not installed in the user's Google Apps Script account. No API keys or private research corpus are included.

## Scope
- Creates 108 stable ID slots: PSH-001 through PSH-108.
- Separates buddhist_scholarship from minh_triet_reflection.
- Qwen drafts structured content; DeepSeek critiques it.
- AI output remains draft_ai. Critique is not source verification or human approval.
- Validates required fields, IDs, order, layer labels, provenance and exactly 108 records.
- Exports an internal JSON file to Google Drive.

## Install
1. Open a Google Sheet and choose Extensions -> Apps Script.
2. Paste Code.gs into the script editor and save.
3. Reload the Sheet; use the Minh Triết 108 menu.
4. Run "Tạo khung 108 trạng thái". It creates blank slots and refuses to overwrite an existing sheet.
5. Fill knowledge_layer, title, knowledge_type and seed_context.
6. For buddhist_scholarship, provide independently checked source_refs. Never ask AI to invent sources.
7. In Apps Script Project Settings -> Script Properties, add QWEN_API_KEY, QWEN_ENDPOINT, QWEN_MODEL, DEEPSEEK_API_KEY, DEEPSEEK_ENDPOINT and DEEPSEEK_MODEL.
8. Use "Sinh bản nháp + phản biện AI", inspect outputs, then validate and export.

## Provider configuration
Use the exact OpenAI-compatible endpoint and model identifier shown in the provider account you actually use. Do not guess endpoints or assume a model is enabled. Store secrets only in Apps Script Script Properties.

## Guardrails
- Never commit API keys, tokens, birth dates or private user records.
- A URL in source_refs is not proof that it supports a claim.
- Do not copy copyrighted translations into prompts without appropriate rights.
- Do not infer personality, diagnosis, intelligence, destiny or future events from numbers or birth dates.
- Structural validity is not academic acceptance. Human review, rights review, QA and Founder approval remain mandatory.
- This tool does not publish to the website, change production UI, merge a PR or deploy.

## Remaining work
- The 108 thematic plan is intentionally blank; no canonical taxonomy is fabricated.
- No live Apps Script project has been created or authorized.
- Qwen and DeepSeek credentials have not been supplied or tested.
- Apps Script quotas, rate limits, resumable batches and live JSON Schema validation still require testing.
