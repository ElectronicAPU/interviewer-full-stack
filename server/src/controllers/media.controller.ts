import type { Request, Response } from "express";
import * as mediaService from "../services/media.service.js";
import * as storageService from "../services/storage.service.js";
import { fail, sendResult } from "../utils/sendResult";

export async function addMedias(req: Request, res: Response) {
  const files = (req.files ?? []) as Express.Multer.File[];

  sendResult(res, await mediaService.addMedias(res.locals.userId, files));
}

export async function getUpload(req: Request, res: Response) {
  const media = await mediaService.getMedia(res.locals.userId, String(req.params.filename));
  if (!media) return sendResult(res, fail(404, "File not found."));

  const file = await storageService.getFile(media.key);

  res.setHeader("Content-Type", media.type);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.send(file);
}
