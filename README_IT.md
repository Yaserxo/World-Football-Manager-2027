# World Football Manager 2027 — progetto Windows + Android

Questa cartella trasforma l'attuale gioco HTML in due app che condividono lo stesso motore:

- **Windows:** applicazione desktop Electron, con installer `.exe` (Squirrel).
- **Android:** applicazione Capacitor che incorpora il gioco in una WebView Android e produce un APK di test.

Il gioco originale aggiornato fornito dall’utente è incluso in `www/index.html`. Calendario, competizioni, rose, carriera, simulazione live e playlist MP3 restano nel progetto web originale. Il wrapper non riscrive il motore di gioco: lo incorpora in un’app desktop e in un’app Android.

## Requisiti

- Node.js **24 LTS** consigliato (Node 22.17+ per il toolchain Electron Forge; Capacitor 8 richiede Node 22+).
- Per Windows: Windows 10/11 a 64 bit.
- Per Android: Android Studio 2025.2.1 o successivo, Android SDK Platform API 24 o superiore e Java 21 (Android Studio include una JDK adatta).
- Connessione Internet al primo build per scaricare le dipendenze npm e i componenti Gradle/Android.

## Build Windows (installer .exe)

1. Estrai la cartella del progetto su un PC Windows.
2. Installa Node.js 24 LTS.
3. Fai doppio clic su `BUILD_WINDOWS.bat` nella cartella principale (in alternativa `scripts\build-windows.bat`).
4. A fine compilazione cerca `WorldFootballManager2027-Setup.exe` in `out\make\squirrel.windows\x64\` (o nella cartella `out\make\` se la versione del maker cambia la struttura).
5. Avvia l'installer e installa il gioco.

Per avviare in modalità sviluppo, apri un terminale nella cartella del progetto ed esegui:

```powershell
npm install
npm run start:desktop
```

## Build Android (APK)

1. Installa Android Studio e completa il primo avvio.
2. Apri **Tools → SDK Manager** e installa Android SDK Platform API 24 o superiore (è consigliata una piattaforma recente).
3. Verifica che la variabile `ANDROID_HOME` oppure `ANDROID_SDK_ROOT` punti alla cartella Android SDK. Android Studio può configurarla durante il setup.
4. Su Windows fai doppio clic su `BUILD_ANDROID.bat` nella cartella principale (in alternativa `scripts\build-android.bat`).
5. L'APK di test viene creato in:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

Copia `app-debug.apk` sul telefono e aprilo per installarlo. Potrebbe essere necessario autorizzare l'installazione da quella sorgente nelle impostazioni Android.

Per aprire il progetto nativo in Android Studio:

```powershell
npm install
npx cap add android
npx cap sync android
npx cap open android
```

## Build automatico su GitHub

Sono inclusi due workflow:

- `.github/workflows/build-windows.yml`
- `.github/workflows/build-android.yml`

Carica questa cartella in un repository GitHub, poi apri **Actions** e avvia `Build Windows installer` oppure `Build Android APK`. I file prodotti vengono allegati all'esecuzione come artifacts scaricabili. Il workflow Windows crea l'installer; quello Android crea un APK debug per test.

## Salvataggi e playlist MP3

Le carriere e la playlist MP3 vengono conservate nello storage locale dell'app (IndexedDB/localStorage). Windows e Android hanno archivi separati: i salvataggi del browser o della versione Windows **non vengono sincronizzati automaticamente** con Android. Per condividere le carriere tra dispositivi servirebbe aggiungere un sistema di esportazione/importazione o un backend cloud.

La prima volta che avvii la versione installata, potrebbe essere necessario ricaricare gli MP3 nella playlist: i file locali del browser non possono essere trasferiti automaticamente in una nuova app.

## Cosa è incluso e cosa no

Incluso: progetto sorgente, icona, wrapper desktop, configurazione Capacitor, script di build e workflow automatizzati.

Non sono inclusi file `.exe` o `.apk` già compilati: l'ambiente di questa sessione non dispone di Windows, Android Studio/SDK e Gradle configurati. I pacchetti vengono generati eseguendo gli script su un PC compatibile o tramite i workflow GitHub.

L'APK generato dal workflow è una build **debug** per installazione e prova privata, non una release firmata per Google Play. Per la pubblicazione bisogna creare una chiave di firma privata e generare un AAB/APK release.

## Verifica rapida

Dalla cartella del progetto esegui:

```powershell
npm run check
```

Questo controlla la presenza dell'HTML e la sintassi JavaScript degli script inline del gioco.
