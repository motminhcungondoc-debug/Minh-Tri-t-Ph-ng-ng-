# Cloud Gemini workstream — activation checklist

This workflow is prepared as a pull request to the repository's default branch. It is **not active** until the Founder approves and merges that one workflow file to `main`, and adds the API key secret.

## What it does
- Runs at approximately 15:00 and 19:00 Vietnam time (GitHub schedule: 08:00 and 12:00 UTC).
- Checks out the Render-connected release branch, not `main`.
- Uses Gemini CLI in auto-edit mode with the project's shell-command tool excluded.
- Works on one bounded research/content task per run.
- Runs the repository validators and mobile/PWA static checks.
- Pushes a feature branch and opens a Draft PR only.
- Never merges, deploys production, changes permissions, edits user accounts or enables payments.

GitHub scheduled workflows can be delayed during platform load. This is an approximate schedule, not a minute-exact guarantee.

## One-time activation
1. Merge the workflow PR into `main`. This is the only change proposed for the default branch.
2. Open Google AI Studio and create a Gemini API key using the free tier, if available for the Google account and region: https://aistudio.google.com/apikey
3. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
4. Set the secret name to `GEMINI_API_KEY` and paste the key directly into GitHub. Never paste it into ChatGPT, an issue, a commit or a repository file.
5. In **Settings → Actions → General → Workflow permissions**, allow read/write permissions for the workflow token and enable GitHub Actions to create pull requests if that option is disabled.
6. Do not enable billing or select a paid plan. If the free quota is unavailable or exhausted, the workflow should fail and wait; it must not upgrade.
7. Open **Actions → Minh Triet scheduled Gemini workstream → Run workflow** to perform the first manual test. Choose afternoon or evening.
8. Confirm the run produces a Draft PR and that all validators pass before relying on the daily schedule.

## Cost and safety
- Gemini CLI is open source. The API key's quota and pricing depend on the Google account, model and current Google AI Studio terms. Use free tier only.
- Each run has a 15-minute ceiling. Two daily runs are capped at 900 runner-minutes per 30-day month before other repository workflows. GitHub Free currently includes 2,000 standard runner-minutes per month, shared with other private-repository Actions usage; monitor actual usage and disable the schedule before any paid overage.
- The workflow uses GitHub's scoped `GITHUB_TOKEN` only to push a feature branch and create a Draft PR.
- No credentials are stored in this document or the repository.
- No automatic merge or production deploy occurs. Founder reviews each Draft PR.
