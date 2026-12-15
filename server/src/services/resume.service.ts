import path from "node:path";
import { and, desc, eq } from "drizzle-orm";
import { env } from "../config/env";
import { db } from "../db";
import { resumeQuestions, resumes } from "../db/schema/resume-schema";
import { ResumeType } from "../types/resume.types";
import { fail, success } from "../utils/sendResult";
import { medias } from "../db/schema";
import * as storageService from "./storage.service"
import { readResumeText } from "./resume-parser.service";

export async function uploadResume({
  userId,
  title,
  role,
  resumeId,
}: ResumeType) {
  if (!title) return fail(400, "Please enter a resume title.");
  if (!userId) return fail(400, "User not found.");
  if (!role) return fail(400, "Please enter a resume role.");
  if (!resumeId) return fail(400, "Please upload a resume.");

  const [media] = await db
    .select({ id: medias.id })
    .from(medias)
    .where(and(eq(medias.id, resumeId), eq(medias.userId, userId)))
    .limit(1);

  if (!media) return fail(404, "File not found.");

  const [existing] = await db
    .select({ id: resumes.id })
    .from(resumes)
    .where(eq(resumes.resumeId, resumeId))
    .limit(1);

  if (existing)
    return fail(409, "This file is already used by another resume.");

  const [newResume] = await db
    .insert(resumes)
    .values({ title: title, userId: userId, role: role, resumeId: resumeId })
    .returning();

  return success(newResume, 201);
}

export async function getResumeList(userId: string) {
  if (!userId) return fail(401, "User not found.");

  const rows = await db
    .select({
      id: resumes.id,
      title: resumes.title,
      role: resumes.role,
      createdAt: resumes.createdAt,
      media: medias,
    })
    .from(resumes)
    .innerJoin(medias, eq(medias.id, resumes.resumeId))
    .where(eq(resumes.userId, userId))
    .orderBy(desc(resumes.createdAt));

  const resumeList = rows.map((row) => ({
    id: row.id,
    title: row.title,
    role: row.role,
    createdAt: row.createdAt,
    file: {
      id: row.media.id,
      name: row.media.name,
      url: `${env.API_URL}/uploads/${path.basename(row.media.key)}`,
      type: row.media.type,
      size: row.media.size,
    },
  }));

  return success(resumeList, 200);
}

export async function generateResumeQuestions( userId: string, resumeId: string, skills: string[]){
  if (!resumeId) return fail(400, "Please select a resume.");
  if (!Array.isArray(skills) || !skills.length) return fail(400, "Please add at least one skill.");

  const [row] = await db
  .select({role: resumes.role, key: medias.key, type: medias.type})
  .from(resumes)
  .innerJoin(medias, eq(medias.id, resumes.resumeId))
  .where(and(eq(resumes.id, resumeId), eq(resumes.userId, userId)))
  .limit(1)

  if(!row) return fail(404, "Resume not found")

  const [existing] = await db
  .select({id: resumeQuestions.id})
  .from(resumeQuestions)
  .where(eq(resumeQuestions.resumeId, resumeId))
  .limit(1)

  if (existing) return fail(409, "Questions are already generated for this resume.")

  const buffer = await storageService.getFile(row.key)
  const text = await readResumeText(buffer, row.type)

  // if (!text.trim()) return fail(400, "We couldn't read any text from this resume.");

  console.log("Raw resume text", text);
  
  return fail(501, "Question generation is not ready yet.");
}