$ErrorActionPreference = 'Stop'
$appUrl = 'http://localhost:5173'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host 'Starting Learnova Desktop...'

# 1. Make sure PostgreSQL is running
if (-not (Get-NetTCPConnection -LocalPort 5432 -State Listen -ErrorAction SilentlyContinue)) {
    Write-Host 'PostgreSQL is not running. Starting it...'
    foreach ($svc in 'postgresql-x64-19', 'postgresql-x64-17', 'postgresql-x64-16') {
        try {
            Start-Service -Name $svc -ErrorAction Stop
            break
        } catch {
            continue
        }
    }
    Start-Sleep -Seconds 3
    if (-not (Get-NetTCPConnection -LocalPort 5432 -State Listen -ErrorAction SilentlyContinue)) {
        Write-Host 'PostgreSQL could not be started automatically. Start the PostgreSQL service and try again.' -ForegroundColor Red
        Read-Host 'Press Enter to close'
        exit 1
    }
}

# 2. Make sure the Learnova API and website are running
function Test-Learnova {
    try {
        return (Invoke-WebRequest -Uri $appUrl -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200
    } catch {
        return $false
    }
}

if (-not (Test-Learnova)) {
    Write-Host 'Starting Learnova servers...'
    Start-Process -FilePath 'cmd.exe' -ArgumentList '/k', "cd /d `"$root`" && npm run dev" -WindowStyle Minimized
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 2
        if (Test-Learnova) { break }
    }
    if (-not (Test-Learnova)) {
        Write-Host "Could not reach $appUrl. Check the 'Learnova Servers' window for errors." -ForegroundColor Red
        Read-Host 'Press Enter to close'
        exit 1
    }
}

# 3. Open the standalone app window in Google Chrome (no browser tabs or address bar)
$profileDir = Join-Path $env:LOCALAPPDATA 'LearnovaDesktop'
$chrome = Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'
$chrome32 = Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'

if (Test-Path $chrome) {
    $browser = $chrome
} elseif (Test-Path $chrome32) {
    $browser = $chrome32
} else {
    Write-Host 'Google Chrome was not found. Install Chrome and try again.' -ForegroundColor Red
    Read-Host 'Press Enter to close'
    exit 1
}

Start-Process -FilePath $browser -ArgumentList @("--user-data-dir=`"$profileDir`"", "--app=$appUrl", '--window-size=1280,860', '--window-position=80,60')
