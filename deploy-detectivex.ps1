# Cold Files: put the game on detectivex.versoft.cloud (this PC).
# Run in PowerShell as Administrator:
#   powershell -ExecutionPolicy Bypass -File C:\coldfiles\deploy-detectivex.ps1
$ErrorActionPreference = "Stop"
$Host_ = "detectivex.versoft.cloud"
$Repo = "C:\coldfiles"
$Branch = "claude/crime-investigation-game-plan-dlnome"

# 1. Get the game into C:\coldfiles (move it out of system32 if needed) and update it
$old = "C:\WINDOWS\system32\coldfiles"
if (!(Test-Path $Repo) -and (Test-Path $old)) { Move-Item $old $Repo; Write-Host "Moved $old to $Repo" }
if (!(Test-Path $Repo)) { git clone -b $Branch https://github.com/epo02/test.git $Repo }
git -C $Repo pull
$App = Join-Path $Repo "app"

function Publish-To($dir) {
  $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
  if ((Test-Path $dir) -and (Get-ChildItem $dir -Force | Select-Object -First 1)) {
    $bak = "$dir-backup-$stamp"; Copy-Item $dir $bak -Recurse; Write-Host "Backed up the old site to $bak"
  }
  New-Item -ItemType Directory -Force $dir | Out-Null
  robocopy $App $dir /E /NFL /NDL /NJH /NJS /R:1 /W:1 | Out-Null
  # make sure .mp4/.mp3 are served
  $wc = Join-Path $dir "web.config"
  if (!(Test-Path $wc)) {
    '<?xml version="1.0"?><configuration><system.webServer><defaultDocument><files><clear/><add value="index.html"/></files></defaultDocument></system.webServer></configuration>' | Set-Content $wc
  }
  Write-Host "`nDONE: the game is in $dir. Open https://$Host_" -ForegroundColor Green
}

# 2. IIS: find the site bound to the host name
$iis = $null
try { Import-Module WebAdministration -ErrorAction Stop; $iis = Get-Website | Where-Object { ($_.Bindings.Collection | ForEach-Object { $_.bindingInformation }) -match [regex]::Escape($Host_) } | Select-Object -First 1 } catch {}
if ($iis) {
  $path = [Environment]::ExpandEnvironmentVariables($iis.physicalPath)
  Write-Host "IIS site '$($iis.Name)' serves $Host_ from $path"
  Publish-To $path; exit 0
}

# 3. Cloudflare Tunnel: find which local port the host name goes to
$cfgs = @("$env:USERPROFILE\.cloudflared\config.yml", "C:\Windows\System32\config\systemprofile\.cloudflared\config.yml", "C:\ProgramData\cloudflared\config.yml", "C:\cloudflared\config.yml") | Where-Object { Test-Path $_ }
foreach ($c in $cfgs) {
  $lines = Get-Content $c
  for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match [regex]::Escape($Host_)) {
      $svc = ($lines[$i..([Math]::Min($i + 3, $lines.Count - 1))] | Select-String "service:\s*(\S+)").Matches | Select-Object -First 1
      if ($svc) { Write-Host "Cloudflare tunnel ($c) sends $Host_ to $($svc.Groups[1].Value)" -ForegroundColor Yellow }
    }
  }
}

# 4. Nothing found automatically: print what this PC is running so Claude can finish it
Write-Host "`nCould not find the web server for $Host_ automatically. Copy everything below and send it to Claude:" -ForegroundColor Yellow
Get-Process | Where-Object { $_.ProcessName -match "nginx|httpd|apache|caddy|node|python|php|cloudflared|w3wp|iis|xampp|wamp|laragon" } | Select-Object ProcessName, Path | Format-Table -AutoSize
Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in 80, 443, 3000, 5000, 8000, 8080, 8443, 8888 } | Select-Object LocalPort, OwningProcess, @{n = "Process"; e = { (Get-Process -Id $_.OwningProcess).ProcessName } } | Format-Table -AutoSize
$cfgs | ForEach-Object { "--- $_"; Get-Content $_ }
