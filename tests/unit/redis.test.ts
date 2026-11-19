import { describe, it, expect, afterAll } from "vitest";
import { isRedisHealthy, getRedisClient } from "@/lib/redis";
import {
  rateLimit,
  checkContactFormRateLimit,
  checkLoginRateLimit,
  checkLikeRateLimit,
  checkNewsletterRateLimit,
} from "@/lib/rate-limit";
import {
  incrementPostView,
  getPostViews,
  togglePostLike,
  getPostLikes,
  flushMetricsToDatabase,
} from "@/lib/views";

describe("Phase 3: Redis Integration", () => {
  afterAll(async () => {
    // Clean up test keys in Redis
    const client = await getRedisClient();
    if (client && client.status === "ready") {
      const keys = await client.keys("*test*");
      if (keys.length > 0) {
        await client.del(...keys);
      }
    }
  });

  describe("Health & Connection", () => {
    it("reports healthy when Redis is reachable", async () => {
      const healthy = await isRedisHealthy();
      expect(healthy).toBe(true);
    });

    it("returns active Redis client", async () => {
      const client = await getRedisClient();
      expect(client).not.toBeNull();
      const pong = await client?.ping();
      expect(pong).toBe("PONG");
    });
  });

  describe("Sliding-Window Rate Limiting", () => {
    it("allows requests up to the configured limit and blocks subsequent ones", async () => {
      const testKey = `test-user-${Date.now()}`;
      const limit = 3;
      const windowInSeconds = 10;

      // First 3 requests should succeed
      for (let i = 1; i <= limit; i++) {
        const result = await rateLimit({
          key: testKey,
          limit,
          windowInSeconds,
        });
        expect(result.success).toBe(true);
        expect(result.limit).toBe(limit);
        expect(result.remaining).toBe(limit - i);
      }

      // 4th request should fail
      const blocked = await rateLimit({
        key: testKey,
        limit,
        windowInSeconds,
      });
      expect(blocked.success).toBe(false);
      expect(blocked.remaining).toBe(0);
      expect(blocked.resetAt).toBeGreaterThan(Math.floor(Date.now() / 1000));
    });

    it("evaluates helper rate limiters correctly", async () => {
      const ip = `192.168.1.${Math.floor(Math.random() * 250)}`;

      const contact = await checkContactFormRateLimit(ip);
      expect(contact.limit).toBe(5);
      expect(contact.success).toBe(true);

      const login = await checkLoginRateLimit(ip);
      expect(login.limit).toBe(10);
      expect(login.success).toBe(true);

      const like = await checkLikeRateLimit(ip);
      expect(like.limit).toBe(30);
      expect(like.success).toBe(true);

      const newsletter = await checkNewsletterRateLimit(ip);
      expect(newsletter.limit).toBe(5);
      expect(newsletter.success).toBe(true);
    });
  });

  describe("Post Views & Visitor Deduplication", () => {
    const slug = "test-post-" + Date.now();
    const visitorHash = "visitor-hash-" + Math.random().toString(36).slice(2);

    it("increments view count on first visit", async () => {
      const res1 = await incrementPostView(slug, visitorHash);
      expect(res1.isNewView).toBe(true);
      expect(res1.views).toBeGreaterThanOrEqual(1);

      const current = await getPostViews(slug);
      expect(current).toBe(res1.views);
    });

    it("deduplicates subsequent views from same visitor within 1 hour", async () => {
      const initial = await getPostViews(slug);
      const res2 = await incrementPostView(slug, visitorHash);
      expect(res2.isNewView).toBe(false);
      expect(res2.views).toBe(initial);
    });

    it("increments view for a distinct visitor", async () => {
      const initial = await getPostViews(slug);
      const res3 = await incrementPostView(slug, "visitor-hash-distinct-2");
      expect(res3.isNewView).toBe(true);
      expect(res3.views).toBe(initial + 1);
    });
  });

  describe("Post Likes & Toggle Behavior", () => {
    const slug = "test-like-post-" + Date.now();
    const visitorA = "user-a-" + Math.random().toString(36).slice(2);
    const visitorB = "user-b-" + Math.random().toString(36).slice(2);

    it("toggles like on and off idempotently", async () => {
      // 1. Initial check
      const initial = await getPostLikes(slug, visitorA);
      expect(initial.liked).toBe(false);

      // 2. Like the post
      const likedRes = await togglePostLike(slug, visitorA);
      expect(likedRes.liked).toBe(true);
      expect(likedRes.likes).toBe(initial.likes + 1);

      // Verify status
      const check1 = await getPostLikes(slug, visitorA);
      expect(check1.liked).toBe(true);
      expect(check1.likes).toBe(likedRes.likes);

      // 3. User B likes the post
      const userBLiked = await togglePostLike(slug, visitorB);
      expect(userBLiked.liked).toBe(true);
      expect(userBLiked.likes).toBe(likedRes.likes + 1);

      // 4. User A unlikes the post
      const unlikedRes = await togglePostLike(slug, visitorA);
      expect(unlikedRes.liked).toBe(false);
      expect(unlikedRes.likes).toBe(userBLiked.likes - 1);

      // Verify status for user A and user B
      const checkA = await getPostLikes(slug, visitorA);
      expect(checkA.liked).toBe(false);
      const checkB = await getPostLikes(slug, visitorB);
      expect(checkB.liked).toBe(true);
    });
  });

  describe("Metrics Database Sync", () => {
    it("handles flushing dirty sets gracefully", async () => {
      const flushResult = await flushMetricsToDatabase();
      expect(typeof flushResult.flushedViews).toBe("number");
      expect(typeof flushResult.flushedLikes).toBe("number");
    });
  });
});
