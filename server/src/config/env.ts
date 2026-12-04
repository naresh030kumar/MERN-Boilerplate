
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(5000),

  MONGODB_URI: z.string().min(1, "MongoDB URI is required"),

  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET must contain at least 32 characters"),

  // Access and Refresh Token Configuration
  ACCESS_TOKEN_SECRET: z
    .string()
    .min(32, "Access token secret must contain at least 32 characters"),

  ACCESS_TOKEN_EXPIRES_IN: z.string().default("15m"),

  REFRESH_TOKEN_EXPIRES_IN_DAYS: z.coerce.number().default(7),

  CLIENT_URL: z.string().url().default("http://localhost:5173"),

  // SMTP Configuration
  SMTP_HOST: z.string().min(1, "SMTP host is required"),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().email("Valid SMTP email is required"),
  SMTP_PASS: z.string().min(1, "SMTP password is required"),
  SMTP_FROM: z.string().email("Valid sender email is required"),

  // Cloudinary Configuration
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Environment validation failed:");
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;
