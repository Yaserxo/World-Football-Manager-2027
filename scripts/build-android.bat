@echo off
setlocal
cd /d "%~dp0\.."
echo ================================================
echo  World Football Manager 2027 - Build Android
echo ================================================
where node >nul 2>nul || (echo ERRORE: installa Node.js 24 LTS e riprova. & pause & exit /b 1)
if not defined ANDROID_HOME if not defined ANDROID_SDK_ROOT (
  echo ERRORE: Android SDK non trovato. Installa Android Studio e configura l'SDK.
  echo Apri Android Studio, completa il setup e installa Android SDK Platform API 24 o superiore.
  pause
  exit /b 1
)
echo [1/3] Installazione dipendenze...
call npm install
if errorlevel 1 (echo Installazione dipendenze non riuscita. & pause & exit /b 1)
if not exist "android\gradlew.bat" (
  echo [2/3] Creazione progetto Android...
  call npx cap add android
  if errorlevel 1 (echo Creazione progetto Android non riuscita. & pause & exit /b 1)
) else (
  echo [2/3] Progetto Android gia presente.
)
call npx cap sync android
if errorlevel 1 (echo Sincronizzazione Android non riuscita. & pause & exit /b 1)
echo [3/3] Compilazione APK debug...
pushd android
call gradlew.bat assembleDebug
if errorlevel 1 (popd & echo Compilazione APK non riuscita. & pause & exit /b 1)
popd
echo.
echo APK creato in:
echo android\app\build\outputs\apk\debug\app-debug.apk
pause
