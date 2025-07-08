import { app, BrowserWindow, screen, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import isDev from 'electron-is-dev';
import os from 'os';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
function createWindow() {
    const preloadPath = path.join(__dirname, 'preload.js');
    console.log('Preload path:', preloadPath);
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    const win = new BrowserWindow({
        width,
        height,
        title: 'Zentry man',
        icon: path.join(__dirname, './public/zentryIcon.ico'),
        resizable: true,
        minimizable: true,
        maximizable: true,
        autoHideMenuBar: false,
        frame: true,
        transparent: false,
        fullscreen: false,
        webPreferences: {
            contextIsolation: true,
            sandbox: true,
            nodeIntegration: false,
            preload: preloadPath,
        },
    });
    // console.log('isDev mode:', isDev);
    // console.log("Hello World");
    if (isDev) {
        win.loadURL('http://localhost:5173');
        win.webContents.openDevTools();
    }
    else {
        // Sử dụng loadFile thay vì loadURL
        win.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}
ipcMain.handle('get-ip-address', async () => {
    try {
        const networkInterfaces = os.networkInterfaces();
        let ipAddress;
        for (const interfaceName in networkInterfaces) {
            const interfaces = networkInterfaces[interfaceName];
            if (interfaces) {
                for (const iface of interfaces) {
                    if (iface.family === 'IPv4' && !iface.internal) {
                        ipAddress = iface.address;
                        break;
                    }
                }
            }
            if (ipAddress)
                break;
        }
        return ipAddress || 'Không tìm thấy địa chỉ IP';
    }
    catch (error) {
        console.error('Lỗi khi lấy IP:', error);
        return 'Lỗi khi lấy IP';
    }
});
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
