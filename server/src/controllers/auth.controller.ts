import type { Request, Response } from "express";
import { readText } from "../utils/helpers";
import * as authService from "../services/auth.service.js";
import { sendResult, success } from "../utils/sendResult";
import { env } from "../config/env";
import { authConfig } from "../config/authConfig";

const cookieOptions = {
  secure: env.NODE_ENV === "production",
  sameSite: "strict",
} as const;

export async function register(req: Request, res: Response) {
  const name = readText(req.body?.name);
  const email = readText(req.body?.email).toLowerCase();
  const password = String(req.body?.password || "");

  sendResult(res, await authService.register({ name, email, password }));
}

export async function login(req: Request, res: Response) {
  const email = readText(req.body?.email).toLowerCase()
  const password = String(req.body?.password || "");

  const result = await authService.login({email, password})
  if (!result.ok) return sendResult(res, result)

  const maxAge = authConfig.tokenDays * 24 * 60 * 60 * 1000;

  res.cookie("interview_auth_token", result.data.token, {
    ...cookieOptions,
    httpOnly: true,
    maxAge,
  });
  res.cookie("interview_logged_in", "1", { ...cookieOptions, maxAge });

  sendResult(res, success(result.data.user));
}

export async function logout(req: Request, res: Response) {
  res.clearCookie("interview_auth_token", { ...cookieOptions, httpOnly: true });
  res.clearCookie("interview_logged_in", cookieOptions);

  sendResult(res, success(null));
}