@echo off
title Backend
echo ============================================
echo   Starting Backend Server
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

:: Load environment variables from setenv.bat if it exists
if exist "%~dp0setenv.bat" (
    call "%~dp0setenv.bat"
)

cd /d "%~dp0backend-java" || (
    echo [ERROR] Cannot find backend-java directory
    pause
    exit /b 1
)

echo [1/2] Building project...
call mvn clean install -DskipTests
if errorlevel 1 (
    echo [ERROR] Build failed
    pause
    exit /b 1
)

echo.
echo [2/2] Starting backend (H2 dev mode)...
echo.
echo   API:      http://localhost:3001
echo   H2 Admin: http://localhost:3001/h2-console
echo.
echo   Press Ctrl+C to stop
echo ============================================
echo.

mvn spring-boot:run -Dspring-boot.run.profiles=dev
if errorlevel 1 (
    echo [ERROR] Backend failed to start
    pause
)
