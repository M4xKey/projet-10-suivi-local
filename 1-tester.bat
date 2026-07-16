@echo off
rem Tests du coeur du tracker (aucune installation necessaire).
cd /d "%~dp0"
node --test tests/tracker.test.js
if errorlevel 1 (
  echo.
  echo === ECHEC : copie la sortie dans la session Claude ===
) else (
  echo.
  echo === OK ===
)
pause
