import axios, { type AxiosInstance } from "axios";
import { useAuthStore } from "@/store/auth-store";
import { ApiResponse } from "./types";

type Method = "post" | "put" | "delete"
export interface HttpConfig {
  baseURL: string;
  withCredentials: boolean;
}

export interface FetchParams {
  [key: string]: unknown;
}

const config: HttpConfig = {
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


export const fetcher = async <T>(endponit: string, params?: FetchParams): Promise<T>  => {
const response = await API.get<ApiResponse<T>>(endponit, {params})
return response.data.data
}

export const changer = async <T>(endpoint: string, body: unknown, method: Method = "post"): Promise<T> => {
  const client = body instanceof FormData ? MEDIA_API : API
  const response = await client.request<ApiResponse<T>>({url: endpoint, method, data: body})
  return response.data.data
}