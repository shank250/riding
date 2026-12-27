import { z } from 'zod';

/** Who is using the app. `owner` = a property/vehicle owner running their business in the admin portal. */
export const roles = ['customer', 'owner', 'admin'] as const;
export type Role = (typeof roles)[number];

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(72),
  name: z.string().min(1).max(100),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1).max(72),
});
export type LoginInput = z.infer<typeof loginSchema>;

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
