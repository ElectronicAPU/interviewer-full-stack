import { pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "./timestamps";
import { users } from "./user-schema";
import { medias } from "./media-schema";

export const resumes = pgTable("resumes", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("userId").notNull().references(() => users.id, {onDelete: "cascade"}),
  title: text("title").notNull(),
  role: varchar("role").notNull(),
  resumeId: uuid("resume_id").notNull().unique().references(() => medias.id),
  ...timestamps,
});

export type Resume = typeof resumes.$inferSelect
export type NewResume = typeof resumes.$inferInsert