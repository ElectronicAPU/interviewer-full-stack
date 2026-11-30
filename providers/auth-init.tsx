"use client";
import { useAuthStore } from "@/store/auth-store";
import React, { useEffect } from "react";

export default function AuthInit() {
  const checkAuth = useAuthStore((state) => state.checkAuth);
  useEffect(() => checkAuth(), [checkAuth]);

  return null;
}
