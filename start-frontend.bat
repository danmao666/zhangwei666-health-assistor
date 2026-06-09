@echo off
title Frontend
echo ============================================
echo   Starting Frontend Server
echo ============================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Install Node.js 18+
    pause
    exit /b 1
)

cd /d "%~dp0frontend" || (
    echo [ERROR] Cannot find frontend directory
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/2] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed
        pause
        exit /b 1
    )
)

echo.
echo [2/2] Starting frontend dev server...
echo   URL: http://localhost:5173
echo.
echo   Press Ctrl+C to stop
echo ============================================
echo.

npm run dev
if errorlevel 1 (
    echo [ERROR] Frontend failed to start
    pause
)
