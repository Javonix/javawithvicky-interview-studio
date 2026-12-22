@echo off
cd /d "%~dp0"
where node >nul 2>&1
if %errorlevel%==0 (
 echo Starting JavaWithVicky at http://localhost:8080
 echo Open that URL in Chrome or Edge. Press Ctrl+C to stop the server.
 node serve.mjs
 goto finish
)
where py >nul 2>&1
if %errorlevel%==0 (
 py -3 --version >nul 2>&1
 if not errorlevel 1 (
  echo Open http://localhost:8080 in Chrome or Edge.
  py -3 -m http.server 8080 --bind 127.0.0.1
  goto finish
 )
)
where python >nul 2>&1
if %errorlevel%==0 (
 python --version >nul 2>&1
 if not errorlevel 1 (
  echo Open http://localhost:8080 in Chrome or Edge.
  python -m http.server 8080 --bind 127.0.0.1
  goto finish
 )
)
echo Node.js or Python was not found. Opening the static page directly.
echo Browser storage can be unreliable when using file URLs; use localhost or GitHub Pages for persistent progress.
start "" "%~dp0index.html"
:finish
pause
