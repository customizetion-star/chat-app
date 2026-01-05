# Chat App Startup Script
# Run this in PowerShell to start both backend and frontend

$projectPath = "c:\Users\HP Elitebook 380 G6\Documents\projectel"
$npmPath = "C:\Program Files\nodejs\npm.cmd"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Chat Application Startup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if node_modules exist
$backendModules = Test-Path "$projectPath\backend\node_modules"
$frontendModules = Test-Path "$projectPath\frontend\node_modules"

if (-not $backendModules) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location "$projectPath\backend"
    & $npmPath install
    Pop-Location
}

if (-not $frontendModules) {
    Write-Host "Installing frontend dependencies (this may take a few minutes)..." -ForegroundColor Yellow
    Push-Location "$projectPath\frontend"
    & $npmPath install --legacy-peer-deps
    Pop-Location
}

Write-Host ""
Write-Host "Starting services..." -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Cyan
Push-Location "$projectPath\backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "& '$npmPath' start"
Pop-Location

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan
Push-Location "$projectPath\frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "& '$npmPath' start"
Pop-Location

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Application Started!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "🔗 Frontend: http://localhost:3000" -ForegroundColor Green
Write-Host "🔗 Backend:  http://localhost:5000" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  Make sure MongoDB is running!" -ForegroundColor Yellow
Write-Host ""
Write-Host "First time? Create an account to get started!" -ForegroundColor Cyan
