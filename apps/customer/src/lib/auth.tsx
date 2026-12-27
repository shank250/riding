import type { AuthResponse, AuthUser, LoginInput, RegisterInput } from '@riding/shared';
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { tokenStorage } from './storage';

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  login: (i: LoginInput) => Promise<void>;
  register: (i: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await tokenStorage.get();
        if (token) setUser(await api.me(token));
      } catch {
        await tokenStorage.clear();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const value = useMemo<AuthState>(() => {
    const accept = async (r: AuthResponse) => {
      await tokenStorage.set(r.accessToken);
      setUser(r.user);
    };
    return {
      user,
      loading,
      login: async (i) => accept(await api.login(i)),
      register: async (i) => accept(await api.register(i)),
      logout: async () => {
        await tokenStorage.clear();
        setUser(null);
      },
    };
  }, [user, loading]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
};
