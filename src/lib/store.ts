import { create } from 'zustand';
import { getToken, clearToken } from './api';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company' | 'admin';
  company?: string;
}

interface AppState {
  currentUser: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  token: getToken(),

  setAuth: (user, token) => set({ currentUser: user, token }),

  logout: () => {
    clearToken();
    set({ currentUser: null, token: null });
  },
}));
