@echo off
setlocal
cd /d "%~dp0\.."
echo ================================================
echo  World Football Manager 2027 - Build Windows
echo ================================================
where node >nul 2>nul || (echo ERRORE: installa Node.js 24 LTS e riprova. & pause & exit /b 1)
echo [1/2] Installazione dipendenze...
call npm install
if errorlevel 1 (echo Installazione dipendenze non riuscita. & pause & exit /b 1)
echo [2/2] Creazione installer Windows...
call npm run make:windows
if errorlevel 1 (echo Build Windows non riuscita. & pause & exit /b 1)
echo.
echo Build completata. Cerca l'installer in out\make\squirrel.windows\x64\
echo Se la cartella contiene piu file, avvia WorldFootballManager2027-Setup.exe.
pause
