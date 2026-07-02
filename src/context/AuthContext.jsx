import { createContext, useContext, useState, useMemo } from "react";
import {
  loginRequest, registerRequest, logoutRequest,
  saveSession, clearSession, getSavedUser, getRefreshToken,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSavedUser());

  const login = async ({ email, password }) => {
    const result = await loginRequest({ email, password });
    // API may return { accessToken, refreshToken, user } or { token, user } or just { email }
    const user = result.user || { email };
    const accessToken = result.accessToken || result.token || "";
    const refreshToken = result.refreshToken || "";
    saveSession(user, accessToken, refreshToken);
    setUser(user);
  };

  const register = async ({ email, password }) => {
    await registerRequest({ email, password });
    // after register, user must verify email — no session saved yet
  };

  const logout = async () => {
    const refreshToken = getRefreshToken();
    try { await logoutRequest(refreshToken); } catch { /* ignore */ }
    clearSession();
    setUser(null);
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
    register,
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
