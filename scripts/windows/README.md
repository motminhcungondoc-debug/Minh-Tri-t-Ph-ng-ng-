# Local scheduled AI executor (Windows)

This is an optional no-new-cost local automation path using Gemini CLI and Windows Task Scheduler. It is not installed on the Founder’s laptop by this repository.

## Requirements
- Windows 10/11, PowerShell 5.1 or newer.
- Node.js 20+ and Git.
- A local clone of this private repository with Git push access to the release branch.
- Gemini CLI signed in once using a personal Google account.
- GitHub CLI (`gh`) is optional; install and authenticate it only if automatic Draft PR creation is wanted.

## One-time setup
1. Open PowerShell in the repository root.
2. Install Node.js 20+ if needed.
3. Run `npm install -g @google/gemini-cli@latest` (free open-source CLI).
4. Open the repository in PowerShell, run `gemini` once, trust the repository folder when prompted and choose **Sign in with Google**. This caches authentication locally in the Windows user profile; it is not written into the repository.
5. If using GitHub CLI, run `gh auth login` and verify `gh auth status`.
6. Run `powershell -ExecutionPolicy Bypass -File .\scripts\windows\Install-MinhTrietAgentTasks.ps1`.

## Daily behavior
Windows Task Scheduler creates three local tasks at 06:00, 15:00 and 19:00 local machine time. The laptop must be powered on and connected to the internet. If it is off, StartWhenAvailable may run the missed task after the next start; it cannot run while the computer is off.

Each run creates a feature branch from the Render-connected release branch, asks Gemini CLI to complete one bounded task, runs local validators, pushes a branch and (if `gh` is authenticated) opens a Draft PR. It never merges, deploys, edits main or changes access controls.

## Safety
- Project settings disable Gemini's shell-command tool; only the PowerShell wrapper runs Git and test commands.
- The wrapper rejects modifications outside the approved research, content and catalogue folders.
- `.geminiignore` excludes credentials, private directories, backups, local build output and Git internals.
- Failed validation is recorded and the Draft PR remains unmerged. Review before any release.
- No API key or paid service is required for personal Google-account free-tier access, subject to Google's current quota and availability.
