import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8010/api/",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise = null;

const refreshAccessToken = async () => {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) return null;

  try {
    const response = await axios.post(`${api.defaults.baseURL}accounts/refresh/`, { refresh });
    localStorage.setItem("access", response.data.access);
    return response.data.access;
  } catch {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    return null;
  }
};

// A stale/expired access token sitting in localStorage would otherwise get
// attached to every request (including public ones) and fail with 401. On
// 401, try to refresh once; if that fails too, retry as anonymous so public
// endpoints still succeed for a now-logged-out visitor.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      localStorage.getItem("refresh")
    ) {
      originalRequest._retry = true;

      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccess = await refreshPromise;

      if (newAccess) {
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
      } else {
        delete originalRequest.headers.Authorization;
      }

      return api(originalRequest);
    }

    return Promise.reject(error);
  }
);

export default api;
