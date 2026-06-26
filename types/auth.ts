export type Role = 'learner' | 'editor' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type TokenPayload = {
  sub: string;
  role: Role;
  exp: number;
};

export type LoginPayload = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

export type AuthSession = {
  token: string;
  refreshToken?: string;
  user: User | null;
};
