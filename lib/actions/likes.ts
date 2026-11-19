"use server";

import { headers } from "next/headers";
import { checkLikeRateLimit } from "@/lib/rate-limit";
import { togglePostLike } from "@/lib/views";

async function getClientIp(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    return forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

export async function toggleLikeAction(slug: string, visitorId: string) {
  const clientIp = await getClientIp();

  // Rate limit likes per IP
  const rateLimit = await checkLikeRateLimit(clientIp);
  if (!rateLimit.success) {
    return {
      success: false,
      error: "You are liking too quickly. Please wait a moment.",
    };
  }

  const result = await togglePostLike(slug, visitorId);
  return {
    success: true,
    likes: result.likes,
    liked: result.liked,
  };
}
