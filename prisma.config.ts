import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

// Load .env first, then override with .env.local if present
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env["DATABASE_URL"] || "postgresql://postgres:Pass%402Word@localhost:5432/rahultanwar",
  },
});
