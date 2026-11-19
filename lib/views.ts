import { prisma } from "@/lib/prisma";
import { getRedisClient } from "./redis";

export interface PostStats {
  views: number;
  likes: number;
  liked?: boolean;
}

/**
 * Increment view count for a blog post with 1-hour visitor deduplication.
 */
export async function incrementPostView(
  slug: string,
  visitorHash?: string
): Promise<{ views: number; isNewView: boolean }> {
  const redis = await getRedisClient();

  if (redis) {
    try {
      const viewsKey = `views:post:${slug}`;
      const dirtyKey = "dirty:post:views";

      // Deduplicate: allow at most 1 view per visitor hash per hour
      if (visitorHash) {
        const dedupKey = `view:dedup:${slug}:${visitorHash}`;
        const isFresh = await redis.set(dedupKey, "1", "EX", 3600, "NX");
        if (!isFresh) {
          const currentViews = await getPostViews(slug);
          return { views: currentViews, isNewView: false };
        }
      }

      // Check if counter is already primed in Redis
      const exists = await redis.exists(viewsKey);
      if (!exists) {
        // Prime from database
        const post = await prisma.post.findUnique({
          where: { slug },
          select: { views: true },
        });
        const baseViews = post?.views || 0;
        await redis.set(viewsKey, String(baseViews));
      }

      const newViews = await redis.incr(viewsKey);
      await redis.sadd(dirtyKey, slug);

      return { views: newViews, isNewView: true };
    } catch (err) {
      if (process.env.NODE_ENV !== "test") {
        console.warn("[views] Redis view increment failed, falling back to DB:", err);
      }
    }
  }

  // Database fallback
  try {
    const updated = await prisma.post.update({
      where: { slug },
      data: { views: { increment: 1 } },
      select: { views: true },
    });
    return { views: updated.views, isNewView: true };
  } catch {
    return { views: 0, isNewView: false };
  }
}

/**
 * Get current total view count for a post.
 */
export async function getPostViews(slug: string): Promise<number> {
  const redis = await getRedisClient();

  if (redis) {
    try {
      const viewsKey = `views:post:${slug}`;
      const cached = await redis.get(viewsKey);

      if (cached !== null) {
        return Number(cached);
      }

      // Cache miss: read from DB and prime Redis
      const post = await prisma.post.findUnique({
        where: { slug },
        select: { views: true },
      });

      const count = post?.views || 0;
      await redis.set(viewsKey, String(count));
      return count;
    } catch {
      // Fall through to DB read
    }
  }

  const post = await prisma.post.findUnique({
    where: { slug },
    select: { views: true },
  });
  return post?.views || 0;
}

/**
 * Toggle or record a like for a blog post.
 */
export async function togglePostLike(
  slug: string,
  visitorId: string
): Promise<{ likes: number; liked: boolean }> {
  const redis = await getRedisClient();

  if (redis) {
    try {
      const likesKey = `likes:post:${slug}`;
      const visitorsKey = `likes:post:${slug}:visitors`;
      const dirtyKey = "dirty:post:likes";

      // Ensure base count is primed
      const exists = await redis.exists(likesKey);
      if (!exists) {
        const post = await prisma.post.findUnique({
          where: { slug },
          select: { likes: true },
        });
        await redis.set(likesKey, String(post?.likes || 0));
      }

      const isMember = await redis.sismember(visitorsKey, visitorId);
      let newCount = 0;
      let liked = false;

      if (isMember) {
        // Unlike
        await redis.srem(visitorsKey, visitorId);
        newCount = Math.max(0, await redis.decr(likesKey));
        liked = false;
      } else {
        // Like
        await redis.sadd(visitorsKey, visitorId);
        newCount = await redis.incr(likesKey);
        liked = true;
      }

      await redis.sadd(dirtyKey, slug);

      return { likes: newCount, liked };
    } catch (err) {
      if (process.env.NODE_ENV !== "test") {
        console.warn("[views] Redis like toggle failed, falling back to DB:", err);
      }
    }
  }

  // Database fallback
  const updated = await prisma.post.update({
    where: { slug },
    data: { likes: { increment: 1 } },
    select: { likes: true },
  });
  return { likes: updated.likes, liked: true };
}

/**
 * Get likes and user's liked status for a post.
 */
export async function getPostLikes(
  slug: string,
  visitorId?: string
): Promise<{ likes: number; liked: boolean }> {
  const redis = await getRedisClient();

  if (redis) {
    try {
      const likesKey = `likes:post:${slug}`;
      const visitorsKey = `likes:post:${slug}:visitors`;

      const cached = await redis.get(likesKey);
      let likesCount = 0;

      if (cached !== null) {
        likesCount = Number(cached);
      } else {
        const post = await prisma.post.findUnique({
          where: { slug },
          select: { likes: true },
        });
        likesCount = post?.likes || 0;
        await redis.set(likesKey, String(likesCount));
      }

      const liked = visitorId
        ? Boolean(await redis.sismember(visitorsKey, visitorId))
        : false;

      return { likes: likesCount, liked };
    } catch {
      // Fall through to DB read
    }
  }

  const post = await prisma.post.findUnique({
    where: { slug },
    select: { likes: true },
  });
  return { likes: post?.likes || 0, liked: false };
}

/**
 * Flush dirty Redis view and like counters to PostgreSQL.
 * Designed to run on a background schedule or on-demand.
 */
export async function flushMetricsToDatabase(): Promise<{
  flushedViews: number;
  flushedLikes: number;
}> {
  const redis = await getRedisClient();
  if (!redis) return { flushedViews: 0, flushedLikes: 0 };

  let flushedViews = 0;
  let flushedLikes = 0;

  try {
    // 1. Flush views
    const dirtyViews = await redis.smembers("dirty:post:views");
    for (const slug of dirtyViews) {
      const viewsStr = await redis.get(`views:post:${slug}`);
      if (viewsStr !== null) {
        await prisma.post.updateMany({
          where: { slug },
          data: { views: Number(viewsStr) },
        });
        flushedViews++;
      }
      await redis.srem("dirty:post:views", slug);
    }

    // 2. Flush likes
    const dirtyLikes = await redis.smembers("dirty:post:likes");
    for (const slug of dirtyLikes) {
      const likesStr = await redis.get(`likes:post:${slug}`);
      if (likesStr !== null) {
        await prisma.post.updateMany({
          where: { slug },
          data: { likes: Number(likesStr) },
        });
        flushedLikes++;
      }
      await redis.srem("dirty:post:likes", slug);
    }
  } catch (err) {
    console.error("[views] Error flushing metrics to database:", err);
  }

  return { flushedViews, flushedLikes };
}
