// Frontend-owned API contract types. Deliberately NOT shared with the backend:
// keep in sync with the API's responses by hand so the two can be split apart.
export type Role = 'customer' | 'owner' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  name: string;
}
