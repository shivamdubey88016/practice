import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import {
  getCurrentUser,
  login as apiLogin,
  logout as apiLogout,
  register as apiRegister,
  updateProfile as apiUpdateProfile,
  updateMembership as apiUpdateMembership,
  getUserStats,
  saveUserStats,
  initializeStorage,
} from '../api/auth';
import type { User, UserStats } from '../types';

interface AuthContextType {
  user: User | null;
  stats: UserStats | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (profile: Partial<User['profile']>) => Promise<void>;
  updateMembership: (tier: User['membership']) => Promise<void>;
  refreshStats: () => void;
  updateStats: (stats: UserStats) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshStats = useCallback(() => {
    if (user) setStats(getUserStats(user.id));
  }, [user]);

  useEffect(() => {
    initializeStorage().then(() => {
      const current = getCurrentUser();
      setUser(current);
      if (current) setStats(getUserStats(current.id));
      setLoading(false);
    });
  }, []);

  const login = async (email: string, password: string) => {
    const u = await apiLogin(email, password);
    setUser(u);
    setStats(getUserStats(u.id));
  };

  const register = async (data: { name: string; email: string; password: string }) => {
    const u = await apiRegister(data);
    setUser(u);
    setStats(getUserStats(u.id));
  };

  const logout = async () => {
    await apiLogout();
    setUser(null);
    setStats(null);
  };

  const updateProfile = async (profile: Partial<User['profile']>) => {
    if (!user) return;
    const updated = await apiUpdateProfile(user.id, profile);
    setUser(updated);
  };

  const updateMembership = async (tier: User['membership']) => {
    if (!user) return;
    const updated = await apiUpdateMembership(user.id, tier);
    setUser(updated);
  };

  const updateStats = async (newStats: UserStats) => {
    if (!user) return;
    await saveUserStats(user.id, newStats);
    setStats(newStats);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        loading,
        login,
        register,
        logout,
        updateProfile,
        updateMembership,
        refreshStats,
        updateStats,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
