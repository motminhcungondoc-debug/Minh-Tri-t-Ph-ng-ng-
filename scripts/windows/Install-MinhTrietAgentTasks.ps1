$ErrorActionPreference='Stop'
$RepoRoot=(Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
if(-not(Test-Path (Join-Path $RepoRoot '.git'))){throw 'The installer must remain inside the Minh Triết Git clone.'}
Set-Location $RepoRoot
if(-not [Environment]::Is64BitOperatingSystem){throw 'Local Antigravity CLI requires supported 64-bit Windows. Use cloud Remote Agents on a 32-bit PC.'}
if(-not(Get-Command node -ErrorAction SilentlyContinue)){throw 'Install Node.js 20+ for repository validation.'}
$nv=(& node -p 'process.versions.node').Trim();if([version]$nv -lt [version]'20.0'){throw "Node.js $nv is too old; install Node.js 20+."}
if(-not(Get-Command agy -ErrorAction SilentlyContinue)){
 $yes=Read-Host 'Install the official free Antigravity CLI now? (Y/N)'
 if($yes -notin @('Y','y')){Write-Host 'Install later from https://antigravity.google/cli/install.ps1';exit 0}
 irm https://antigravity.google/cli/install.ps1|iex
}
if(-not(Get-Command agy -ErrorAction SilentlyContinue)){throw 'Antigravity CLI not on PATH. Restart PowerShell and retry.'}
Write-Host 'Run agy once, sign in with a personal Google Account and trust this repository.'
Write-Host 'Use the free individual plan only; do not buy credits or enable billing.'
$ok=Read-Host 'Have you completed Google sign-in and Git authentication? (Y/N)'
if($ok -notin @('Y','y')){Write-Host 'Complete sign-in and run this installer again.';exit 0}
$Runner=Join-Path $RepoRoot 'scripts\windows\Invoke-MinhTrietAgent.ps1'
$Principal=New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
$Settings=New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RunOnlyIfNetworkAvailable
$Slots=@(@{Name='morning';Hour=6},@{Name='afternoon';Hour=15},@{Name='evening';Hour=19})
foreach($slot in $Slots){
 $At=(Get-Date).Date.AddHours($slot.Hour);$Trigger=New-ScheduledTaskTrigger -Daily -At $At
 $Args='-NoProfile -ExecutionPolicy Bypass -File "'+$Runner+'" -Slot '+$slot.Name
 $Action=New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $Args
 Register-ScheduledTask -TaskName "MinhTriet-Antigravity-$($slot.Name)" -Action $Action -Trigger $Trigger -Settings $Settings -Principal $Principal -Description 'Minh Triet local Antigravity workstream; Draft PR only.' -Force|Out-Null
 Write-Host "Registered $($slot.Name) at $($At.ToString('HH:mm')) local time."
}
Write-Host 'PC must be on and online. Use cloud Remote Agents if it is off or unsupported.'
