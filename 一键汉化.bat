@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\patch_asar.ps1" -Action install -GameDir "%~1"
echo.
pause
