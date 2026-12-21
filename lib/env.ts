import { z } from "zod";

const envSchema = z.object({
  // Database
  DATABASE_URL: z
    .string()
    .min(1, "DATABASE_URL is required")
    .default("postgresql://portfolio:portfolio@localhost:5432/portfolio"),

  // Redis
  REDIS_URL: z.string().default("redis://localhost:6379"),

  // Better Auth
  BETTER_AUTH_SECRET: z.string().default(() => process.env.AUTH_SECRET || "dev-secret-change-in-production-min-32-chars"),
  BETTER_AUTH_URL: z.string().url().default("http://localhost:3000"),

  // Storage
  STORAGE_PROVIDER: z.enum(["cloudinary", "s3"]).default("cloudinary"),

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),

  // AWS S3
  AWS_REGION: z.string().default("ap-south-1"),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),
  AWS_ENDPOINT: z.string().optional(),

  // Email
  RESEND_API_KEY: z.string().optional(),
  NEXT_EMAIL: z.string().email().optional(),
  NEXT_PUBLIC_EMAIL: z.string().email().optional(),
  CONTACT_EMAIL: z.string().email().default("rahul@tnwr.in"),

  // Spam Protection (Turnstile)
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),

  // Site Info
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().optional(),
  NEXT_PUBLIC_BOOKING_URL: z.string().optional(),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
  if (process.env.NODE_ENV === "production") {
    throw new Error("Invalid environment variables");
  }
}

export const env = parsed.success ? parsed.data : envSchema.parse({});
export const SITE_EMAIL =
  env.NEXT_EMAIL || env.NEXT_PUBLIC_EMAIL || env.CONTACT_EMAIL;
export type Env = z.infer<typeof envSchema>;

