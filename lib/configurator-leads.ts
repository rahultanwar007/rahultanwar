import { randomUUID } from "node:crypto";
import { getRedisClient } from "@/lib/redis";
import {
  type BusinessTypeId,
  type ColourMoodId,
  CONFIGURATOR_FEATURES,
  type FeatureId,
  getBusinessTypeOption,
  getColourMoodOption,
} from "@/lib/configurator";

const LEADS_KEY = "configurator:leads";
const leadsFallback: ConfiguratorLead[] = [];

export interface ConfiguratorLead {
  id: string;
  businessType: BusinessTypeId;
  businessLabel: string;
  colourMood: ColourMoodId;
  colourLabel: string;
  features: string[];
  businessName: string;
  createdAt: string;
}

export async function recordConfiguratorLead(input: {
  businessType: BusinessTypeId;
  colourMood: ColourMoodId;
  features: FeatureId[];
  businessName?: string;
}): Promise<ConfiguratorLead> {
  const business = getBusinessTypeOption(input.businessType);
  const mood = getColourMoodOption(input.colourMood);
  const featureLabels = CONFIGURATOR_FEATURES.filter((f) =>
    input.features.includes(f.id)
  ).map((f) => f.label);

  const lead: ConfiguratorLead = {
    id: randomUUID().slice(0, 12),
    businessType: input.businessType,
    businessLabel: business.label,
    colourMood: input.colourMood,
    colourLabel: mood.label,
    features: featureLabels,
    businessName: (input.businessName ?? "").trim().slice(0, 60),
    createdAt: new Date().toISOString(),
  };

  const redis = await getRedisClient();
  if (redis) {
    try {
      await redis.lpush(LEADS_KEY, JSON.stringify(lead));
      await redis.ltrim(LEADS_KEY, 0, 199);
      return lead;
    } catch {
      // Fall back to memory
    }
  }

  leadsFallback.unshift(lead);
  if (leadsFallback.length > 200) leadsFallback.length = 200;
  return lead;
}

export async function getRecentConfiguratorLeads(
  limit = 20
): Promise<ConfiguratorLead[]> {
  const redis = await getRedisClient();
  if (redis) {
    try {
      const items = await redis.lrange(LEADS_KEY, 0, Math.max(0, limit - 1));
      return items
        .map((raw) => {
          try {
            return JSON.parse(raw) as ConfiguratorLead;
          } catch {
            return null;
          }
        })
        .filter((x): x is ConfiguratorLead => x !== null);
    } catch {
      // Fall back to memory
    }
  }

  return leadsFallback.slice(0, limit);
}
