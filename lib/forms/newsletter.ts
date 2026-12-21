import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkNewsletterRateLimit } from "@/lib/rate-limit";
import { looksLikeBot, verifyTurnstile } from "@/lib/turnstile";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(200),
});

export interface NewsletterExtras {
  turnstileToken?: string;
  /** Honeypot: must stay empty. */
  website?: string;
  startedAt?: number;
}

export type NewsletterResult =
  | { success: true }
  | { success: false; error: string };

/**
 * Core newsletter pipeline. NOT a Server Action: the client can never choose `ip`.
 */
export async function processNewsletter(
  email: string,
  ip: string,
  extras: NewsletterExtras = {}
): Promise<NewsletterResult> {
  const rateLimit = await checkNewsletterRateLimit(ip);
  if (!rateLimit.success) {
    return {
      success: false,
      error: "Too many subscription attempts. Please try again later.",
    };
  }

  const validation = newsletterSchema.safeParse({ email });
  if (!validation.success) {
    return { success: false, error: "Please provide a valid email address." };
  }

  if (
    looksLikeBot({
      honeypot: typeof extras.website === "string" ? extras.website : undefined,
      startedAt:
        typeof extras.startedAt === "number" ? extras.startedAt : undefined,
    })
  ) {
    return { success: true };
  }

  const token =
    typeof extras.turnstileToken === "string" ? extras.turnstileToken : undefined;
  if (!(await verifyTurnstile(token, ip))) {
    return {
      success: false,
      error: "Please confirm you're human and try again.",
    };
  }

  try {
    await prisma.subscriber.upsert({
      where: { email: validation.data.email },
      update: { subscribed: true },
      create: { email: validation.data.email, subscribed: true },
    });
    return { success: true };
  } catch (err) {
    console.error("[newsletter] Subscription failed:", err);
    return { success: false, error: "Could not subscribe at this time." };
  }
}
