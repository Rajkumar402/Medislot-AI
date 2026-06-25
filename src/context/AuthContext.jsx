import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi, setToken, getToken } from '../services/api';

const AuthContext = createContext(null);

/**
 * Global authentication state — login, register, logout, session restore.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /** Restore session from stored JWT on app load */
  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    authApi
      .me()
      .then((profile) => setUser(profile))
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await authApi.login({ email, password });
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const register = useCallback(async (fullName, email, password, phone) => {
    return authApi.register({ fullName, email, password, phone });
  }, []);

  const verifyEmail = useCallback(async (email, code) => {
    const data = await authApi.verifyEmail({ email, code });
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const resendOtp = useCallback(async (email, purpose = 'register') => {
    return authApi.resendOtp({ email, purpose });
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, verifyEmail, resendOtp, logout, isAuthenticated: !!user }}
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
