"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { checkContactFormRateLimit } from "@/lib/rate-limit";
import { Resend } from "resend";
import { env } from "@/lib/env";

const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
  turnstileToken: z.string().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

async function getClientIp(): Promise<string> {
  try {
    const reqHeaders = await headers();
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    return forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}

export async function submitInquiry(
  data: InquiryInput,
  ipOverride?: string
) {
  const clientIp = ipOverride || (await getClientIp());

  // 1. Rate limiting
  const rateLimit = await checkContactFormRateLimit(clientIp);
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
    return {
      success: false,
      error: firstError,
    };
  }

  const { name, email, projectType, budget, message } = validation.data;

  // 3. Save to database
  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        projectType,
        budget,
        message,
        status: "NEW",
        ipHash: clientIp,
      },
    });

    // 4. Send email notification if Resend API key is available
    if (
      process.env.NODE_ENV !== "test" &&
      (env.RESEND_API_KEY || process.env.RESEND_API_KEY)
    ) {
      try {
        const resend = new Resend(
          env.RESEND_API_KEY || process.env.RESEND_API_KEY
        );
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: env.CONTACT_EMAIL || "tanwar.rahul95@gmail.com",
          replyTo: email,
          subject: `New Inquiry from ${name} (${projectType})`,
          text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\nBudget: ${budget}\n\nMessage:\n${message}`,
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

    return {
      success: true,
      inquiryId: inquiry.id,
    };
  } catch (err) {
    console.error("[inquiry] Failed to save inquiry:", err);
    return {
      success: false,
      error: "Failed to submit your message. Please try again later.",
    };
  }
}
