import { app, BrowserWindow, screen } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import isDev from 'electron-is-dev';
//? Lấy __dirname tương tự như CommonJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
function createWindow() {
    const preloadPath = path.join(__dirname, 'preload.js');
    console.log('Preload path:', preloadPath);
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    const win = new BrowserWindow({
        width: width, // custome width và height
        height: height,
        title: "Zentry man",
        icon: path.join(__dirname, 'zentry.webp'),
        resizable: true, // Thay đổi khung desktop
        minimizable: true, // thu nhỏ khung
        maximizable: true, // phóng to khung
        autoHideMenuBar: false, // hiện menu bar
        frame: true, // Hiện thị khung cửa sổ
        transparent: false, // cửa sổ trong suốt
        fullscreen: false, // set fullscreen
        webPreferences: {
            contextIsolation: true,
            sandbox: true,
            nodeIntegration: false,
            preload: preloadPath,
        },
    });
    win.loadURL(isDev
        ? 'http://localhost:5173'
        : `file://${path.join(__dirname, '../dist/index.html')}`);
    if (isDev) {
        win.webContents.openDevTools();
    }
}
app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0)
            createWindow();
    });
});
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin')
        app.quit();
});
