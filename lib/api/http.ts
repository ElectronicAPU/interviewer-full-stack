import axios, { type AxiosInstance } from "axios";
import { useAuthStore } from "@/store/auth-store";

const config = {
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
  withCredentials: true,
};

export const API = axios.create({
  ...config,
  headers: {
    "Content-Type": "application/json",
  },
});

export const MEDIA_API = axios.create({
  ...config,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

function handleUnauthorized(client: AxiosInstance) {
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        useAuthStore.getState().logout();
      }
      return Promise.reject(error);
    },
  );
}

handleUnauthorized(API);
handleUnauthorized(MEDIA_API);
