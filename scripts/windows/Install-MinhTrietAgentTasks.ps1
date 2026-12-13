$ErrorActionPreference = 'Stop'
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\\..')).Path
if (-not (Test-Path (Join-Path $RepoRoot '.git'))) { throw 'The installer must remain inside a Git clone of Minh Triết.' }
Set-Location $RepoRoot

$Node = Get-Command node -ErrorAction SilentlyContinue
$Npm = Get-Command npm -ErrorAction SilentlyContinue
if (-not $Node -or -not $Npm) { throw 'Install Node.js 20+ first. It includes npm.' }
$NodeVersionText = (& node -p 'process.versions.node').Trim()
if ([version]$NodeVersionText -lt [version]'20.0') { throw "Node.js $NodeVersionText is too old; install Node.js 20+." }

if (-not (Get-Command gemini -ErrorAction SilentlyContinue)) {
  Write-Host 'Installing the free open-source Gemini CLI…'
  & npm install -g @google/gemini-cli@latest
  if ($LASTEXITCODE -ne 0) { throw 'Gemini CLI installation failed.' }
}
if (-not (Get-Command gemini -ErrorAction SilentlyContinue)) { throw 'Gemini CLI is not on PATH. Restart PowerShell and try again.' }

Write-Host ''
Write-Host 'Before scheduling, run "gemini" once in this repository and complete Sign in with Google.'
Write-Host 'If you want automatic Draft PR creation, install GitHub CLI and run "gh auth login".'
$Confirm = Read-Host 'Have you completed Gemini Google sign-in and Git authentication? (Y/N)'
if ($Confirm -notin @('Y','y')) { Write-Host 'Stop here. Complete sign-in, then run this installer again.'; exit 0 }

$Runner = Join-Path $RepoRoot 'scripts\windows\Invoke-MinhTrietAgent.ps1'
if (-not (Test-Path $Runner)) { throw "Runner not found: $Runner" }
$Principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
$Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RunOnlyIfNetworkAvailable

$Slots = @(
  @{ Name = 'morning'; Hour = 6 },
  @{ Name = 'afternoon'; Hour = 15 },
  @{ Name = 'evening'; Hour = 19 }
)
foreach ($Slot in $Slots) {
  $At = (Get-Date).Date.AddHours($Slot.Hour)
  $Trigger = New-ScheduledTaskTrigger -Daily -At $At
  $Arguments = '-NoProfile -ExecutionPolicy Bypass -File "' + $Runner + '" -Slot ' + $Slot.Name
  $Action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $Arguments
  $TaskName = "MinhTriet-Gemini-$($Slot.Name)"
  Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Principal $Principal -Description "Minh Triet local AI workstream ($($Slot.Name)); creates Draft PR only." -Force | Out-Null
  Write-Host "Registered $TaskName at $($At.ToString('HH:mm')) local time."
}
Write-Host ''
Write-Host 'Scheduled. The PC must be powered on and online; StartWhenAvailable may run a missed task after the next startup.'
Write-Host 'No task merges PRs or deploys production.'
