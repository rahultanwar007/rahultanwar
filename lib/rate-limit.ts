import { getRedisClient } from "./redis";

export interface RateLimitOptions {
  key: string;
  limit: number;
  windowInSeconds: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  resetAt: number; // Unix timestamp in seconds
}

// In-memory fallback map for offline Redis scenarios
const memoryFallback = new Map<string, number[]>();

/**
 * Atomic sliding-window rate limiter powered by Redis with in-memory fallback.
 */
export async function rateLimit({
  key,
  limit,
  windowInSeconds,
}: RateLimitOptions): Promise<RateLimitResult> {
  const now = Date.now();
  const windowMs = windowInSeconds * 1000;
  const windowStart = now - windowMs;
  const resetAt = Math.ceil((now + windowMs) / 1000);

  const redis = await getRedisClient();

  if (redis) {
    try {
      const redisKey = `ratelimit:${key}`;
      const member = `${now}:${Math.random().toString(36).substring(2, 9)}`;

      const pipeline = redis.pipeline();
      // 1. Remove timestamps outside the sliding window
      pipeline.zremrangebyscore(redisKey, 0, windowStart);
      // 2. Count current hits within the window
      pipeline.zcard(redisKey);
      // 3. Add current request timestamp
      pipeline.zadd(redisKey, now, member);
      // 4. Reset TTL on key to auto-expire
      pipeline.expire(redisKey, windowInSeconds * 2);

      const results = await pipeline.exec();

      if (results && results[1] && results[1][1] !== undefined) {
        const currentHits = Number(results[1][1]);
        const remaining = Math.max(0, limit - (currentHits + 1));
        const success = currentHits < limit;

        // If limit exceeded, remove the hit we just tentatively added
        if (!success) {
          await redis.zrem(redisKey, member);
        }

        return {
          success,
          limit,
          remaining: success ? remaining : 0,
          resetAt,
        };
      }
    } catch (err) {
      if (process.env.NODE_ENV !== "test") {
        console.warn("[rate-limit] Redis failed, using in-memory fallback:", err);
      }
    }
  }

  // ---------------- In-memory Fallback ----------------
  const timestamps = memoryFallback.get(key) || [];
  const validTimestamps = timestamps.filter((t) => t > windowStart);

  if (validTimestamps.length >= limit) {
    memoryFallback.set(key, validTimestamps);
    return {
      success: false,
      limit,
      remaining: 0,
      resetAt,
    };
  }

  validTimestamps.push(now);
  memoryFallback.set(key, validTimestamps);

  return {
    success: true,
    limit,
    remaining: limit - validTimestamps.length,
    resetAt,
  };
}

/**
 * Predefined Rate Limiters
 */

// Contact Form: 5 submissions per hour per IP
export async function checkContactFormRateLimit(
  ip: string
): Promise<RateLimitResult> {
  return rateLimit({
    key: `contact:${ip}`,
    limit: 5,
    windowInSeconds: 3600, // 1 hour
  });
}

// Admin Login: 10 attempts per 15 minutes per IP
export async function checkLoginRateLimit(
  ip: string
): Promise<RateLimitResult> {
  return rateLimit({
    key: `login:${ip}`,
    limit: 10,
    windowInSeconds: 900, // 15 minutes
  });
}

// Blog Post Likes: 30 likes per minute per IP
export async function checkLikeRateLimit(
  ip: string
): Promise<RateLimitResult> {
  return rateLimit({
    key: `likes:${ip}`,
    limit: 30,
    windowInSeconds: 60, // 1 minute
  });
}

// Newsletter subscription: 5 per hour per IP
export async function checkNewsletterRateLimit(
  ip: string
): Promise<RateLimitResult> {
  return rateLimit({
    key: `newsletter:${ip}`,
    limit: 5,
    windowInSeconds: 3600, // 1 hour
  });
}

/**
 * Generates standard rate-limiting HTTP headers.
 */
export function getRateLimitHeaders(
  result: RateLimitResult
): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(result.resetAt),
  };
}

