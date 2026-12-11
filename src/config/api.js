import axios from "axios";
import { logoutUser } from "../utils/logoutUser";
const ACCESS_TOKEN_KEY = import.meta.env.VITE_ACCESS_TOKEN_KEY || "accessToken";

const api = axios.create({
  baseURL: "/path",
  withCredentials: true,
});

let refreshPromise = null;

api.interceptors.request.use(
  (config) => {
    config.headers["X-Client-Type"] = "web";

    if (!config.headers?.Authorization) {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post("/path/api/auth/refresh", {}, { withCredentials: true })
          .then((res) => {
            const newAccessToken = res.data[ACCESS_TOKEN_KEY];

            if (!newAccessToken) {
              throw new Error("No access token returned from refresh endpoint");
            }

            localStorage.setItem(ACCESS_TOKEN_KEY, newAccessToken);

            api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

            return newAccessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      return api(originalRequest);
    } catch (refreshError) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      await logoutUser();
      return Promise.reject(refreshError);
    }
  },
);

export default api;
