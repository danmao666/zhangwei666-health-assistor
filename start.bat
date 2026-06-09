@echo off
chcp 65001 >nul
title Health Assistant
cls
echo ============================================
echo     Health Assistant - Launcher
echo ============================================
echo.
echo   [1] Start All (Backend + Frontend)
echo   [2] Start Backend only
echo   [3] Start Frontend only
echo   [4] Open project folders
echo   [0] Exit
echo.

:menu
set /p c=Enter number:
if "%c%"=="1" goto start-all
if "%c%"=="2" goto start-be
if "%c%"=="3" goto start-fe
if "%c%"=="4" goto open-folder
if "%c%"=="0" exit /b
goto menu

:start-all
echo Starting backend and frontend...
start "BE" cmd /c "cd /d %~dp0 && start-backend.bat"
start "FE" cmd /c "cd /d %~dp0 && start-frontend.bat"
echo Backend: http://localhost:3001
echo Frontend: http://localhost:5173
goto end

:start-be
echo Starting backend...
start "BE" cmd /c "cd /d %~dp0 && start-backend.bat"
goto end

:start-fe
echo Starting frontend...
start "FE" cmd /c "cd /d %~dp0 && start-frontend.bat"
goto end

:open-folder
start explorer %~dp0
goto end

:end
echo.
pause
exit /b
