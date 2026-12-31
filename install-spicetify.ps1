$ErrorActionPreference = "Stop"

$builtJs = Join-Path $PSScriptRoot "dist\vinyl.js"
if (-not (Test-Path $builtJs)) {
    Write-Host "Building Spicetify extension bundle first..." -ForegroundColor Cyan
    Push-Location (Split-Path -Parent $PSScriptRoot)
    npm run build:spicetify
    Pop-Location
}

# Locate Spicetify Extensions folder (%APPDATA%\spicetify\Extensions or via spicetify config-dir)
$extDir = Join-Path $env:APPDATA "spicetify\Extensions"
if (-not (Test-Path $extDir)) {
    $localExtDir = Join-Path $env:LOCALAPPDATA "spicetify\Extensions"
    if (Test-Path $localExtDir) {
        $extDir = $localExtDir
    } else {
        New-Item -ItemType Directory -Force -Path $extDir | Out-Null
    }
}

$destJs = Join-Path $extDir "vinyl.js"
Copy-Item $builtJs $destJs -Force
Write-Host "Copied vinyl.js -> $destJs" -ForegroundColor Green

if (Get-Command spicetify -ErrorAction SilentlyContinue) {
    spicetify config extensions vinyl.js
    spicetify apply
    Write-Host "Vinyl for Spicetify installed & applied! Click the Lyrics or Fullscreen button in Spotify." -ForegroundColor Green
} else {
    $localSpice = Join-Path $env:LOCALAPPDATA "spicetify\spicetify.exe"
    if (Test-Path $localSpice) {
        & $localSpice config extensions vinyl.js
        & $localSpice apply
        Write-Host "Vinyl for Spicetify installed & applied! Click the Lyrics or Fullscreen button in Spotify." -ForegroundColor Green
    } else {
        Write-Host "vinyl.js copied! Run 'spicetify config extensions vinyl.js' and 'spicetify apply' to activate." -ForegroundColor Yellow
    }
}
