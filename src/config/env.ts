import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().default("3000"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL environment variable is required"),
  JWT_SECRET: z.string().min(1, "JWT_SECRET environment variable is required"),
  JWT_EXPIRES_IN: z.union([z.string(), z.number()]).default("1h"),
  JWT_REFRESH_SECRET: z.string().min(1, "JWT_REFRESH_SECRET environment variable is required"),
  JWT_REFRESH_EXPIRES_IN: z.union([z.string(), z.number()]).default("7d"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("Invalid environment variables:", _env.error.format());
  throw new Error("Invalid environment configuration");
}

export const env = _env.data;
