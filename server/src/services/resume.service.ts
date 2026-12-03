import { and, eq } from "drizzle-orm";
import { db } from "../db";
import { resumes } from "../db/schema/resume-schema";
import { ResumeType } from "../types/resume.types";
import { fail, success } from "../utils/sendResult";
import { medias } from "../db/schema";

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

  if (existing) return fail(409, "This file is already used by another resume.");

  const [newResume] = await db
    .insert(resumes)
    .values({ title: title, userId: userId, role: role, resumeId: resumeId })
    .returning();

  return success(newResume, 201);
}
