"use client";
import { useEffect, useRef } from "react";
import { useAuthStore } from "@/store/auth-store";

export default function AuthInit() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    useAuthStore.getState().checkAuth();
  }, []);

  return null;
}
