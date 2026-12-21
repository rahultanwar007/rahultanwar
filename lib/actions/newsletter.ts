"use server";

import { getClientIp } from "@/lib/request-ip";
import {
  processNewsletter,
  type NewsletterExtras,
  type NewsletterResult,
} from "@/lib/forms/newsletter";

/**
 * Public Server Action for newsletter sign-ups.
 * The IP is always resolved on the server; it is never accepted from the client.
 */
export async function subscribeNewsletter(
  email: string,
  extras?: NewsletterExtras
): Promise<NewsletterResult> {
  const safeExtras: NewsletterExtras =
    extras && typeof extras === "object" ? extras : {};
  return processNewsletter(email, await getClientIp(), safeExtras);
}
