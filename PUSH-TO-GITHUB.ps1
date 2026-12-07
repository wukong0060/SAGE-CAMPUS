$ErrorActionPreference = "Stop"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git is required. Install Git for Windows and reopen PowerShell."
}

$remoteUrl = Read-Host "Paste the HTTPS or SSH URL of your new private SAGE-CAMPUS repository"
if ([string]::IsNullOrWhiteSpace($remoteUrl) -or $remoteUrl -notmatch '^https://github\.com/|^git@github\.com:') {
    throw "Enter a valid GitHub HTTPS or SSH repository URL."
}

if (-not (Test-Path ".git")) {
    git init --initial-branch=main
    if ($LASTEXITCODE -ne 0) { throw "Could not initialise the local Git repository." }
}

$userName = git config user.name
$userEmail = git config user.email
if ([string]::IsNullOrWhiteSpace($userName) -or [string]::IsNullOrWhiteSpace($userEmail)) {
    throw "Set your Git identity first: git config --global user.name `"Your Name`" and git config --global user.email `"your-email`". Then rerun this script."
}

git add .
if ($LASTEXITCODE -ne 0) { throw "Git could not stage the project files." }

git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -m "chore: initialise SAGE CAMPUS foundation 0.1.0"
    if ($LASTEXITCODE -ne 0) { throw "Git commit failed." }
}

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0 -and $existingRemote) {
    git remote set-url origin $remoteUrl
} else {
    git remote add origin $remoteUrl
}
if ($LASTEXITCODE -ne 0) { throw "Could not configure the origin remote." }

git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "Push failed. Check that the private repository exists and you have access." }

Write-Host "SAGE CAMPUS has been pushed to GitHub." -ForegroundColor Green
