# Cold Files: serve the game at https://detectivex.versoft.cloud through the Cloudflare tunnel on this PC.
# Run in PowerShell as Administrator.
$ErrorActionPreference = "Continue"
$Name = "detectivex.versoft.cloud"; $Port = 4010; $Repo = "C:\coldfiles"
$Tunnel = "a7fd6604-f9c0-43dd-93be-755ee8129bfa"
$Node = (Get-Command node).Source
$Cf = (Get-Command cloudflared -ErrorAction SilentlyContinue).Source
if (!$Cf) { $Cf = (Get-Process cloudflared | Select-Object -First 1).Path }

# 1. Latest game
git -C $Repo pull

# 2. Web server for C:\coldfiles\app on port 4010, started now and at every logon
$busy = Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue
if ($busy) { Stop-Process -Id $busy.OwningProcess -Force; Start-Sleep 1 }
$act = New-ScheduledTaskAction -Execute $Node -Argument "`"$Repo\serve.js`" $Port `"$Repo\app`"" -WorkingDirectory $Repo
$trg = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$set = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit 0 -RestartCount 99 -RestartInterval (New-TimeSpan -Minutes 1)
Register-ScheduledTask -TaskName "ColdFiles web server" -Action $act -Trigger $trg -Settings $set -Force | Out-Null
Start-ScheduledTask -TaskName "ColdFiles web server"; Start-Sleep 2
try { $code = (Invoke-WebRequest "http://localhost:$Port/" -UseBasicParsing -TimeoutSec 5).StatusCode; Write-Host "Game server running on port $Port ($code)" -ForegroundColor Green }
catch { Write-Host "Game server did not start: $_" -ForegroundColor Red }

# 3. Tunnel entry: detectivex.versoft.cloud -> localhost:4010 (both config files, backed up first)
$entry = "  - hostname: $Name`r`n    service: http://localhost:$Port`r`n"
foreach ($c in @("$env:USERPROFILE\.cloudflared\config.yml", "C:\Windows\System32\config\systemprofile\.cloudflared\config.yml")) {
  if (!(Test-Path $c)) { continue }
  $t = Get-Content $c -Raw
  if ($t -match [regex]::Escape($Name)) { Write-Host "Tunnel entry already in $c"; continue }
  Copy-Item $c "$c.bak-$(Get-Date -Format yyyyMMddHHmmss)"
  $t = $t -replace "(\r?\n)(\s*- service: http_status:404)", "`$1$entry`$2"
  Set-Content $c $t -NoNewline; Write-Host "Added $Name to $c" -ForegroundColor Green
}

# 4. DNS: point detectivex.versoft.cloud at the tunnel (needs versoft.cloud in your Cloudflare account)
Write-Host "`nCreating the DNS record..."
& $Cf tunnel route dns $Tunnel $Name 2>&1 | ForEach-Object { "$_" }

# 5. Restart the tunnel so it reads the new entry
$svc = Get-Service cloudflared -ErrorAction SilentlyContinue
if ($svc) { Restart-Service cloudflared; Write-Host "Tunnel service restarted" -ForegroundColor Green }
else { Write-Host "No cloudflared service found: close the cloudflared window and start it again with: cloudflared tunnel run $Tunnel" -ForegroundColor Yellow }

Start-Sleep 8
try { $r = Invoke-WebRequest "https://$Name/" -UseBasicParsing -TimeoutSec 15; Write-Host "`nDONE: https://$Name answers ($($r.StatusCode))" -ForegroundColor Green }
catch { Write-Host "`nhttps://$Name does not answer yet ($($_.Exception.Message)). Copy everything above and send it to Claude." -ForegroundColor Yellow }
