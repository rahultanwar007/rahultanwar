"use server";

import { z } from "zod";
import { getClientIp } from "@/lib/request-ip";
import { rateLimit } from "@/lib/rate-limit";
import { recordConfiguratorLead } from "@/lib/configurator-leads";

const configuratorLeadSchema = z.object({
  businessType: z.enum([
    "homestay",
    "cafe",
    "salon",
    "clinic",
    "shop",
    "tours",
    "other",
  ]),
  colourMood: z.enum(["terracotta", "forest", "ocean", "charcoal", "plum"]),
  features: z
    .array(
      z.enum(["booking", "menu", "gallery", "reviews", "assistant", "blog"])
    )
    .max(6),
  businessName: z.string().trim().max(60).optional(),
});

export type ConfiguratorLeadInput = z.infer<typeof configuratorLeadSchema>;

export async function recordConfiguratorLeadAction(
  input: ConfiguratorLeadInput
): Promise<{ success: boolean }> {
  const ip = await getClientIp();
  const limit = await rateLimit({
    key: `configurator:${ip}`,
    limit: 10,
    windowInSeconds: 3600,
  });

  if (!limit.success) {
    return { success: false };
  }

  const parsed = configuratorLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false };
  }

  await recordConfiguratorLead(parsed.data);
  return { success: true };
}
