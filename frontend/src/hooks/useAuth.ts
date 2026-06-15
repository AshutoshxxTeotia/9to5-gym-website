import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import * as authService from '../services/auth.service';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    const u = await authService.login({ email, password });
    setUser(u);
    localStorage.setItem('user', JSON.stringify(u));
    return u;
  }, []);

  const register = useCallback(async (data: { name: string; email: string; password: string; phone?: string }) => {
    const u = await authService.register(data);
    setUser(u);
    localStorage.setItem('user', JSON.stringify(u));
    return u;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const isAdmin = user?.role === 'ADMIN';
  const isLoggedIn = !!user;

  return { user, isLoggedIn, isAdmin, login, register, logout };
}
