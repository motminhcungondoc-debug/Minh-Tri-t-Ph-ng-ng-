param(
  [ValidateSet('morning','afternoon','evening')]
  [string]$Slot = 'morning'
)
$ErrorActionPreference = 'Stop'
$BaseBranch = 'release/public-review-2026-12-11-v2'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\\..')).Path
if (-not (Test-Path (Join-Path $RepoRoot '.git'))) { throw 'The script must remain inside a Git clone of Minh Triết.' }
Set-Location $RepoRoot

$LogRoot = Join-Path $env:LOCALAPPDATA 'MinhTrietAgent\logs'
New-Item -ItemType Directory -Force -Path $LogRoot | Out-Null
$Stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$LogPath = Join-Path $LogRoot "$Stamp-$Slot.log"
Start-Transcript -Path $LogPath -Append | Out-Null

function Invoke-Git([string[]]$GitArgs) {
  & git @GitArgs
  if ($LASTEXITCODE -ne 0) { throw "Git failed: git $($GitArgs -join ' ')" }
}
try {
  $Node = Get-Command node -ErrorAction SilentlyContinue
  $Gemini = Get-Command gemini -ErrorAction SilentlyContinue
  if (-not $Node) { throw 'Node.js 20+ is required. Install Node.js 20 or newer first.' }
  $NodeVersionText = (& node -p 'process.versions.node').Trim()
  if ([version]$NodeVersionText -lt [version]'20.0') { throw "Node.js $NodeVersionText is too old; install Node.js 20+." }
  if (-not $Gemini) { throw 'Gemini CLI is not installed. Run: npm install -g @google/gemini-cli@latest' }

  $Dirty = @(& git status --porcelain)
  if ($Dirty.Count -gt 0) { throw 'Working tree is not clean. Commit or stash your existing work before the scheduled agent run.' }

  Invoke-Git @('fetch','origin',$BaseBranch)
  $Branch = "agent/gemini-$Slot-$Stamp"
  Invoke-Git @('switch','--create',$Branch,"origin/$BaseBranch")

  $SlotInstruction = switch ($Slot) {
    'morning' { 'Research: select one incomplete high-priority chapter or dictionary batch. Verify primary/institutional sources and write a complete, cited research draft.' }
    'afternoon' { 'Production: complete one bounded research page, dictionary batch, ritual/sớ chapter or livestream deliverable from the work queue. Include examples and an editorial checklist.' }
    'evening' { 'Audit: conduct a second-pass review of recent research/content, correct source or terminology issues, improve tests/documentation and write a concise quality report.' }
  }
  $Prompt = @"
Read GEMINI.md and docs/agent-work-queue.md. You are the Minh Triết project AI executor.
Today's work slot: $Slot.
Task: $SlotInstruction
Choose exactly one bounded task, inspect existing files first, avoid duplicates, and modify only approved folders named in GEMINI.md.
Use web search for source verification where needed. Cite exact URLs and bibliographic details inside the research artifact.
Do not run shell commands; the project settings intentionally disable that tool. Do not touch .github, main, production settings, accounts, credentials, private customer data or payments.
Do not claim a source or author is verified without a primary or institutional record. The Uy nghi Thiền môn author lead remains unverified until the actual edition is identified.
Leave a brief report in docs/research/agent-reports/ if that folder exists, otherwise add it to the relevant artifact.
"@

  $AgentOutput = & gemini --approval-mode auto_edit --output-format text --prompt $Prompt 2>&1
  $GeminiExit = $LASTEXITCODE
  $AgentOutput | Out-File -FilePath $LogPath -Append -Encoding utf8
  if ($GeminiExit -ne 0) { throw "Gemini CLI returned exit code $GeminiExit. See $LogPath" }

  $Changed = @(& git status --porcelain)
  if ($Changed.Count -eq 0) {
    Write-Output 'No file changes produced; no branch pushed.'
    return
  }

  $Paths = @()
  foreach ($Line in $Changed) {
    if ($Line.Length -gt 3) { $Paths += $Line.Substring(3).Trim('"') }
  }
  $Allowed = @('public-site/research/','public-site/livestream/','docs/research/','docs/marketing/','data/catalog/','bien-khao/')
  $Disallowed = @($Paths | Where-Object {
    $Path = $_ -replace '\\','/'
    -not ($Allowed | Where-Object { $Path.StartsWith($_,[System.StringComparison]::OrdinalIgnoreCase) })
  })
  if ($Disallowed.Count -gt 0) { throw "Agent changed protected paths; no files will be pushed: $($Disallowed -join ', ')" }

  $TestList = @(
    'scripts/validate-preview.mjs',
    'scripts/validate-content.mjs',
    'scripts/validate-so-workshop.mjs',
    'scripts/build-public-site.mjs',
    'scripts/validate-public-site.mjs',
    'scripts/test-main-app-navigation.mjs'
  )
  $TestFailures = @()
  foreach ($Test in $TestList) {
    if (-not (Test-Path (Join-Path $RepoRoot $Test))) { $TestFailures += "MISSING: $Test"; continue }
    & node $Test
    if ($LASTEXITCODE -ne 0) { $TestFailures += "FAILED: $Test" }
  }

  Invoke-Git (@('add','--') + $Paths)
  Invoke-Git @('commit','-m',"AI $Slot research/content update $Stamp")
  Invoke-Git @('push','--set-upstream','origin',$Branch)

  $NL = [Environment]::NewLine
  $Body = "Automated local Gemini CLI workstream: $Slot" + $NL + $NL + "Files changed: $($Paths -join ', ')" + $NL + $NL + "Local validation:" + $NL + ($TestFailures -join $NL) + $NL + $NL + "This is a Draft PR only. No merge or production deployment is authorized by this automation."
  if (Get-Command gh -ErrorAction SilentlyContinue) {
    & gh pr create --draft --base $BaseBranch --head $Branch --title "Minh Triết AI workstream - $Slot - $Stamp" --body $Body
    if ($LASTEXITCODE -ne 0) { Write-Warning 'Branch pushed, but gh could not create the Draft PR. Open a PR manually.' }
  } else {
    Write-Output "Branch pushed: $Branch"
    Write-Output "Create a Draft PR against $BaseBranch using GitHub."
  }
  if ($TestFailures.Count -gt 0) { Write-Warning "Local tests failed or were missing: $($TestFailures -join '; '). PR remains draft and must not be merged." }
  Write-Output "Report log: $LogPath"
}
finally {
  Stop-Transcript | Out-Null
}
