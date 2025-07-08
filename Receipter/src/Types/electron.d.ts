export interface ElectronAPI {
  sendMessage: (message: string) => void;
  onMessage: (callback: (event: Electron.IpcRendererEvent, ...args: unknown[]) => void) => void;
  getIpAddress: () => Promise<string>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}