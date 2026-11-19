"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { checkNewsletterRateLimit } from "@/lib/rate-limit";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

async function getClientIp(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    return forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

export async function subscribeNewsletter(
  email: string,
  ipOverride?: string
) {
  const clientIp = ipOverride || (await getClientIp());

  const rateLimit = await checkNewsletterRateLimit(clientIp);
  if (!rateLimit.success) {
    return {
      success: false,
      error: "Too many subscription attempts. Please try again later.",
    };
  }

  const validation = newsletterSchema.safeParse({ email });
  if (!validation.success) {
    return {
      success: false,
      error: "Please provide a valid email address.",
    };
  }

  try {
    await prisma.subscriber.upsert({
      where: { email: validation.data.email },
      update: { subscribed: true },
      create: {
        email: validation.data.email,
        subscribed: true,
      },
    });

    return {
      success: true,
    };
  } catch (err) {
    console.error("[newsletter] Subscription failed:", err);
    return {
      success: false,
      error: "Could not subscribe at this time.",
    };
  }
}
