param([ValidateSet('morning','afternoon','evening')][string]$Slot='morning')
$ErrorActionPreference='Stop'
$BaseBranch='release/public-review-2026-12-11-v2'
$RepoRoot=(Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
if(-not(Test-Path (Join-Path $RepoRoot '.git'))){throw 'Run inside the Minh Triết Git clone.'}
Set-Location $RepoRoot
$LogRoot=Join-Path $env:LOCALAPPDATA 'MinhTrietAgent\logs'
New-Item -ItemType Directory -Force -Path $LogRoot|Out-Null
$Stamp=Get-Date -Format 'yyyyMMdd-HHmmss'
$LogPath=Join-Path $LogRoot "$Stamp-$Slot.log"
Start-Transcript -Path $LogPath -Append|Out-Null
function Invoke-Git([string[]]$GitArgs){& git @GitArgs;if($LASTEXITCODE -ne 0){throw "Git failed: git $($GitArgs -join ' ')"}}
try{
 if(-not [Environment]::Is64BitOperatingSystem){throw 'Local Antigravity CLI requires supported 64-bit Windows. Use cloud Remote Agents on a 32-bit PC.'}
 if(-not(Get-Command agy -ErrorAction SilentlyContinue)){throw 'Antigravity CLI not installed. See docs/antigravity-remote-agent-setup.md.'}
 if(-not(Get-Command node -ErrorAction SilentlyContinue)){throw 'Node.js 20+ is required for validation.'}
 $nv=(& node -p 'process.versions.node').Trim();if([version]$nv -lt [version]'20.0'){throw "Node.js $nv is too old."}
 if(@(& git status --porcelain).Count -gt 0){throw 'Working tree is not clean; commit or stash first.'}
 Invoke-Git @('fetch','origin',$BaseBranch)
 $Branch="agent/antigravity-$Slot-$Stamp"
 Invoke-Git @('switch','--create',$Branch,"origin/$BaseBranch")
 $SlotInstruction=switch($Slot){'morning'{'Research one high-priority chapter or dictionary batch.'}'afternoon'{'Produce one bounded research, ritual/sớ, dictionary or livestream deliverable.'}'evening'{'Audit sources, terminology, recent PRs and tests; fix one bounded issue.'}}
 $Prompt=@"
Read GEMINI.md and docs/agent-work-queue.md. Work as the Minh Triết AI executor.
Slot: $Slot. Task: $SlotInstruction
Complete exactly one bounded task. Inspect existing files first and avoid duplicates.
Use primary/institutional sources and record exact URLs and bibliographic details.
Only modify public-site/research, public-site/livestream, docs/research, docs/marketing, data/catalog or bien-khao.
Do not merge, push, deploy, edit main, change permissions, enable payments, touch credentials/private data or personal social accounts.
Do not attribute Uy nghi Thiền môn to either candidate name until the actual edition verifies it.
Leave a concise report with files, sources, tests, uncertainty and next acceptance item.
"@
 $out=& agy --mode=accept-edits --output-format text -p $Prompt 2>&1
 $exit=$LASTEXITCODE;$out|Out-File -FilePath $LogPath -Append -Encoding utf8
 if($exit -ne 0){throw "Antigravity CLI returned $exit. See $LogPath"}
 $Changed=@(& git status --porcelain);if($Changed.Count -eq 0){Write-Output 'No file changes; no branch pushed.';return}
 $Paths=@();foreach($line in $Changed){if($line.Length -gt 3){$Paths+=$line.Substring(3).Trim('"')}}
 $Allowed=@('public-site/research/','public-site/livestream/','docs/research/','docs/marketing/','data/catalog/','bien-khao/')
 $Bad=@($Paths|Where-Object{$p=$_ -replace '\\','/';-not($Allowed|Where-Object{$p.StartsWith($_,[System.StringComparison]::OrdinalIgnoreCase)})})
 if($Bad.Count -gt 0){throw "Agent changed protected paths; no files pushed: $($Bad -join ', ')"}
 $Tests=@('scripts/validate-preview.mjs','scripts/validate-content.mjs','scripts/validate-so-workshop.mjs','scripts/build-public-site.mjs','scripts/validate-public-site.mjs','scripts/test-main-app-navigation.mjs')
 $Failures=@();foreach($t in $Tests){if(-not(Test-Path $t)){$Failures+="MISSING $t";continue};& node $t;if($LASTEXITCODE -ne 0){$Failures+="FAILED $t"}}
 Invoke-Git (@('add','--')+$Paths);Invoke-Git @('commit','-m',"Antigravity $Slot content update $Stamp");Invoke-Git @('push','--set-upstream','origin',$Branch)
 $NL=[Environment]::NewLine;$Body="Antigravity local workstream: $Slot"+$NL+"Files: $($Paths -join ', ')"+$NL+"Tests: $($Failures -join '; ')"+$NL+"Draft PR only; no merge/deploy."
 if(Get-Command gh -ErrorAction SilentlyContinue){& gh pr create --draft --base $BaseBranch --head $Branch --title "Minh Triết Antigravity - $Slot - $Stamp" --body $Body;if($LASTEXITCODE -ne 0){Write-Warning 'Branch pushed; create Draft PR manually.'}}
 else{Write-Output "Branch pushed: $Branch. Create a Draft PR against $BaseBranch."}
 if($Failures.Count -gt 0){Write-Warning "Tests failed or missing: $($Failures -join '; ')"}
 Write-Output "Report: $LogPath"
}finally{Stop-Transcript|Out-Null}
