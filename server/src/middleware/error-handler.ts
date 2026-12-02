import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { fail, sendResult } from "../utils/sendResult";

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  if (err instanceof MulterError) return sendResult(res, fail(400, err.message));

  console.error(err);
  sendResult(res, fail(500, "Internal server error."));
}
