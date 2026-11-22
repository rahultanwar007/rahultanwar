import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";

export const auth = betterAuth({
  baseURL:
    env.BETTER_AUTH_URL ||
    process.env.BETTER_AUTH_URL ||
    "https://tnwr.in",
  trustedOrigins: [
    "https://tnwr.in",
    "https://www.tnwr.in",
    "http://localhost:3001",
    ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
  ],
  secret:
    env.BETTER_AUTH_SECRET ||
    process.env.BETTER_AUTH_SECRET ||
    "dev-secret-change-in-production-min-32-chars",
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true, // Prevents public signup; only seeded admin user can sign in
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "USER",
        input: false,
      },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
});

export type Auth = typeof auth;
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;

