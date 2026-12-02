import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { env } from "../config/env";
import { mediaExtensions } from "../config/mediaConfig";
import { db } from "../db";
import { medias } from "../db/schema";
import { fail, success } from "../utils/sendResult";
import * as storageService from "./storage.service";

export async function addMedias(userId: string, files: Express.Multer.File[]) {
  if (!files.length) return fail(400, "At least one file is required.");
  if (files.some((file) => !mediaExtensions[file.mimetype]))
    return fail(400, "Only JPG, PNG, WEBP, PDF, DOC and DOCX files are allowed.");

  const data = [];

  for (const file of files) {
    const fileName = `${randomUUID()}.${mediaExtensions[file.mimetype]}`;
    const key = `medias/${userId}/${fileName}`;

    await storageService.uploadFile(key, file);

    const [media] = await db
      .insert(medias)
      .values({ userId, key, name: file.originalname, type: file.mimetype, size: file.size })
      .returning();

    data.push({
      id: media.id,
      name: media.name,
      url: `${env.API_URL}/uploads/${fileName}`,
      type: media.type,
      size: media.size,
      createdAt: media.createdAt,
    });
  }

  return success(data, 201);
}

export async function getMedia(userId: string, fileName: string) {
  const [media] = await db
    .select()
    .from(medias)
    .where(eq(medias.key, `medias/${userId}/${fileName}`))
    .limit(1);

  return media;
}
