'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { authStorage, clearAuthCookies, syncAuthCookies } from '@/lib/auth/session';
import type { Role, User } from '@/types/auth';

type AuthState = {
  user: User | null;
  role: Role | null;
  token: string | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setRole: (role: Role | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setSession: (session: { user: User | null; token: string; role: Role | null }) => void;
  logout: () => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      role: null,
      token: null,
      loading: false,
      setUser: (user) => set({ user, role: user?.role ?? null }),
      setRole: (role) => set({ role }),
      setToken: (token) => set({ token }),
      setLoading: (loading) => set({ loading }),
      setSession: (session) =>
        set({
          user: session.user,
          token: session.token,
          role: session.role ?? session.user?.role ?? null,
        }),
      logout: () => {
        clearAuthCookies();
        set({
          user: null,
          token: null,
          role: null,
          loading: false,
        });
      },
      clearAuth: () => {
        syncAuthCookies({ token: null, role: null });
        set({
          user: null,
          token: null,
          role: null,
          loading: false,
        });
      },
    }),
    {
      name: 'crosstongue-auth',
      storage: createJSONStorage(() => authStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        role: state.role,
      }),
    },
  ),
);
