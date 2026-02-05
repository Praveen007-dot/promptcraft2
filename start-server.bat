@echo off
title PromptCraft Dev Server
cd /d "d:\Promptcraft 2.0\promptcraft-app"

echo ===========================================
echo     PromptCraft Development Server
echo ===========================================
echo.
echo Starting server on http://localhost:3000
echo Press Ctrl+C to stop
echo.

npm run dev

pause
