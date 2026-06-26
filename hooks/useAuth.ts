'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useAuthStore } from '@/store/authStore';
import {
  getApiErrorMessage,
  getCurrentUser as getCurrentUserRequest,
  login as loginRequest,
  logout as logoutRequest,
  refresh as refreshRequest,
  register as registerRequest,
} from '@/lib/api/auth';
import { getStoredRememberPreference, setPersistPreference, syncAuthCookies } from '@/lib/auth/session';
import type { LoginPayload, RegisterPayload } from '@/types/auth';

export function useAuth() {
  const initializedRef = useRef(false);
  const {
    clearAuth,
    loading,
    role,
    setLoading,
    setSession,
    token,
    user,
  } = useAuthStore();

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true);

    try {
      setPersistPreference(payload.rememberMe);
      const session = await loginRequest(payload);
      const resolvedUser = session.user ?? (await getCurrentUserRequest());
      const resolvedRole = resolvedUser.role;

      setSession({
        user: resolvedUser,
        token: session.token,
        role: resolvedRole,
      });
      syncAuthCookies({
        token: session.token,
        role: resolvedRole,
        rememberMe: payload.rememberMe,
      });

      return resolvedUser;
    } catch (error) {
      clearAuth();
      throw new Error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [clearAuth, setLoading, setSession]);

  const register = useCallback(async (payload: RegisterPayload) => {
    setLoading(true);

    try {
      return await registerRequest(payload);
    } catch (error) {
      throw new Error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [setLoading]);

  const logout = useCallback(async () => {
    setLoading(true);

    try {
      await logoutRequest();
    } catch {
      // Ignore logout request failures so the client can still clear state.
    } finally {
      clearAuth();
      setLoading(false);
    }
  }, [clearAuth, setLoading]);

  const refreshToken = useCallback(async () => {
    try {
      const session = await refreshRequest();
      const nextRole = session.user?.role ?? role;

      setSession({
        user: session.user ?? user,
        token: session.token,
        role: nextRole,
      });
      syncAuthCookies({
        token: session.token,
        role: nextRole,
        rememberMe: getStoredRememberPreference(),
      });

      return session.token;
    } catch (error) {
      clearAuth();
      throw new Error(getApiErrorMessage(error));
    }
  }, [clearAuth, role, setSession, user]);

  const getCurrentUser = useCallback(async () => {
    try {
      const nextUser = await getCurrentUserRequest();

      if (!token) {
        throw new Error('No active token found.');
      }

      setSession({
        user: nextUser,
        token,
        role: nextUser.role,
      });
      syncAuthCookies({
        token,
        role: nextUser.role,
        rememberMe: getStoredRememberPreference(),
      });

      return nextUser;
    } catch (error) {
      throw new Error(getApiErrorMessage(error));
    }
  }, [setSession, token]);

  useEffect(() => {
    if (initializedRef.current || !token || user) {
      return;
    }

    initializedRef.current = true;

    void (async () => {
      try {
        setLoading(true);
        await getCurrentUser();
      } catch {
        try {
          await refreshToken();
          await getCurrentUser();
        } catch {
          clearAuth();
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [clearAuth, getCurrentUser, refreshToken, setLoading, token, user]);

  return {
    user,
    role,
    token,
    loading,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
    refreshToken,
    getCurrentUser,
  };
}
