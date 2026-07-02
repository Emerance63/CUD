import axios from "axios";

const API_BASE_URL =
  "https://sms-express-app-1-production-a843.up.railway.app/api/auth";
const TOKEN_KEY = "story_app_token";
const USER_KEY = "story_app_current_user";

const authApi = axios.create({ baseURL: API_BASE_URL });

export const loginRequest = async (credentials) => {
  const response = await authApi.post("/login", credentials);
  return response.data;
};

export const registerRequest = async (values) => {
  const response = await authApi.post("/register", values);
  return response.data;
};

export const verifyEmailRequest = async (email, otp) => {
  const response = await authApi.post("/verify-email", { email, otp });
  return response.data;
};

export const resendVerificationRequest = async (email) => {
  const response = await authApi.post("/resend-verification", { email });
  return response.data;
};

export const saveSession = (user, token) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) ?? null;
  } catch {
    return null;
  }
};
