import type { Request, Response } from "express";
import { fail, sendResult } from "../utils/sendResult";

export async function getProfile(req: Request, res: Response) {
  sendResult(res, fail(501, "Profile is not available yet."));
}