import type { NextFunction, Request, Response } from "express";
import { verifyAuthToken } from "../utils/crypto";
import { fail, sendResult } from "../utils/sendResult";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const userId = verifyAuthToken(req.cookies?.interview_auth_token);
  if (!userId) return sendResult(res, fail(401, "Unauthorized."));

  res.locals.userId = userId;
  next();
}
