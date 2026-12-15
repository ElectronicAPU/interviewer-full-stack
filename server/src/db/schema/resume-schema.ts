import { jsonb, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "./timestamps";
import { users } from "./user-schema";
import { medias } from "./media-schema";
import { sql } from "drizzle-orm";

export interface SkillQuestionGroup {
  skill: string;
  questions: string[];
}

export const resumes = pgTable("resumes", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("userId").notNull().references(() => users.id, {onDelete: "cascade"}),
  title: text("title").notNull(),
  role: varchar("role").notNull(),
  resumeId: uuid("resume_id").notNull().unique().references(() => medias.id),
  ...timestamps,
});

export const resumeQuestions = pgTable("resume_questions", {
  id: uuid("id").primaryKey().defaultRandom(),
  resumeId: uuid("resume_id")
    .notNull()
    .unique()
    .references(() => resumes.id, { onDelete: "cascade" }),
  skills: text("skills").array().notNull().default(sql`'{}'::text[]`),
  questions: jsonb("questions")
    .$type<SkillQuestionGroup[]>()
    .notNull()
    .default(sql`'[]'::jsonb`),
  ...timestamps,
});

export type Resume = typeof resumes.$inferSelect
export type NewResume = typeof resumes.$inferInsert

export type ResumeQuestions = typeof resumeQuestions.$inferSelect
export type NewResumeQuestions = typeof resumeQuestions.$inferInsert