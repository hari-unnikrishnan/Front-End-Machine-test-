import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';
import { authAPI } from '@/lib/api';

interface AuthState {
  mobile: string;
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
}

interface AuthActions {
  setMobile: (mobile: string) => void;
  login: (accessToken: string, refreshToken: string, user: User) => void;
  logout: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      mobile: '',
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,
      user: null,
      setMobile: (mobile) => set({ mobile }),
      login: (accessToken, refreshToken, user) => {
        localStorage.setItem('access_token', accessToken);
        set({
          isAuthenticated: true,
          accessToken,
          refreshToken,
          user,
        });
      },
      logout: async () => {
        try {
          await authAPI.logout();
        } catch {}
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        set({
          mobile: '',
          isAuthenticated: false,
          accessToken: null,
          refreshToken: null,
          user: null,
        });
      },
    }),
    {
      name: 'nexlearn-auth',
    }
  )
);

