'use strict';

const { app, BrowserWindow, protocol, shell } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

// A stable, secure local origin keeps localStorage and IndexedDB persistent.
// This is important for career saves and the user's MP3 playlist.
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'wfm',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true
    }
  }
]);

if (require('electron-squirrel-startup')) {
  app.quit();
}

const WEB_ROOT = path.resolve(__dirname, '..', 'www');
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.webp': 'image/webp'
};

async function serveLocalApp(request) {
  try {
    const url = new URL(request.url);
    if (url.hostname !== 'app') {
      return new Response('Not found', { status: 404 });
    }

    const decoded = decodeURIComponent(url.pathname || '/index.html');
    const relative = decoded.replace(/^\/+/, '') || 'index.html';
    const filePath = path.resolve(WEB_ROOT, relative);
    const safeRoot = WEB_ROOT + path.sep;
    if (filePath !== path.join(WEB_ROOT, 'index.html') && !filePath.startsWith(safeRoot)) {
      return new Response('Forbidden', { status: 403 });
    }

    const body = await fs.readFile(filePath);
    const contentType = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    const status = error && error.code === 'ENOENT' ? 404 : 500;
    return new Response(status === 404 ? 'Not found' : 'Unable to load game', { status });
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 760,
    minHeight: 560,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#0b0f17',
    icon: path.join(__dirname, '..', 'assets', 'app-icon.png'),
    title: 'World Football Manager 2027',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url).catch(() => {});
    }
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('wfm://app/')) event.preventDefault();
  });
  win.loadURL('wfm://app/index.html');
  return win;
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.wfm.worldfootballmanager2027');
  protocol.handle('wfm', serveLocalApp);
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
