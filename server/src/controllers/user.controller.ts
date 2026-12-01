import type { Request, Response } from "express";
import { fail, sendResult, success } from "../utils/sendResult";
import * as userService from "../services/user.service.js"

export async function getProfile(req: Request, res: Response) {
  const user = await userService.getUserById(res.locals.userId)
  if(!user) return sendResult(res, fail(404, "User not found."))

  sendResult(res, success({ id: user.id, name: user.name, email: user.email, role: user.role }));
}