import { getIsAuth } from "@/helpers/get-auth";
import { create } from "zustand";

type AuthStatus = "loading" | "authenticated" | "not-authenticated";

export type AuthState = {
  status: AuthStatus;
  checkAuth: () => void;
  setAuthenticated: () => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  checkAuth: () => set({ status: getIsAuth() ? "authenticated" : "not-authenticated" }),
  setAuthenticated: () => set({ status: "authenticated" }),
  logout: () => set({ status: "not-authenticated" }),
}));
