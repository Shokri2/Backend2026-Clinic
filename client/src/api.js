import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const clearSession = () => {
  ["token", "currentUser", "user"].forEach((key) => localStorage.removeItem(key));
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// An expired session sends the user back to the login page
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url?.startsWith("/auth/");

    if (error.response?.status === 401 && !isLogin) {
      clearSession();
      window.location.replace("/login");
    }

    return Promise.reject(error);
  },
);
