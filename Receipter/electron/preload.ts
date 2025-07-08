import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  sendMessage: (message: string) => ipcRenderer.send('message', message),
  onMessage: (callback: (event: Electron.IpcRendererEvent, ...args: unknown[]) => void) =>
    ipcRenderer.on('message', callback),
  getIpAddress: () => ipcRenderer.invoke('get-ip-address'),
});