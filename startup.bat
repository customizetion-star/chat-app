@echo off
REM Chat App Startup Script for Windows

echo.
echo ========================================
echo       Chat Application Startup
echo ========================================
echo.

REM Set Node.js path
set NODE_PATH=C:\Program Files\nodejs

REM Check if npm is available
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo Adding Node.js to PATH...
    set PATH=%NODE_PATH%;%PATH%
)

REM Start Backend
echo.
echo Starting Backend Server (Port 5000)...
echo.
cd backend
start cmd /k "%NODE_PATH%\npm.cmd start"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start Frontend
echo.
echo Starting Frontend Server (Port 3000)...
echo.
cd ..\frontend
start cmd /k "%NODE_PATH%\npm.cmd start"

echo.
echo ========================================
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
pause
