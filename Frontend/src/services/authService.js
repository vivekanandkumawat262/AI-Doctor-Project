import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function loginUser(data) {
  const response = await api.post("/auth/login", data);

  return response.data;
}

export async function registerUser(data) {
  const response = await api.post("/auth/register", data);

  return response.data;
}

export async function forgotPassword(data) {
  const response = await api.post("/auth/forgot-password", data);

  return response.data;
}

export async function verifyOTP(data) {
  const response = await api.post(
    "/auth/verify-otp",
    data
  );

  return response.data;
}

export async function resetPassword(data) {
  const response = await api.post(
    "/auth/reset-password",
    data
  );

  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");

  return response.data;
}

export async function logoutUser() {
  const response = await api.post("/auth/logout");

  return response.data;
}

export default api;