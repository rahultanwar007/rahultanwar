/* eslint-disable @typescript-eslint/no-require-imports */
// lib/cache/redis-cache-handler.js
// Custom CacheHandler implementation for Next.js 16 'use cache: remote'
// Gracefully degrades to an in-memory cache if Redis is unreachable (e.g. during next build).

const Redis = require("ioredis");

let redisClient = null;
let redisAvailable = false;
let redisInitAttempted = false;

// Local in-memory fallback cache
const memoryCache = new Map();
const pendingSets = new Map();
const tagTimestamps = new Map();

function getRedis() {
  if (redisInitAttempted) {
    return redisAvailable ? redisClient : null;
  }
  redisInitAttempted = true;

  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl && process.env.NODE_ENV === "production" && !process.env.NEXT_PHASE) {
    console.warn("[redis-cache-handler] REDIS_URL not configured, falling back to memory cache");
    return null;
  }

  try {
    redisClient = new Redis(redisUrl || "redis://localhost:6379", {
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
      lazyConnect: true,
      retryStrategy(times) {
        if (times > 3) return null;
        return Math.min(times * 100, 1000);
      },
    });

    redisClient.on("connect", () => {
      redisAvailable = true;
    });

    redisClient.on("error", (err) => {
      if (redisAvailable) {
        console.warn("[redis-cache-handler] Redis error:", err.message);
      }
      redisAvailable = false;
    });

    redisClient.connect().then(() => {
      redisAvailable = true;
    }).catch(() => {
      redisAvailable = false;
    });

    return redisClient;
  } catch {
    redisAvailable = false;
    return null;
  }
}

function streamFromBytes(bytes) {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
}

const redisCacheHandler = {
  async get(cacheKey) {
    // Wait for any pending set operation on this key
    const pendingPromise = pendingSets.get(cacheKey);
    if (pendingPromise) {
      try {
        await pendingPromise;
      } catch {
        // Ignore set failures for concurrent readers
      }
    }

    const redis = getRedis();

    // 1. Try reading from Redis if connected
    if (redis && redisAvailable) {
      try {
        const raw = await redis.get(`cache:${cacheKey}`);
        if (raw) {
          const entry = JSON.parse(raw);
          const bytes = Buffer.from(entry.value, "base64");

          let revalidate = entry.revalidate;
          for (const tag of entry.tags || []) {
            const tagData = tagTimestamps.get(tag) || {};
            if (tagData.expired > entry.timestamp && tagData.expired <= Date.now()) {
              return undefined;
            }
            if (tagData.stale > entry.timestamp) {
              revalidate = -1;
            }
          }

          return {
            value: streamFromBytes(bytes),
            tags: entry.tags || [],
            stale: entry.stale,
            timestamp: entry.timestamp,
            expire: entry.expire,
            revalidate,
          };
        }
      } catch {
        // Fall back to memory cache on Redis error
      }
    }

    // 2. Fall back to memory cache
    const memEntry = memoryCache.get(cacheKey);
    if (!memEntry) return undefined;

    let revalidate = memEntry.revalidate;
    for (const tag of memEntry.tags || []) {
      const tagData = tagTimestamps.get(tag) || {};
      if (tagData.expired > memEntry.timestamp && tagData.expired <= Date.now()) {
        return undefined;
      }
      if (tagData.stale > memEntry.timestamp) {
        revalidate = -1;
      }
    }

    return {
      ...memEntry,
      revalidate,
      value: streamFromBytes(memEntry.value),
    };
  },

  async set(cacheKey, pendingEntry) {
    let resolvePending;
    const pendingPromise = new Promise((resolve) => {
      resolvePending = resolve;
    });
    pendingSets.set(cacheKey, pendingPromise);

    try {
      const entry = await pendingEntry;

      // Consume value stream into Uint8Array
      const value = new Uint8Array(
        await new Response(entry.value).arrayBuffer()
      );

      // Save in memory cache
      memoryCache.set(cacheKey, { ...entry, value });

      // Save in Redis if available
      const redis = getRedis();
      if (redis && redisAvailable) {
        try {
          const payload = JSON.stringify({
            value: Buffer.from(value).toString("base64"),
            tags: entry.tags,
            stale: entry.stale,
            timestamp: entry.timestamp,
            expire: entry.expire,
            revalidate: entry.revalidate,
          });

          if (Number.isFinite(entry.expire) && entry.expire > 0) {
            await redis.set(`cache:${cacheKey}`, payload, "EX", Math.max(1, Math.ceil(entry.expire)));
          } else {
            await redis.set(`cache:${cacheKey}`, payload);
          }
        } catch {
          // Redis write error ignored defensively
        }
      }
    } catch {
      // Discard failed cache generation
    } finally {
      resolvePending();
      pendingSets.delete(cacheKey);
    }
  },

  async refreshTags() {
    const redis = getRedis();
    if (redis && redisAvailable) {
      try {
        const tags = await redis.smembers("revalidated-tags");
        if (tags && tags.length > 0) {
          const pipeline = redis.pipeline();
          for (const t of tags) {
            pipeline.hgetall(`tag:${t}`);
          }
          const results = await pipeline.exec();
          if (results) {
            tags.forEach((tag, idx) => {
              const res = results[idx]?.[1];
              if (res && res.expired) {
                tagTimestamps.set(tag, {
                  expired: Number(res.expired),
                  stale: Number(res.stale || 0),
                });
              }
            });
          }
        }
      } catch {
        // Tag sync error ignored
      }
    }
  },

  async getExpiration(tags) {
    if (!tags || tags.length === 0) return 0;
    let max = 0;
    for (const tag of tags) {
      const item = tagTimestamps.get(tag);
      if (item?.expired && item.expired > max) {
        max = item.expired;
      }
    }
    return max;
  },

  async updateTags(tags, durations) {
    if (!tags || tags.length === 0) return;
    const now = Date.now();
    const redis = getRedis();
    const isRedisLive = redis && redisAvailable;

    const pipeline = isRedisLive ? redis.pipeline() : null;

    for (const tag of tags) {
      const existing = tagTimestamps.get(tag) || {};
      if (durations && durations.expire !== undefined) {
        existing.stale = now;
        existing.expired = now + durations.expire * 1000;
      } else {
        existing.expired = now;
      }
      tagTimestamps.set(tag, existing);

      if (pipeline) {
        pipeline.hset(`tag:${tag}`, {
          expired: String(existing.expired),
          stale: String(existing.stale || 0),
        });
        pipeline.sadd("revalidated-tags", tag);
      }
    }

    if (pipeline) {
      try {
        await pipeline.exec();
      } catch {
        // Pipeline write error ignored
      }
    }
  },
};

module.exports = redisCacheHandler;
