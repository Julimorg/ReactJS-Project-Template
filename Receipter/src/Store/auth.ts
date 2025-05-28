import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userName:string|null;
  setTokens: (accessToken: string|null, refreshToken: string|null,userName:string|null) => void;
  clearTokens: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      userName: null,
      setTokens: (accessToken, refreshToken,userName) => set({ accessToken, refreshToken ,userName}),
      clearTokens: () => set({ accessToken: null, refreshToken: null,userName: null}),
    }),
    {
      name: 'auth-storage', 
    }
  )
);
