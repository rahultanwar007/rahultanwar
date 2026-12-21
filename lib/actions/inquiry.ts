"use server";

import { getClientIp } from "@/lib/request-ip";
import {
  processInquiry,
  type InquiryInput,
  type InquiryResult,
} from "@/lib/forms/inquiry";

export type { InquiryInput, InquiryResult };

/**
 * Public Server Action for the contact form.
 * The IP is always resolved on the server; it is never accepted from the client.
 */
export async function submitInquiry(
  data: InquiryInput
): Promise<InquiryResult> {
  return processInquiry(data, await getClientIp());
}
