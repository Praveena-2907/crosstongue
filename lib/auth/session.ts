import type { Role } from '@/types/auth';

export const AUTH_TOKEN_COOKIE = 'crosstongue_token';
export const AUTH_ROLE_COOKIE = 'crosstongue_role';
export const AUTH_STORAGE_KEY = 'crosstongue-auth';
export const AUTH_REMEMBER_KEY = 'crosstongue-auth-remember';

type CookieOptions = {
  maxAge?: number;
};

function hasWindow() {
  return typeof window !== 'undefined';
}

function writeCookie(name: string, value: string, options?: CookieOptions) {
  if (!hasWindow()) {
    return;
  }

  const segments = [`${name}=${encodeURIComponent(value)}`, 'Path=/', 'SameSite=Lax'];

  if (options?.maxAge) {
    segments.push(`Max-Age=${options.maxAge}`);
  }

  window.document.cookie = segments.join('; ');
}

export function readCookie(name: string) {
  if (!hasWindow()) {
    return null;
  }

  const prefix = `${name}=`;
  const cookie = window.document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(prefix));

  if (!cookie) {
    return null;
  }

  return decodeURIComponent(cookie.slice(prefix.length));
}

export function clearAuthCookies() {
  if (!hasWindow()) {
    return;
  }

  window.document.cookie = `${AUTH_TOKEN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  window.document.cookie = `${AUTH_ROLE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function syncAuthCookies(options: {
  token: string | null;
  role: Role | null;
  rememberMe?: boolean;
}) {
  if (!options.token || !options.role) {
    clearAuthCookies();
    return;
  }

  const maxAge = options.rememberMe ? 60 * 60 * 24 * 30 : undefined;

  writeCookie(AUTH_TOKEN_COOKIE, options.token, { maxAge });
  writeCookie(AUTH_ROLE_COOKIE, options.role, { maxAge });
}

function getActiveStorage() {
  if (!hasWindow()) {
    return null;
  }

  const remember = window.localStorage.getItem(AUTH_REMEMBER_KEY) === 'true';
  return remember ? window.localStorage : window.sessionStorage;
}

export function getStoredRememberPreference() {
  if (!hasWindow()) {
    return false;
  }

  return window.localStorage.getItem(AUTH_REMEMBER_KEY) === 'true';
}

export function setPersistPreference(remember: boolean) {
  if (!hasWindow()) {
    return;
  }

  const source = remember ? window.sessionStorage : window.localStorage;
  const target = remember ? window.localStorage : window.sessionStorage;
  const existingState = source.getItem(AUTH_STORAGE_KEY);

  window.localStorage.setItem(AUTH_REMEMBER_KEY, String(remember));

  if (existingState) {
    target.setItem(AUTH_STORAGE_KEY, existingState);
    source.removeItem(AUTH_STORAGE_KEY);
  }
}

export const authStorage = {
  getItem(name: string) {
    return getActiveStorage()?.getItem(name) ?? null;
  },
  setItem(name: string, value: string) {
    getActiveStorage()?.setItem(name, value);
  },
  removeItem(name: string) {
    if (!hasWindow()) {
      return;
    }

    window.localStorage.removeItem(name);
    window.sessionStorage.removeItem(name);
  },
};
