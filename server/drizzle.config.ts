import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config({ path: "../.env" });

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error("Database URL is missing is .env");
}

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
