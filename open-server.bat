@echo off
rem Ddalkkak-sajeon: run local server on http://localhost:8765/ and open app + tests
rem The server runs in a separate minimized window. Close that window to stop it.
start "ddalkkak-server" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8765/"
start "" "http://localhost:8765/tests.html"
