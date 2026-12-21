import { Resend } from "resend";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import { SITE_EMAIL } from "@/lib/env";
import { createUnsubscribeToken } from "@/lib/signed-tokens";
import { NewsletterEmail } from "@/emails/newsletter-email";

export const NEWSLETTER_BATCH_SIZE = 100;

export function chunkArray<T>(items: T[], size: number): T[][] {
  if (size <= 0) return [items];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function buildUnsubscribeUrl(
  email: string,
  siteUrl: string = SITE_URL
): string {
  const token = createUnsubscribeToken(email);
  return `${siteUrl.replace(/\/$/, "")}/unsubscribe?token=${encodeURIComponent(token)}`;
}

export function buildOneClickUnsubscribeApiUrl(
  email: string,
  siteUrl: string = SITE_URL
): string {
  const token = createUnsubscribeToken(email);
  return `${siteUrl.replace(/\/$/, "")}/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
}

export function splitBodyParagraphs(body: string): string[] {
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

export function buildNewsletterPayloadForPost(
  post: { title: string; slug: string; excerpt: string },
  siteUrl: string = SITE_URL
) {
  return {
    subject: post.title,
    headline: post.title,
    body: post.excerpt,
    ctaLabel: "Read the full guide",
    ctaUrl: `${siteUrl.replace(/\/$/, "")}/blog/${post.slug}`,
  };
}

export interface SendNewsletterCampaignParams {
  resendApiKey?: string;
  fromEmail?: string;
  replyTo?: string;
  subject: string;
  headline: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  recipients: { email: string }[];
  siteUrl?: string;
  brandName?: string;
}

export type SendNewsletterResult =
  | { ok: true; sentCount: number; batchCount: number }
  | { ok: false; error: string };

export async function sendNewsletterCampaign({
  resendApiKey,
  fromEmail,
  replyTo = SITE_EMAIL,
  subject,
  headline,
  body,
  ctaLabel,
  ctaUrl,
  recipients,
  siteUrl = SITE_URL,
  brandName = BRAND_NAME,
}: SendNewsletterCampaignParams): Promise<SendNewsletterResult> {
  if (!resendApiKey || resendApiKey.trim().length === 0) {
    return {
      ok: false,
      error: "Newsletter sending is not configured (RESEND_API_KEY is missing).",
    };
  }

  if (recipients.length === 0) {
    return {
      ok: false,
      error: "There are no active subscribers to send to.",
    };
  }

  const paragraphs = splitBodyParagraphs(body);
  const bodyParagraphs = paragraphs.length > 0 ? paragraphs : [body.trim()];
  const resend = new Resend(resendApiKey);
  const sender = fromEmail || `${brandName} <onboarding@resend.dev>`;
  const batches = chunkArray(recipients, NEWSLETTER_BATCH_SIZE);

  let sentCount = 0;

  for (const batch of batches) {
    const payload = batch.map((recipient) => {
      const unsubscribeUrl = buildUnsubscribeUrl(recipient.email, siteUrl);
      const oneClickUrl = buildOneClickUnsubscribeApiUrl(
        recipient.email,
        siteUrl
      );
      return {
        from: sender,
        to: recipient.email,
        replyTo,
        subject,
        react: NewsletterEmail({
          subject,
          previewText: bodyParagraphs[0],
          headline,
          bodyParagraphs,
          ctaLabel,
          ctaUrl,
          unsubscribeUrl,
          brandName,
          siteUrl,
        }),
        headers: {
          "List-Unsubscribe": `<${oneClickUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      };
    });

    const response = await resend.batch.send(payload);
    if (response.error) {
      return {
        ok: false,
        error: response.error.message || "Failed to send newsletter batch.",
      };
    }
    sentCount += batch.length;
  }

  return {
    ok: true,
    sentCount,
    batchCount: batches.length,
  };
}
