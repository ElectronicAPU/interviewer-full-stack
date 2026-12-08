import { API } from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { clearIsAuth, getIsAuth } from "@/helpers/get-auth";
import type { User } from "@/features/auth/types";
import { create } from "zustand";

type AuthStatus = "loading" | "authenticated" | "not-authenticated";

export type AuthState = {
  status: AuthStatus;
  user: User | null, 
  checkAuth: () => Promise<void>;
  setAuthenticated: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  user: null,
  checkAuth: async () => {
    if (!getIsAuth()) return set({ status: "not-authenticated", user: null });

    try {
      const { data } = await API.get(ENDPOINTS.user.profile);
      set({ status: "authenticated", user: data.data });
    } catch {
      set({ status: "not-authenticated", user: null });
    }
  },
  setAuthenticated: (user) => set({ status: "authenticated", user }),
  logout: () => {
    clearIsAuth();
    set({ status: "not-authenticated", user: null });
  },
}));
