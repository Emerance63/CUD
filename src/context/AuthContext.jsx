import { createContext, useContext, useMemo, useState } from "react";
import {
  loginRequest,
  registerRequest,
  saveSession,
  clearSession,
  getToken,
  getSavedUser,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSavedUser());

  const login = async ({ email, password }) => {
    const result = await loginRequest({ email, password });
    if (!result?.accessToken) {
      throw new Error("Login failed. Please check your credentials.");
    }
    const userData = { email, role: result.role };
    saveSession(userData, result.accessToken);
    setUser(userData);
  };

  const register = async ({ email, password }) => {
    await registerRequest({ email, password });
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout, register }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider.");
  return context;
}
