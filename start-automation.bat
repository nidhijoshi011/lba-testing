@echo off
echo 🚀 RPT OpenFin Automation Quick Start
echo ====================================
echo.

echo 📋 Prerequisites Check:
echo - OpenFin application configured
echo - Python dependencies installed
echo - Playwright dependencies installed
echo.

echo 🏃 Starting automation...
cd /d "%~dp0lba_playwright_tests"
powershell -ExecutionPolicy Bypass -File "run-automation.ps1"

pause
