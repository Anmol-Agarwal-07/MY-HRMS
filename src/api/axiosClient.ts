import { clearAuthCookies, getBearerToken } from "@/appSingleton/authSingleton";
import axios from "axios";
import type { ApiResponse } from "./types";
import { getApiErrorMessage } from "./apiError";

const baseURL = import.meta.env.VITE_API_BASE_URL;

const axiosClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = getBearerToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response) => {
    const data = response.data as ApiResponse;

    if (typeof data?.statusCode === "number") {
      const isSuccess = data.statusCode >= 200 && data.statusCode < 300;
      if (!isSuccess) {
        if (data.statusCode === 401) {
          clearAuthCookies();
        }
        return Promise.reject(new Error(data.message || "Request failed"));
      }
    }
    return response;
  },
  (error) => {
    const message = getApiErrorMessage(error);

    if (error?.response?.status === 401) {
      clearAuthCookies();
    }

    return Promise.reject(new Error(message));
  },
);

export default axiosClient;
