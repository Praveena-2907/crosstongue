import axios from 'axios';
import { apiClient } from './client';
import type {
  AuthSession,
  LoginPayload,
  RegisterPayload,
  Role,
  User,
} from '@/types/auth';

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function getString(record: UnknownRecord, keys: string[]) {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === 'string' && value.trim()) {
      return value;
    }
  }

  return undefined;
}

function getRole(value: unknown): Role | null {
  if (value === 'learner' || value === 'editor' || value === 'admin') {
    return value;
  }

  return null;
}

function unwrapPayload<T>(payload: T | { data: T }): T {
  if (isRecord(payload) && 'data' in payload) {
    return payload.data as T;
  }

  return payload as T;
}

function normalizeUser(value: unknown): User | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = getString(value, ['id', '_id', 'userId']);
  const name = getString(value, ['name', 'fullName', 'full_name']);
  const email = getString(value, ['email']);
  const role = getRole(value.role);

  if (!id || !name || !email || !role) {
    return null;
  }

  return {
    id,
    name,
    email,
    role,
  };
}

function normalizeSession(value: unknown): AuthSession {
  const payload = unwrapPayload(value);

  if (!isRecord(payload)) {
    throw new Error('Invalid authentication response.');
  }

  const token =
    getString(payload, ['token', 'accessToken', 'access', 'jwt']) ??
    (isRecord(payload.tokens)
      ? getString(payload.tokens, ['token', 'accessToken', 'access', 'jwt'])
      : undefined);

  const refreshToken =
    getString(payload, ['refreshToken', 'refresh']) ??
    (isRecord(payload.tokens)
      ? getString(payload.tokens, ['refreshToken', 'refresh'])
      : undefined);

  const directUser = normalizeUser(payload.user);
  const embeddedUser = directUser ?? normalizeUser(payload);

  if (!token) {
    throw new Error('Authentication token was not returned.');
  }

  return {
    token,
    refreshToken,
    user: embeddedUser,
  };
}

function normalizeRegisterResult(value: unknown) {
  const payload = unwrapPayload(value);

  if (!isRecord(payload)) {
    return {
      message: 'Registration completed successfully.',
      user: null,
    };
  }

  const message =
    getString(payload, ['message', 'detail']) ??
    'Registration completed successfully.';

  return {
    message,
    user: normalizeUser(payload.user) ?? normalizeUser(payload),
  };
}

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (isRecord(data)) {
      const detail = getString(data, ['message', 'detail', 'error']);

      if (detail) {
        return detail;
      }

      for (const value of Object.values(data)) {
        if (typeof value === 'string' && value.trim()) {
          return value;
        }

        if (Array.isArray(value) && typeof value[0] === 'string') {
          return value[0];
        }
      }
    }

    return error.message || 'Something went wrong.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong.';
}

export async function login(payload: LoginPayload) {
  const response = await apiClient.post('/auth/login', {
    email: payload.email,
    password: payload.password,
  });

  return normalizeSession(response.data);
}

export async function register(payload: RegisterPayload) {
  const response = await apiClient.post('/auth/register', {
    name: payload.fullName,
    email: payload.email,
    password: payload.password,
  });

  return normalizeRegisterResult(response.data);
}

export async function logout() {
  await apiClient.post('/auth/logout');
}

export async function refresh() {
  const response = await apiClient.post('/auth/refresh');
  return normalizeSession(response.data);
}

export async function getCurrentUser() {
  const response = await apiClient.get('/auth/me');
  const payload = unwrapPayload(response.data);
  const user = normalizeUser(payload);

  if (!user) {
    throw new Error('Unable to load the current user.');
  }

  return user;
}
