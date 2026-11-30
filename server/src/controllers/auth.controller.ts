import type { Request, Response } from "express";
import { readText } from "../utils/helpers";
import * as authService from "../services/auth.service.js";
import { sendResult } from "../utils/sendResult";

export async function register(req: Request, res: Response) {
  const name = readText(req.body?.name);
  const email = readText(req.body?.email).toLowerCase();
  const password = String(req.body?.password || "");

  sendResult(res, await authService.register(name, email, password));
}
