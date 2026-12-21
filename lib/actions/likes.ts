"use server";

import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { z } from "zod";
import { checkLikeRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-ip";
import { togglePostLike } from "@/lib/views";
import { VISITOR_COOKIE } from "@/lib/visitor";

const slugSchema = z
  .string()
  .min(1)
  .max(200)
  .regex(/^[a-z0-9-]+$/i, "Invalid slug");

/**
 * Resolves the visitor id from an httpOnly cookie (created on first like).
 * The client can never pick or read its id, so likes cannot be inflated by
 * rotating ids in localStorage.
 */
async function getOrCreateVisitorId(): Promise<string> {
  const jar = await cookies();
  const existing = jar.get(VISITOR_COOKIE)?.value;
  if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing;

  const id = randomUUID();
  jar.set(VISITOR_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return id;
}

export async function toggleLikeAction(slug: string) {
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) {
    return { success: false, error: "Invalid article." };
  }

  const clientIp = await getClientIp();
  const rateLimit = await checkLikeRateLimit(clientIp);
  if (!rateLimit.success) {
    return {
      success: false,
      error: "You are liking too quickly. Please wait a moment.",
    };
  }

  let visitorId: string;
  try {
    visitorId = await getOrCreateVisitorId();
  } catch {
    return { success: false, error: "Could not record like." };
  }

  const result = await togglePostLike(parsedSlug.data, visitorId);
  return {
    success: true,
    likes: result.likes,
    liked: result.liked,
  };
}
