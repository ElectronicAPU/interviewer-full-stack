import type { Request, Response } from "express";
import * as resumeService from "../services/resume.service.js";
import { sendResult } from "../utils/sendResult";

export async function uploadResume(req: Request, res: Response) {
  const { title, role, resumeId } = req.body;

  return sendResult(
    res,
    await resumeService.uploadResume({userId: res.locals.userId, title, role, resumeId}),
  );
}


export async function getResumeList(req: Request, res: Response) {
  const userId = res.locals?.userId

  return sendResult(res, await resumeService.getResumeList(userId))
}

export async function generateResumeQuestions(req: Request, res: Response) {
  const { resumeId, skills } = req.body;

  return sendResult(
    res,
    await resumeService.generateResumeQuestions(res.locals.userId, resumeId, skills),
  );
}