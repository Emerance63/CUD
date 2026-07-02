import axios from "axios";

const BASE = "https://sms-express-app-1-production-a843.up.railway.app/api/auth";

const api = axios.create({ baseURL: BASE });

export const registerRequest = (data) => api.post("/register", data).then(r => r.data);
export const verifyEmailRequest = (email, otp) => api.post("/verify-email", { email, otp }).then(r => r.data);
export const resendVerificationRequest = (email) => api.post("/resend-verification", { email }).then(r => r.data);
export const loginRequest = (data) => api.post("/login", data).then(r => r.data);
export const refreshTokenRequest = (refreshToken) => api.post("/refresh-token", { refreshToken }).then(r => r.data);
export const logoutRequest = (refreshToken) => api.post("/logout", { refreshToken }).then(r => r.data);
export const forgotPasswordRequest = (email) => api.post("/forgot-password", { email }).then(r => r.data);
export const resetPasswordRequest = (email, otp, newPassword) => api.post("/reset-password", { email, otp, newPassword }).then(r => r.data);

export const saveSession = (user, accessToken, refreshToken) => {
  localStorage.setItem("sms_user", JSON.stringify(user));
  localStorage.setItem("sms_token", accessToken);
  localStorage.setItem("sms_refresh", refreshToken);
};

export const clearSession = () => {
  localStorage.removeItem("sms_user");
  localStorage.removeItem("sms_token");
  localStorage.removeItem("sms_refresh");
};

export const getToken = () => localStorage.getItem("sms_token");
export const getRefreshToken = () => localStorage.getItem("sms_refresh");
export const getSavedUser = () => {
  try { return JSON.parse(localStorage.getItem("sms_user")) ?? null; }
  catch { return null; }
};
