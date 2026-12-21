export type BusinessTypeId =
  | "homestay"
  | "cafe"
  | "salon"
  | "clinic"
  | "shop"
  | "tours"
  | "other";

export type ColourMoodId =
  | "terracotta"
  | "forest"
  | "ocean"
  | "charcoal"
  | "plum";

export type FeatureId =
  | "booking"
  | "menu"
  | "gallery"
  | "reviews"
  | "assistant"
  | "blog";

export type ConfiguratorStep = 1 | 2 | 3 | 4;

export interface BusinessTypeOption {
  id: BusinessTypeId;
  label: string;
  description: string;
  sampleName: string;
  tagline: string;
  primaryCta: string;
  menuItems: readonly string[];
}

export interface ColourMoodOption {
  id: ColourMoodId;
  label: string;
  description: string;
  canvas: string;
  surface: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  swatch: readonly [string, string, string];
}

export interface FeatureOption {
  id: FeatureId;
  label: string;
  description: string;
}

export interface ConfiguratorState {
  businessType: BusinessTypeId;
  colourMood: ColourMoodId;
  features: FeatureId[];
  businessName: string;
  step: ConfiguratorStep;
}

export const BUSINESS_TYPES: readonly BusinessTypeOption[] = [
  {
    id: "homestay",
    label: "Homestay",
    description: "Showcase rooms and take direct guest enquiries.",
    sampleName: "Cedar Ridge Homestay",
    tagline: "Peaceful mountain stays with direct booking",
    primaryCta: "Book a room",
    menuItems: ["Valley View Cottage", "Pine Attic Suite"],
  },
  {
    id: "cafe",
    label: "Café / Restaurant",
    description: "Share your menu and reserve tables on WhatsApp.",
    sampleName: "Pine & Ember Café",
    tagline: "Fresh local food and warm coffee all day",
    primaryCta: "View menu & reserve",
    menuItems: ["Wood-Fired Sourdough", "Himalayan Filter Roast"],
  },
  {
    id: "salon",
    label: "Salon / Spa",
    description: "Let guests pick treatments and request slots.",
    sampleName: "Aura Wellness Studio",
    tagline: "Relaxing hair, skin and spa appointments",
    primaryCta: "Book an appointment",
    menuItems: ["Botanical Hair Spa", "Calm Glow Facial"],
  },
  {
    id: "clinic",
    label: "Clinic",
    description: "Help patients find hours and book visits easily.",
    sampleName: "CareFirst Family Clinic",
    tagline: "Trusted care with easy appointment slots",
    primaryCta: "Book a visit",
    menuItems: ["General Consultation", "Family Health Check"],
  },
  {
    id: "shop",
    label: "Shop / Boutique",
    description: "Display collections with one-tap WhatsApp orders.",
    sampleName: "CraftHouse Boutique",
    tagline: "Handpicked collections ready for WhatsApp orders",
    primaryCta: "Browse catalogue",
    menuItems: ["Handwoven Wool Shawl", "Stoneware Tea Set"],
  },
  {
    id: "tours",
    label: "Tour operator",
    description: "Present local trips and capture travel enquiries.",
    sampleName: "Summit Trail Tours",
    tagline: "Guided local trips with instant WhatsApp enquiry",
    primaryCta: "Plan a trip",
    menuItems: ["Sunrise Ridge Walk", "Weekend Valley Trail"],
  },
  {
    id: "other",
    label: "Other",
    description: "A clear website tailored to your local service.",
    sampleName: "Your Business Name",
    tagline: "A fast website that brings you local enquiries",
    primaryCta: "Chat on WhatsApp",
    menuItems: ["Featured Service", "Popular Package"],
  },
] as const;

export const COLOUR_MOODS: readonly ColourMoodOption[] = [
  {
    id: "terracotta",
    label: "Warm Terracotta",
    description: "Earthy warmth with cream surfaces",
    canvas: "#FDF9F3",
    surface: "#F5ECE0",
    border: "#E6D5C3",
    text: "#2A1F1A",
    muted: "#6B574C",
    accent: "#C85A32",
    accentText: "#FFFFFF",
    swatch: ["#FDF9F3", "#C85A32", "#2A1F1A"],
  },
  {
    id: "forest",
    label: "Pine & Sage",
    description: "Calm mountain greens on soft stone",
    canvas: "#F6FAF7",
    surface: "#E7F0EA",
    border: "#C9DDD0",
    text: "#182920",
    muted: "#4C6657",
    accent: "#236B48",
    accentText: "#FFFFFF",
    swatch: ["#F6FAF7", "#236B48", "#182920"],
  },
  {
    id: "ocean",
    label: "Coastal Blue",
    description: "Crisp sky surfaces with deep navy",
    canvas: "#F5F9FC",
    surface: "#E6F0F8",
    border: "#C8DCEB",
    text: "#13263A",
    muted: "#4B647D",
    accent: "#1B64A6",
    accentText: "#FFFFFF",
    swatch: ["#F5F9FC", "#1B64A6", "#13263A"],
  },
  {
    id: "charcoal",
    label: "Modern Ink",
    description: "Rich dark canvas with warm amber",
    canvas: "#17181C",
    surface: "#23252C",
    border: "#343741",
    text: "#F5F4F0",
    muted: "#B4B6C2",
    accent: "#E39B3B",
    accentText: "#17181C",
    swatch: ["#17181C", "#E39B3B", "#F5F4F0"],
  },
  {
    id: "plum",
    label: "Botanical Plum",
    description: "Soft blush surfaces with rich plum",
    canvas: "#FCF7F9",
    surface: "#F3E7ED",
    border: "#E2C8D5",
    text: "#2D1824",
    muted: "#6B4C5D",
    accent: "#8A3462",
    accentText: "#FFFFFF",
    swatch: ["#FCF7F9", "#8A3462", "#2D1824"],
  },
] as const;

export const CONFIGURATOR_FEATURES: readonly FeatureOption[] = [
  {
    id: "booking",
    label: "Booking",
    description: "Let customers request a slot or table",
  },
  {
    id: "menu",
    label: "Menu / Catalogue",
    description: "Showcase your items, rooms, or services",
  },
  {
    id: "gallery",
    label: "Gallery",
    description: "Display crisp photos of your work or space",
  },
  {
    id: "reviews",
    label: "Reviews",
    description: "Build trust with real customer feedback",
  },
  {
    id: "assistant",
    label: "Smart assistant",
    description: "Answer common questions day and night",
  },
  {
    id: "blog",
    label: "Blog",
    description: "Share helpful tips so Google finds you",
  },
] as const;

// TODO(owner): confirm typical launch timeline ("2–3 weeks")
export const TYPICAL_LAUNCH_TIMELINE = "Typical launch: 2–3 weeks";

export const DEFAULT_CONFIGURATOR_STATE: ConfiguratorState = {
  businessType: "homestay",
  colourMood: "terracotta",
  features: ["booking", "gallery", "reviews"],
  businessName: "",
  step: 1,
};

const BUSINESS_TYPE_MAP = new Map<BusinessTypeId, BusinessTypeOption>(
  BUSINESS_TYPES.map((item) => [item.id, item])
);
const COLOUR_MOOD_MAP = new Map<ColourMoodId, ColourMoodOption>(
  COLOUR_MOODS.map((item) => [item.id, item])
);
const FEATURE_MAP = new Map<FeatureId, FeatureOption>(
  CONFIGURATOR_FEATURES.map((item) => [item.id, item])
);

export function getBusinessTypeOption(id: BusinessTypeId): BusinessTypeOption {
  return BUSINESS_TYPE_MAP.get(id) ?? BUSINESS_TYPES[0];
}

export function getColourMoodOption(id: ColourMoodId): ColourMoodOption {
  return COLOUR_MOOD_MAP.get(id) ?? COLOUR_MOODS[0];
}

export function getFeatureOption(id: FeatureId): FeatureOption | undefined {
  return FEATURE_MAP.get(id);
}

function readParamValue(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  key: string
): string | null {
  if (params instanceof URLSearchParams) {
    return params.get(key);
  }
  const value = params[key];
  if (Array.isArray(value)) return value[0] ?? null;
  return typeof value === "string" ? value : null;
}

function hasParamKey(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  key: string
): boolean {
  if (params instanceof URLSearchParams) {
    return params.has(key);
  }
  return params[key] !== undefined;
}

export function sanitizeBusinessName(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, 60);
}

export function parseConfiguratorParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>
): ConfiguratorState {
  const rawType = readParamValue(params, "type");
  const businessType: BusinessTypeId =
    rawType && BUSINESS_TYPE_MAP.has(rawType as BusinessTypeId)
      ? (rawType as BusinessTypeId)
      : DEFAULT_CONFIGURATOR_STATE.businessType;

  const rawMood = readParamValue(params, "mood");
  const colourMood: ColourMoodId =
    rawMood && COLOUR_MOOD_MAP.has(rawMood as ColourMoodId)
      ? (rawMood as ColourMoodId)
      : DEFAULT_CONFIGURATOR_STATE.colourMood;

  let features: FeatureId[];
  if (!hasParamKey(params, "features")) {
    features = [...DEFAULT_CONFIGURATOR_STATE.features];
  } else {
    const rawFeatures = (readParamValue(params, "features") ?? "").trim();
    if (rawFeatures === "" || rawFeatures === "none") {
      features = [];
    } else {
      const seen = new Set<FeatureId>();
      for (const token of rawFeatures.split(",")) {
        const cleaned = token.trim() as FeatureId;
        if (FEATURE_MAP.has(cleaned) && !seen.has(cleaned)) {
          seen.add(cleaned);
        }
      }
      features = Array.from(seen);
    }
  }

  const rawName = readParamValue(params, "name");
  const businessName = rawName ? sanitizeBusinessName(rawName) : "";

  const rawStep = Number(readParamValue(params, "step"));
  const clampedStep =
    Number.isFinite(rawStep) && rawStep >= 1 && rawStep <= 4
      ? (Math.trunc(rawStep) as ConfiguratorStep)
      : DEFAULT_CONFIGURATOR_STATE.step;

  return {
    businessType,
    colourMood,
    features,
    businessName,
    step: clampedStep,
  };
}

export function serializeConfiguratorParams(state: ConfiguratorState): string {
  const params = new URLSearchParams();
  params.set("type", state.businessType);
  params.set("mood", state.colourMood);
  params.set(
    "features",
    state.features.length > 0 ? state.features.join(",") : "none"
  );
  const cleanedName = sanitizeBusinessName(state.businessName);
  if (cleanedName) {
    params.set("name", cleanedName);
  }
  params.set("step", String(state.step));
  return params.toString();
}

export function buildConfiguratorWhatsAppMessage(
  state: ConfiguratorState
): string {
  const business = getBusinessTypeOption(state.businessType);
  const mood = getColourMoodOption(state.colourMood);
  const cleanedName = sanitizeBusinessName(state.businessName);
  const featureLabels = state.features
    .map((id) => FEATURE_MAP.get(id)?.label)
    .filter((label): label is string => Boolean(label));

  const lines = [
    "Hi, I planned a website using your configurator:",
    `- Business type: ${business.label}`,
  ];

  if (cleanedName) {
    lines.push(`- Business name: ${cleanedName}`);
  }

  lines.push(`- Colour mood: ${mood.label}`);
  lines.push(
    `- Features: ${
      featureLabels.length > 0 ? featureLabels.join(", ") : "Core website only"
    }`
  );
  lines.push("I'd love to discuss getting started.");

  return lines.join("\n");
}
