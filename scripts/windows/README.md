# Antigravity workstream executor (Windows fallback)

**Preferred:** use Antigravity App Remote Agents in Google's cloud environment for work that must continue when the laptop is off. See `docs/antigravity-remote-agent-setup.md`.

## Local CLI fallback
Only for supported Windows 10 64-bit / Windows 11 devices:
1. Open PowerShell in the repository.
2. Install the official CLI: `irm https://antigravity.google/cli/install.ps1 | iex`.
3. Run `agy` once, sign in with a personal Google Account and trust this repository folder.
4. Verify `agy --version`, `node -v` (20+) and Git access.
5. Optional: run `gh auth login` for automatic Draft PR creation.
6. Run `powershell -ExecutionPolicy Bypass -File .\scripts\windows\Install-MinhTrietAgentTasks.ps1`.

The local fallback creates 06:00, 15:00 and 19:00 Windows Task Scheduler jobs. The PC must be powered on and online; it cannot work while the PC is off. If the laptop is 32-bit, use cloud Remote Agents.

The runner uses `agy --mode=accept-edits -p`, runs tests outside the agent, and opens Draft PRs only. It never merges or deploys.

## Safety
- No Gemini API key, paid API, paid credits or billing.
- Do not configure unrestricted permissions. Use project-scoped permissions in Antigravity App; allow web research and approved workspace edits, deny merge/deploy, .github, credentials and private data.
- The weekly free quota is limited. If exhausted, wait for reset.
