import type { Request, Response } from "express";
import { readText } from "../utils/helpers";
import * as authService from "../services/auth.service.js";
import { sendResult, success } from "../utils/sendResult";
import { env } from "../config/env";
import { authConfig } from "../config/authConfig";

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

  res.cookie("interview_auth_token", result.data.token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: authConfig.tokenDays * 24 * 60 * 60 * 1000
  })

  sendResult(res, success(result.data.user));
}