import { Response } from "express";
import { ResultTypes } from "../types/result.types";

export function sendResult<T>(res: Response, result: ResultTypes<T>) {
  if (!result.ok) {
    return res.status(result.status).json({
      ok: false,
      status: result.status,
      error: result.error,
    });
  }

  return res.status(result.status).json({
    ok: true,
    status: result.status,
    data: result.data,
  });
}

export function fail(status: number, error: string): ResultTypes<never> {
  return { ok: false, status: status, error: error };
}

export function success<T>(data: T, status = 200): ResultTypes<T> {
  return { ok: true, status, data };
}