$ErrorActionPreference = "Stop"

Write-Host "SAGE CAMPUS Foundation 0.1.0" -ForegroundColor Cyan

$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCommand) {
    throw "Node.js 22 or newer is required. Install Node.js, reopen PowerShell, and run this script again."
}

$nodeMajor = [int](node -p "process.versions.node.split('.')[0]")
if ($nodeMajor -lt 22) {
    throw "Detected Node.js $($nodeMajor). SAGE CAMPUS requires Node.js 22 or newer for the web + Android toolchain."
}

Write-Host "Using Node.js $(node --version)" -ForegroundColor Green

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing project dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) { throw "npm install failed. Check your internet connection and npm output." }
}

Write-Host "Starting the development server..." -ForegroundColor Green
npm run dev
