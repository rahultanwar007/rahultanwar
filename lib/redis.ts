import Redis, { type RedisOptions } from "ioredis";
import { env } from "@/lib/env";

const globalForRedis = globalThis as unknown as {
  redisClient: Redis | undefined;
};

function createRedisClient(): Redis {
  const redisUrl =
    env.REDIS_URL || process.env.REDIS_URL || "redis://localhost:6379";

  const options: RedisOptions = {
    maxRetriesPerRequest: 2,
    enableOfflineQueue: false,
    lazyConnect: true,
    retryStrategy(times) {
      if (times > 5) return null; // Stop retrying after 5 attempts
      return Math.min(times * 100, 2000);
    },
  };

  const client = new Redis(redisUrl, options);

  client.on("error", (err) => {
    // Log once without crashing the process
    if (process.env.NODE_ENV !== "test") {
      console.warn("[redis] Connection error:", err.message);
    }
  });

  return client;
}

export const redis = globalForRedis.redisClient ?? createRedisClient();

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redisClient = redis;
}

/**
 * Returns the active Redis client, connecting lazily if not already connected.
 */
export async function getRedisClient(): Promise<Redis | null> {
  try {
    if (redis.status === "wait") {
      await redis.connect();
    }
    return redis;
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(
        "[redis] Failed to connect:",
        error instanceof Error ? error.message : String(error)
      );
    }
    return null;
  }
}

/**
 * Checks whether Redis is alive and responding to ping.
 */
export async function isRedisHealthy(): Promise<boolean> {
  try {
    const client = await getRedisClient();
    if (!client) return false;
    const res = await client.ping();
    return res === "PONG";
  } catch {
    return false;
  }
}

