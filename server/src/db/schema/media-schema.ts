import { integer, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "./timestamps.js";
import { users } from "./user-schema.js";

export const medias = pgTable("medias", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  key: varchar("key").notNull().unique(),
  name: text("name").notNull(),
  type: varchar("type").notNull(),
  size: integer("size").notNull(),
  ...timestamps,
});

export type Media = typeof medias.$inferSelect;
export type NewMedia = typeof medias.$inferInsert;
