import { optimizeScreenshotUrl } from "@/lib/screenshot";

export type PublicProjectFilterKey =
  | "websites"
  | "orders"
  | "assistants"
  | "systems";

export const PUBLIC_PROJECT_FILTER_LABELS: Record<
  PublicProjectFilterKey,
  string
> = {
  websites: "Business Websites",
  orders: "Online Stores & Orders",
  assistants: "Smart Assistants",
  systems: "Booking & Customer Systems",
};

export interface PublicProjectStorySection {
  step: string;
  heading: string;
  body: string;
  bullets: readonly string[];
  illustration: string;
  illustrationAlt: string;
}

export interface PublicProjectInput {
  slug: string;
  title: string;
  summary: string;
  category: string;
  content?: string | null;
  metrics?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface PublicProjectPresentation {
  title: string;
  categoryLabel: string;
  filterKey: PublicProjectFilterKey;
  filterLabel: string;
  highlightBadge: string;
  highlights: readonly string[];
  cardDescription: string;
  heroSummary: string;
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
  storySections: readonly PublicProjectStorySection[];
}

const FALLBACK_ILLUSTRATIONS: readonly { src: string; alt: string }[] = [
  {
    src: "/images/service-booking-orders.svg",
    alt: "Organised online order and customer enquiry illustration",
  },
  {
    src: "/images/service-business-websites.svg",
    alt: "Fast business website mockup on desktop and phone",
  },
  {
    src: "/images/service-easy-edit-admin.svg",
    alt: "Simple editing panel for updating photos and pages",
  },
];

// TODO(owner): Add verified client outcome metric or client quote for The Vow Atelier once shared and approved by the client.
const CURATED_PROJECTS: Record<string, PublicProjectPresentation> = {
  "the-vow-atelier-ecommerce-cms": {
    title: "The Vow Atelier",
    categoryLabel: "Online Store & Custom Orders",
    filterKey: "orders",
    filterLabel: PUBLIC_PROJECT_FILTER_LABELS.orders,
    highlightBadge: "4-Step Bouquet Builder",
    highlights: [
      "Guided 4-step bouquet picker with live preview",
      "Pre-filled WhatsApp orders sent straight to the studio",
      "Every customer enquiry organised in one place",
    ],
    cardDescription:
      "Custom bouquet builder that sends ready-to-confirm orders straight to WhatsApp.",
    heroSummary:
      "A fast bouquet shop where shoppers customize orders in four steps and send them straight to WhatsApp.",
    whatsappMessage: "Hi, I'd like a website similar to The Vow Atelier.",
    seoTitle: "The Vow Atelier — Client Case Study",
    seoDescription:
      "How a guided 4-step bouquet builder and instant WhatsApp orders helped The Vow Atelier organize custom customer enquiries.",
    storySections: [
      {
        step: "01 · The Challenge",
        heading: "Custom orders were getting lost in scattered chats",
        body: "Shoppers had to ask about bouquet sizes, ribbon colours, and delivery dates over back-and-forth messages. Busy days meant slow replies and missed customer enquiries.",
        bullets: [
          "No clear way to preview colour palettes and bouquet sizes",
          "Order details arrived in long, unstructured chat threads",
        ],
        illustration: "/images/service-booking-orders.svg",
        illustrationAlt:
          "Organised online order and customer enquiry illustration",
      },
      {
        step: "02 · What We Built",
        heading: "Four simple steps from browsing to WhatsApp order",
        body: "Visitors pick an occasion, choose colours and bouquet size, and add a personal card note. Every order saves automatically and opens a ready-to-send WhatsApp message.",
        bullets: [
          "Pages open instantly and look great on any screen",
          "Sell online and receive orders without complicated checkout steps",
          "Every customer enquiry organised in one place",
        ],
        illustration: "/images/service-business-websites.svg",
        illustrationAlt: "Fast business website mockup on desktop and phone",
      },
      {
        step: "03 · Day-to-Day Result",
        heading: "Easy updates and organized orders without a developer",
        body: "The studio updates bouquet photos and categories in minutes from one simple place. Every order moves clearly from first enquiry to doorstep delivery.",
        bullets: [
          "One simple place to manage everything",
          "Protected from spam and hackers",
          "Upload new bouquet photos from phone or laptop",
        ],
        illustration: "/images/service-easy-edit-admin.svg",
        illustrationAlt: "Simple editing panel for updating photos and pages",
      },
    ],
  },
};

export function cleanProjectDomain(url?: string | null): string {
  if (!url) return "live-preview";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

export function resolveProjectImageSrc({
  coverUrl,
  mobileCoverUrl,
  liveUrl,
  viewport,
  cacheVersion,
}: {
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  liveUrl?: string | null;
  viewport: "desktop" | "mobile";
  cacheVersion?: string | number | null;
}): string | null {
  const versionParam = cacheVersion ? `&v=${cacheVersion}` : "";

  if (viewport === "desktop") {
    if (coverUrl) return optimizeScreenshotUrl(coverUrl, "desktop");
    if (liveUrl) {
      return `/api/screenshot?url=${encodeURIComponent(
        liveUrl
      )}&viewport=desktop${versionParam}`;
    }
    if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "desktop");
    return null;
  }

  if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "mobile");
  if (!coverUrl && liveUrl) {
    return `/api/screenshot?url=${encodeURIComponent(
      liveUrl
    )}&viewport=mobile${versionParam}`;
  }
  if (coverUrl) return optimizeScreenshotUrl(coverUrl, "mobile");
  return null;
}

function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words.slice(0, maxWords).join(" ").replace(/[.,;:!?-]+$/, "")}...`;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizePlainLanguage(text: string): string {
  return text
    .replace(/\bpricing preferences\b/gi, "size and style choices")
    .replace(/\be-?commerce\b/gi, "online store")
    .replace(/\bfull[- ]?stack\b/gi, "custom")
    .replace(/\badmin\s*cms\/crm\b/gi, "simple editing and order tools")
    .replace(/\bcms\/crm\b/gi, "simple editing and order tools")
    .replace(/\badmin\s*cms\b/gi, "easy editing controls")
    .replace(/\bcms\b/gi, "easy editing controls")
    .replace(/\bcrm\b/gi, "order tracking")
    .replace(/\bapi\b/gi, "connected tools")
    .replace(/\s+/g, " ")
    .trim();
}

function mapCategory(category: string): {
  categoryLabel: string;
  filterKey: PublicProjectFilterKey;
  filterLabel: string;
} {
  const key = category.toLowerCase();
  if (
    key.includes("order") ||
    key.includes("store") ||
    key.includes("shop") ||
    key.includes("comm")
  ) {
    return {
      categoryLabel: "Online Store & Custom Orders",
      filterKey: "orders",
      filterLabel: PUBLIC_PROJECT_FILTER_LABELS.orders,
    };
  }
  if (key.includes("ai") || key.includes("ml") || key.includes("assistant")) {
    return {
      categoryLabel: "Smart Assistant",
      filterKey: "assistants",
      filterLabel: PUBLIC_PROJECT_FILTER_LABELS.assistants,
    };
  }
  if (
    key.includes("back") ||
    key.includes("api") ||
    key.includes("book") ||
    key.includes("system") ||
    key.includes("crm")
  ) {
    return {
      categoryLabel: "Booking & Customer System",
      filterKey: "systems",
      filterLabel: PUBLIC_PROJECT_FILTER_LABELS.systems,
    };
  }
  return {
    categoryLabel: "Business Website",
    filterKey: "websites",
    filterLabel: PUBLIC_PROJECT_FILTER_LABELS.websites,
  };
}

function parseFallbackStorySections(
  content: string | null | undefined,
  fallbackSummary: string
): PublicProjectStorySection[] {
  if (!content) {
    return [
      {
        step: "01 · Overview",
        heading: "Built for speed and clear customer enquiries",
        body: fallbackSummary,
        bullets: [
          "Pages open instantly on desktop and mobile",
          "Looks great on any screen with clear WhatsApp actions",
        ],
        illustration: FALLBACK_ILLUSTRATIONS[1].src,
        illustrationAlt: FALLBACK_ILLUSTRATIONS[1].alt,
      },
    ];
  }

  const sections: PublicProjectStorySection[] = [];
  const regex = /<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2[^>]*>|$)/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(content)) !== null) {
    const rawHeading = stripHtml(match[1]).replace(/^\d+\s*\/\/\s*/, "");
    const rawBody = match[2];

    const paragraphMatches = [...rawBody.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
    const bodyText = paragraphMatches
      .map((m) => sanitizePlainLanguage(stripHtml(m[1])))
      .filter(Boolean)
      .join(" ");

    const bulletMatches = [...rawBody.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
    const bullets = bulletMatches
      .map((m) => truncateWords(sanitizePlainLanguage(stripHtml(m[1])), 16))
      .filter(Boolean)
      .slice(0, 3);

    const heading = sanitizePlainLanguage(rawHeading);
    const body = truncateWords(
      bodyText || sanitizePlainLanguage(stripHtml(rawBody)),
      34
    );

    if (heading && body) {
      const idx = sections.length;
      const visual =
        FALLBACK_ILLUSTRATIONS[idx % FALLBACK_ILLUSTRATIONS.length];
      sections.push({
        step: `0${idx + 1} · Highlight`,
        heading,
        body,
        bullets,
        illustration: visual.src,
        illustrationAlt: visual.alt,
      });
    }
  }

  if (sections.length > 0) {
    return sections.slice(0, 3);
  }

  return [
    {
      step: "01 · Overview",
      heading: "Built for speed and clear customer enquiries",
      body: truncateWords(sanitizePlainLanguage(stripHtml(content)), 34),
      bullets: [
        "Pages open instantly on desktop and mobile",
        "Looks great on any screen with clear WhatsApp actions",
      ],
      illustration: FALLBACK_ILLUSTRATIONS[1].src,
      illustrationAlt: FALLBACK_ILLUSTRATIONS[1].alt,
    },
  ];
}

export function formatPublicProject(
  project: PublicProjectInput
): PublicProjectPresentation {
  const curated = CURATED_PROJECTS[project.slug];
  if (curated) {
    return curated;
  }

  const parts = project.title.split(" — ");
  const cleanTitle = truncateWords(
    sanitizePlainLanguage(parts[0] || project.title),
    8
  );
  const { categoryLabel, filterKey, filterLabel } = mapCategory(
    project.category
  );
  const cleanSummary = sanitizePlainLanguage(project.summary);
  const cardDescription = truncateWords(cleanSummary, 14);
  const heroSummary = truncateWords(cleanSummary, 19);

  const rawMetric = project.metrics
    ? sanitizePlainLanguage(project.metrics.split("·")[0].trim())
    : "";
  const highlightBadge = rawMetric || "Live Client Site";

  return {
    title: cleanTitle,
    categoryLabel,
    filterKey,
    filterLabel,
    highlightBadge,
    highlights: [
      "Pages open instantly on every customer phone",
      "Looks great on any screen from mobile to desktop",
      "Clear WhatsApp buttons turn visitors into enquiries",
    ],
    cardDescription,
    heroSummary,
    whatsappMessage: `Hi, I'd like a website similar to ${cleanTitle}.`,
    seoTitle: project.seoTitle
      ? sanitizePlainLanguage(project.seoTitle)
      : `${cleanTitle} — Client Case Study`,
    seoDescription: project.seoDescription
      ? truncateWords(sanitizePlainLanguage(project.seoDescription), 24)
      : heroSummary,
    storySections: parseFallbackStorySections(project.content, heroSummary),
  };
}

export function getProjectTransitionName(
  slug: string,
  part: "preview" | "title"
): string {
  const safeSlug = slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `project-${part}-${safeSlug || "item"}`;
}
