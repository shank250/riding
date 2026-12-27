import type { AuthResponse, LoginInput, RegisterInput, AuthUser } from '@riding/shared';

// Set EXPO_PUBLIC_API_URL in apps/customer/.env (see .env.example).
const BASE = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(typeof body.message === 'string' ? body.message : `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  login: (body: LoginInput) => request<AuthResponse>('/auth/customer/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body: RegisterInput) => request<AuthResponse>('/auth/customer/register', { method: 'POST', body: JSON.stringify(body) }),
  me: (token: string) => request<AuthUser>('/auth/me', {}, token),
};
