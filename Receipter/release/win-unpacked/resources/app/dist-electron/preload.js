import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('electronAPI', {
    sendMessage: (message) => ipcRenderer.send('message', message),
    onMessage: (callback) => ipcRenderer.on('message', callback),
    getIpAddress: () => ipcRenderer.invoke('get-ip-address'),
});
