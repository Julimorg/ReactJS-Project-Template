interface ElectronAPI {
  sendMessage: (message: string) => void;
  onMessage: (callback: (event: any, message: string) => void) => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};