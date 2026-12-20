import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const parseList = (value: string | undefined, fallback: string[]): string[] => {
  if (!value) return fallback;
  return value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
};

export default {
  node_env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  app_url: process.env.APP_URL || "http://localhost:5000",
  client_url: process.env.CLIENT_URL || "http://localhost:5173",
  database_url: process.env.DATABASE_URL || "",
  direct_url: process.env.DIRECT_URL || "",
  bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS || "10",
  jwt_access_secret: process.env.JWT_ACCESS_SECRET || "",
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET || "",
  jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN || "1d",
  jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  university_email_domains: parseList(process.env.UNIVERSITY_EMAIL_DOMAIN, [
    "university.edu",
  ]),
  email_verification_expires_minutes:
    Number(process.env.EMAIL_VERIFICATION_EXPIRES_MINUTES) || 15,
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from: process.env.EMAIL_FROM || "Pora Shesh <no-reply@university.edu>",
  },
  ai: {
    provider: (process.env.AI_PROVIDER || "gemini").toLowerCase(),
    gemini_api_key: process.env.GEMINI_API_KEY || "",
    openai_api_key: process.env.OPENAI_API_KEY || "",
    model: process.env.AI_MODEL || "gemini-2.5-flash",
    embedding_model: process.env.AI_EMBEDDING_MODEL || "text-embedding-004",
  },
  storage: {
    provider: (process.env.STORAGE_PROVIDER || "local").toLowerCase(),
    upload_dir: process.env.UPLOAD_DIR || "uploads/pdfs",
    max_pdf_size_mb: Number(process.env.MAX_PDF_SIZE_MB) || 20,
    cloudinary_cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
    cloudinary_api_key: process.env.CLOUDINARY_API_KEY || "",
    cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET || "",
  },
};
