import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema",
  migrations: {
    path: "prisma/migrations",
  },
  // Prefer DIRECT_URL for Neon migrations when pooled DATABASE_URL is also configured.
  // Optional so `prisma generate` works without a database URL on fresh install.
  datasource: (process.env.DIRECT_URL || process.env.DATABASE_URL)
    ? { url: (process.env.DIRECT_URL || process.env.DATABASE_URL)! }
    : {},
});
