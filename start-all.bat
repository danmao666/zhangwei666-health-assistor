@echo off
title Health Assistant
echo ============================================
echo   Starting All Services
echo ============================================
echo.

where java >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Java not found. Install JDK 21+
    pause
    exit /b 1
)

where mvn >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Maven not found. Install Maven 3.9+
    pause
    exit /b 1
)

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Install Node.js 18+
    pause
    exit /b 1
)

echo [1/4] Building backend...
cd /d "%~dp0backend-java" || (
    echo [ERROR] Cannot find backend-java
    pause
    exit /b 1
)
call mvn clean install -DskipTests
if errorlevel 1 (
    echo [ERROR] Backend build failed
    pause
    exit /b 1
)
echo   [OK] Backend built

echo [2/4] Installing frontend dependencies...
cd /d "%~dp0frontend" || (
    echo [ERROR] Cannot find frontend
    pause
    exit /b 1
)
if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed
        pause
        exit /b 1
    )
)
echo   [OK] Frontend dependencies ready

echo [3/4] Starting backend...
start "BE" cmd /c "title Backend && cd /d "%~dp0backend-java" && mvn spring-boot:run -Dspring-boot.run.profiles=dev"
echo   [OK] Backend starting... http://localhost:3001

echo   Waiting for backend...
set WAIT_COUNT=0
:wait-loop
set /a WAIT_COUNT+=1
if %WAIT_COUNT% gtr 30 (
    echo   [SKIP] Backend taking too long, continuing...
    goto :start-fe
)
timeout /t 2 /nobreak >nul
PowerShell -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:3001/api/health' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>&1
if errorlevel 1 goto wait-loop
echo   [OK] Backend ready

:start-fe
echo [4/4] Starting frontend...
start "FE" cmd /c "title Frontend && cd /d "%~dp0frontend" && npm run dev"
echo   [OK] Frontend starting... http://localhost:5173

echo.
echo ============================================
echo   All services started!
echo.
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:3001
echo   H2 Admin: http://localhost:3001/h2-console
echo.
echo   Close window to stop
echo ============================================
pause
