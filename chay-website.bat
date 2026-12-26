@echo off
title Mercedes-Benz website
cd /d "%~dp0"
echo Dang chay website. Giu cua so nay mo, dong cua so la tat website.
echo.
where python >nul 2>nul && (python server.py --open) || (py -3 server.py --open)
if errorlevel 1 pause
