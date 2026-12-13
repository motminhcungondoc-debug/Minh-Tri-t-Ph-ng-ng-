# Antigravity remote-agent setup for Minh Triết Phương Đông

## Preferred: cloud Remote Agents
Open https://antigravity.google/ and sign in with a personal Google Account on the free individual plan. Choose **Remote Agents (cloud environment)**, connect the GitHub repository `motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-`, and use `release/public-review-2026-12-11-v2` as the work base. Read `GEMINI.md` and `docs/agent-work-queue.md`.

Set project permissions to Request Review first. Restrict file writes to research/content/catalogue folders; deny main/release edits, merges, production deploys, payment changes, credentials, private customer data and .github workflow changes. Each run creates a feature branch and Draft PR only. Antigravity scheduled automations start paused: inspect saved permissions and test before enabling.

## Schedule two daily remote jobs

### Afternoon — 15:00 Asia/Ho_Chi_Minh
> Every day at 15:00 Asia/Ho_Chi_Minh, act as Minh Triết Phương Đông Project Director and Research/Production workstreams. Read GEMINI.md and docs/agent-work-queue.md. Inspect current release, issues and PRs; deduplicate by outcome. Complete one bounded high-priority research chapter, dictionary batch, separate khoa nghi/sớ dossier or livestream deliverable. Use primary/institutional sources and record exact URLs and bibliographic data. Run relevant repository validators and open a Draft PR against the release branch. Never merge, deploy production, change permissions, enable payments, use paid quota or touch personal social accounts. If the free quota is exhausted, stop until the weekly reset.

### Evening — 19:00 Asia/Ho_Chi_Minh
> Every day at 19:00 Asia/Ho_Chi_Minh, act as Minh Triết Phương Đông QA/Audit and Editorial workstreams. Review latest research, livestream scripts, dictionaries and Draft PRs. Check sources, authorship, rights, Hán Nôm/Hán-Việt/Hán ngữ/Pinyin separation, ritual-family separation, mobile navigation and test evidence. Fix one bounded issue or create an evidence-based review report. Run validators and open a Draft PR only. Never merge, deploy production, alter access, enable payments, use paid quota or touch personal social accounts. If quota is exhausted, stop until weekly reset.

## Free-plan limits
- Antigravity Individual is $0/month and includes a baseline quota refreshed weekly. It is not unlimited. Do not buy credits, upgrade or enable billing.
- Remote Agents run in Google's cloud environment and can continue after the browser tab is closed.
- Use the virtual workstreams in GEMINI.md; they are not seven human employees. Remote Agent CLI sessions currently do not support @-subagent messaging; if the App does not expose parallel background agents for this workspace, process roles sequentially.
- If the quota is exhausted, wait for the reset. No paid fallback is permitted.

## Optional local CLI fallback
Official Windows CLI installer: `irm https://antigravity.google/cli/install.ps1 | iex`. It requires supported Windows 10 64-bit / Windows 11, a one-time Google sign-in and a powered-on, online computer. Run `agy -p` in headless mode. For unattended public research, configure `read_url(*)` in `~/.gemini/antigravity-cli/settings.json` and use `agentMode: accept-edits`; preserve any existing settings by backing up and merging rather than overwriting them. Deny agent commands for `git push`, `git merge`, destructive deletion, and writes to `.git`, `.github`, `.env` and private/customer-data folders. The wrapper itself performs the feature-branch push and Draft PR after validating paths. If the laptop is 32-bit or unavailable, use cloud Remote Agents instead.
