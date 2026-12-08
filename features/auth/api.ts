import { useCustomMutation, useCustomQuery } from "@/hooks/use-tanstack-query";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { API } from "@/lib/api/http";
import { QUERY_KEYS } from "@/lib/api/query-key";
import type { ApiResponse } from "@/lib/api/types";
import { useAuthStore } from "@/store/auth-store";
import type { LoginInput, User } from "./types";

export async function getProfile() {
  const { data } = await API.get<ApiResponse<User>>(ENDPOINTS.user.profile);
  return data.data;
}

export async function login(body: LoginInput) {
  const { data } = await API.post<ApiResponse<User>>(ENDPOINTS.auth.login, body);
  return data.data;
}

export function useProfile() {
  const status = useAuthStore((state) => state.status);

  return useCustomQuery({
    queryKey: QUERY_KEYS.profile,
    queryFn: getProfile,
    enabled: status === "authenticated",
  });
}

export function useLogin() {
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useCustomMutation({
    mutationFn: login,
    onSuccess: (user) => setAuthenticated(user),
  });
}
