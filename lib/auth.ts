import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { twoFactor } from "better-auth/plugins";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { BRAND_NAME } from "@/lib/brand";
import { getRedisClient } from "@/lib/redis";
import { handleAdminSessionCreated } from "@/lib/login-alerts";

const memoryStorage = new Map<string, { value: string; expiresAt: number }>();

const secondaryStorage = {
  get: async (key: string) => {
    const redis = await getRedisClient();
    if (redis) {
      try {
        return await redis.get(`auth:${key}`);
      } catch {
        // fallback to memory
      }
    }
    const entry = memoryStorage.get(key);
    if (!entry) return null;
    if (entry.expiresAt && entry.expiresAt < Date.now()) {
      memoryStorage.delete(key);
      return null;
    }
    return entry.value;
  },
  set: async (key: string, value: string, ttl?: number) => {
    const redis = await getRedisClient();
    if (redis) {
      try {
        if (ttl && ttl > 0) {
          await redis.set(`auth:${key}`, value, "EX", ttl);
        } else {
          await redis.set(`auth:${key}`, value);
        }
        return;
      } catch {
        // fallback to memory
      }
    }
    memoryStorage.set(key, {
      value,
      expiresAt: ttl && ttl > 0 ? Date.now() + ttl * 1000 : 0,
    });
  },
  delete: async (key: string) => {
    const redis = await getRedisClient();
    if (redis) {
      try {
        await redis.del(`auth:${key}`);
        return;
      } catch {
        // fallback to memory
      }
    }
    memoryStorage.delete(key);
  },
  getAndDelete: async (key: string) => {
    const val = await secondaryStorage.get(key);
    if (val !== null) {
      await secondaryStorage.delete(key);
    }
    return val;
  },
  increment: async (key: string, ttl?: number) => {
    const redis = await getRedisClient();
    if (redis) {
      try {
        const count = await redis.incr(`auth:${key}`);
        if (count === 1 && ttl && ttl > 0) {
          await redis.expire(`auth:${key}`, ttl);
        }
        return count;
      } catch {
        // fallback to memory
      }
    }
    const existing = await secondaryStorage.get(key);
    const next = (existing ? Number(existing) || 0 : 0) + 1;
    await secondaryStorage.set(key, String(next), ttl);
    return next;
  },
};

const DEV_FALLBACK_SECRET = "dev-secret-change-in-production-min-32-chars";

/**
 * Resolves the auth secret. In production a missing, default, or short secret
 * is a fatal misconfiguration (sessions could be forged), so we fail closed.
 */
export function resolveAuthSecret(): string {
  const secret =
    process.env.BETTER_AUTH_SECRET || process.env.AUTH_SECRET || "";
  const isProdRuntime =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PHASE !== "phase-production-build";

  if (!secret || secret === DEV_FALLBACK_SECRET || secret.length < 32) {
    if (isProdRuntime) {
      throw new Error(
        "BETTER_AUTH_SECRET must be set to a random value of at least 32 characters in production."
      );
    }
    return secret && secret.length >= 32 ? secret : env.BETTER_AUTH_SECRET || DEV_FALLBACK_SECRET;
  }
  return secret;
}

export const auth = betterAuth({
  appName: BRAND_NAME,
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
  secret: resolveAuthSecret(),
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secondaryStorage,
  rateLimit: {
    enabled: true,
    window: 60,
    max: 30,
    storage: "secondary-storage",
  },
  plugins: [
    twoFactor({
      issuer: BRAND_NAME,
    }),
  ],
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
  databaseHooks: {
    session: {
      create: {
        after: async (session, ctx) => {
          try {
            await handleAdminSessionCreated({
              userId: session.userId,
              ipAddress: session.ipAddress,
              userAgent: session.userAgent,
              reqHeaders: ctx?.headers,
            });
          } catch (err) {
            console.warn("[auth] Login alert hook failed:", err);
          }
        },
      },
    },
  },
});

export type Auth = typeof auth;
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;

