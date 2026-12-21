import { z } from "zod";
import { revalidateTag } from "next/cache";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { checkContactFormRateLimit } from "@/lib/rate-limit";
import { env, SITE_EMAIL } from "@/lib/env";
import { BRAND_NAME } from "@/lib/brand";
import { hashIp } from "@/lib/request-ip";
import { looksLikeBot, verifyTurnstile } from "@/lib/turnstile";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .max(40, "Phone or WhatsApp number must be 40 characters or fewer")
    .optional(),
  projectType: z.string().trim().min(1, "Please select a service").max(120),
  budget: z.string().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
  turnstileToken: z.string().max(4096).optional(),
  /** Honeypot: must stay empty (hidden from humans). */
  website: z.string().max(200).optional(),
  /** Epoch ms when the form was first rendered. */
  startedAt: z.number().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export interface InquiryResult {
  success: boolean;
  inquiryId?: string;
  error?: string;
}

/**
 * Core inquiry pipeline. NOT a Server Action: the client can never choose `ip`.
 * Called by `submitInquiry` (Server Action) and by unit tests.
 */
export async function processInquiry(
  data: InquiryInput,
  ip: string
): Promise<InquiryResult> {
  // 1. Rate limiting
  const rateLimit = await checkContactFormRateLimit(ip);
  if (!rateLimit.success) {
    return {
      success: false,
      error: "Too many messages sent. Please try again in an hour.",
    };
  }

  // 2. Input validation
  const validation = inquirySchema.safeParse(data);
  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message || "Invalid input";
    return { success: false, error: firstError };
  }

  const {
    name,
    email,
    phone,
    projectType,
    budget,
    message,
    turnstileToken,
    website,
    startedAt,
  } = validation.data;

  // 3. Bot checks: honeypot/timing silently "succeed" so bots learn nothing.
  if (looksLikeBot({ honeypot: website, startedAt })) {
    return { success: true };
  }
  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return {
      success: false,
      error: "Please confirm you're human and try again.",
    };
  }

  const normalizedBudget = budget?.trim() || null;
  const normalizedPhone = phone
    ? phone.replace(/[\r\n]+/g, " ").trim() || null
    : null;
  const storedMessage =
    normalizedPhone && !message.startsWith("Phone/WhatsApp:")
      ? `Phone/WhatsApp: ${normalizedPhone}\n\n${message}`
      : message;

  // 4. Save to database (only a one-way IP hash is stored)
  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        projectType,
        budget: normalizedBudget,
        message: storedMessage,
        status: "NEW",
        ipHash: hashIp(ip),
      },
    });

    // 5. Email notification if Resend is configured
    const resendKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
    if (process.env.NODE_ENV !== "test" && resendKey) {
      try {
        const resend = new Resend(resendKey);
        const emailLines = [
          `Name: ${name}`,
          `Email: ${email}`,
          ...(normalizedPhone ? [`Phone/WhatsApp: ${normalizedPhone}`] : []),
          `Service: ${projectType}`,
          ...(normalizedBudget ? [`Budget: ${normalizedBudget}`] : []),
          "",
          "Message:",
          storedMessage,
        ];
        await resend.emails.send({
          from: `${BRAND_NAME} Contact <onboarding@resend.dev>`,
          to: SITE_EMAIL,
          replyTo: email,
          subject: `New Inquiry from ${name.replace(/[\r\n]+/g, " ")} (${projectType.replace(/[\r\n]+/g, " ")})`,
          text: emailLines.join("\n"),
        });
      } catch (emailErr) {
        console.warn("[inquiry] Resend email failed:", emailErr);
      }
    }

    try {
      (revalidateTag as (tag: string, profile?: string) => void)(
        "inquiries",
        "max"
      );
    } catch {
      // No-op outside Next.js request context (e.g. Vitest)
    }

    return { success: true, inquiryId: inquiry.id };
  } catch (err) {
    console.error("[inquiry] Failed to save inquiry:", err);
    return {
      success: false,
      error: "Failed to submit your message. Please try again later.",
    };
  }
}
