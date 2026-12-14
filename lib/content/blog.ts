export interface PublicBlogTag {
  slug: string;
  label: string;
  rawSlugs: readonly string[];
}

export interface PublicPostInput {
  slug: string;
  title: string;
  excerpt: string;
  contentHtml?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  coverMedia?: { url: string; alt?: string | null } | null;
  tags?: { tag: { id?: string; slug: string; name: string } }[];
}

export interface PublicPostPresentation {
  title: string;
  cardExcerpt: string;
  leadExcerpt: string;
  contentHtml: string;
  imageSrc: string;
  imageAlt: string;
  hasCoverPhoto: boolean;
  tags: readonly PublicBlogTag[];
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
}

interface CuratedPostEntry {
  title: string;
  cardExcerpt: string;
  leadExcerpt: string;
  contentHtml: string;
  fallbackImage: string;
  fallbackAlt: string;
  tags: readonly PublicBlogTag[];
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
}

const ALLOWED_IMAGE_HOSTS = new Set([
  "res.cloudinary.com",
  "api.microlink.io",
  "s0.wp.com",
]);

export function isUnoptimizedBlogImageSrc(src: string): boolean {
  if (!src) return true;
  if (
    src.startsWith("/api/") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return true;
  }
  if (src.split("?", 1)[0].toLowerCase().endsWith(".svg")) return true;
  if (src.startsWith("/")) return false;

  try {
    const parsed = new URL(src);
    if (parsed.protocol !== "https:") return true;
    const host = parsed.hostname.toLowerCase();
    return !(ALLOWED_IMAGE_HOSTS.has(host) || host.endsWith(".amazonaws.com"));
  } catch {
    return true;
  }
}

const LEGACY_TAG_MAP: Record<string, { slug: string; label: string }> = {
  nextjs: { slug: "fast-websites", label: "Fast Websites" },
  "next.js": { slug: "fast-websites", label: "Fast Websites" },
  architecture: { slug: "website-guides", label: "Website Guides" },
  "distributed-systems": {
    slug: "reliable-systems",
    label: "Reliable Systems",
  },
  performance: { slug: "fast-loading", label: "Fast Loading" },
  "web-development": { slug: "business-websites", label: "Business Websites" },
};

// TODO(owner): Upload 1200x630 WebP cover images for each post in Admin -> Posts to replace the SVG illustrations below.
const CURATED_POSTS: Record<string, CuratedPostEntry> = {
  "fault-tolerant-hybrid-commerce-nextjs-drizzle-whatsapp": {
    title: "How WhatsApp order handoff prevents lost customer leads",
    cardExcerpt:
      "Save every custom order enquiry and hand shoppers straight to your WhatsApp.",
    leadExcerpt:
      "Save every custom order enquiry automatically and hand shoppers straight to your WhatsApp with their choices filled in.",
    fallbackImage: "/images/service-booking-orders.svg",
    fallbackAlt: "Online order and WhatsApp enquiry illustration",
    tags: [
      {
        slug: "orders-enquiries",
        label: "Orders & Enquiries",
        rawSlugs: ["orders-enquiries", "architecture"],
      },
      {
        slug: "whatsapp-leads",
        label: "WhatsApp Leads",
        rawSlugs: ["whatsapp-leads", "nextjs"],
      },
    ],
    whatsappMessage:
      "Hi, I read your guide on WhatsApp order handoff and want something similar for my business.",
    seoTitle: "How WhatsApp Order Handoff Prevents Lost Customer Leads",
    seoDescription:
      "Save every custom order enquiry automatically and hand shoppers straight to your WhatsApp with their choices filled in.",
    contentHtml: `
      <h2>Why shoppers drop off before messaging you</h2>
      <p>When customers have to type out sizes, colours, and delivery dates from scratch, many close the tab and leave. A guided order picker lets them tap their choices in seconds on any phone.</p>
      <h2>Save the enquiry and open WhatsApp together</h2>
      <p>The best order flow records every customer request in one simple place first, then opens WhatsApp with a pre-filled message. Even on a slow mobile connection, you never lose a lead.</p>
      <ul>
        <li>Customers see a clear summary of what they picked before sending</li>
        <li>Every customer enquiry stays organised in one place for your team</li>
        <li>You reply faster on WhatsApp because all the details are already there</li>
      </ul>
      <h2>Make ordering effortless on every phone</h2>
      <p>Most local shoppers tap your link from Instagram or Google on their phones. Pages that open instantly and hand straight over to WhatsApp turn casual visitors into real orders.</p>
    `,
  },
  "nextjs-edge-compatible-auth-pluggable-cloud-storage": {
    title: "Keep your website fast, safe, and updated",
    cardExcerpt:
      "Protect your editing panel from spam and keep product photos loading fast.",
    leadExcerpt:
      "Keep your editing area protected from spam and hackers while photos load fast on every customer phone.",
    fallbackImage: "/images/service-easy-edit-admin.svg",
    fallbackAlt: "Simple and safe website editing panel illustration",
    tags: [
      {
        slug: "easy-updates",
        label: "Easy Updates",
        rawSlugs: ["easy-updates", "web-development"],
      },
      {
        slug: "safety-care",
        label: "Safety & Care",
        rawSlugs: ["safety-care", "architecture"],
      },
    ],
    whatsappMessage:
      "Hi, I'd like a fast website that is safe and easy to update myself.",
    seoTitle: "Keep Your Website Fast, Safe, and Easy to Update",
    seoDescription:
      "Keep your editing area protected from spam and hackers while photos load fast on every customer phone.",
    contentHtml: `
      <h2>Update text and photos without waiting on a developer</h2>
      <p>Your business changes every week with new work, seasonal offers, and fresh photos. You should be able to publish posts and update pages yourself in minutes from one simple place.</p>
      <h2>Fast photos on every customer screen</h2>
      <p>Large phone photos can slow a website down when uploaded raw. Automatic image resizing keeps your gallery crisp while every page loads fast on every phone.</p>
      <ul>
        <li>One simple place to manage everything from laptop or phone</li>
        <li>Protected from spam and hackers around the clock</li>
        <li>We keep it updated, backed up, and online so nothing breaks</li>
      </ul>
      <h2>Peace of mind while you run your business</h2>
      <p>When your login is locked down and backups run automatically, you can post updates with confidence and stay focused on serving customers.</p>
    `,
  },
  "building-production-ready-web-applications-with-nextjs": {
    title: "What makes a modern business website open instantly",
    cardExcerpt:
      "Simple habits that help your pages load fast on every customer phone.",
    leadExcerpt:
      "Simple habits that make your business pages open instantly, look great on any screen, and earn customer trust.",
    fallbackImage: "/images/service-business-websites.svg",
    fallbackAlt: "Fast modern business website illustration",
    tags: [
      {
        slug: "fast-websites",
        label: "Fast Websites",
        rawSlugs: ["fast-websites", "nextjs"],
      },
      {
        slug: "google-visibility",
        label: "Google Visibility",
        rawSlugs: ["google-visibility", "web-development"],
      },
    ],
    whatsappMessage:
      "Hi, I'd like a fast business website that brings in customers.",
    seoTitle: "What Makes a Modern Business Website Open Instantly",
    seoDescription:
      "Simple habits that make your business pages open instantly, look great on any screen, and earn customer trust.",
    contentHtml: `
      <h2>First impressions happen in the first two seconds</h2>
      <p>Visitors tapping your link from Google or WhatsApp decide right away whether to stay. When pages open instantly and look great on any screen, people trust your business immediately.</p>
      <h2>Clear structure helps customers find you on Google</h2>
      <p>Search engines reward websites that load fast on every phone and answer customer questions clearly. Clean headings and helpful service pages bring steady local enquiries month after month.</p>
      <ul>
        <li>Pages open instantly even on everyday mobile networks</li>
        <li>Looks great on any screen with clear WhatsApp buttons</li>
        <li>Customers find you on Google when searching for what you offer</li>
      </ul>
      <h2>Turn every visit into a conversation</h2>
      <p>A fast website does one job well: show visitors how you help and make it effortless to message you on WhatsApp.</p>
    `,
  },
};

function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words
    .slice(0, maxWords)
    .join(" ")
    .replace(/[.,;:!?-]+$/, "")}...`;
}

function sanitizePlainBlogText(text: string): string {
  return text
    .replace(/\bnext\.js(?:\s+\d+)?\b/gi, "modern websites")
    .replace(/\be-?commerce\b/gi, "online store")
    .replace(/\bfull[- ]?stack\b/gi, "custom")
    .replace(/\bcms\/crm\b/gi, "easy editing and order tools")
    .replace(/\bcms\b/gi, "easy editing tools")
    .replace(/\bcrm\b/gi, "customer organisation")
    .replace(/\bapi\b/gi, "connected tools")
    .replace(/\bpricing\b/gi, "options")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatPublicBlogTag(tag: {
  slug: string;
  name: string;
}): PublicBlogTag {
  const slugKey = tag.slug.trim().toLowerCase();
  const nameKey = tag.name.trim().toLowerCase();
  const mapped = LEGACY_TAG_MAP[slugKey] || LEGACY_TAG_MAP[nameKey];

  if (mapped) {
    return {
      slug: mapped.slug,
      label: mapped.label,
      rawSlugs: Array.from(new Set([mapped.slug, slugKey, nameKey])),
    };
  }

  const label = sanitizePlainBlogText(tag.name) || tag.name.trim();
  const slug =
    tag.slug.trim().toLowerCase() ||
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  return {
    slug,
    label,
    rawSlugs: Array.from(new Set([slug, slugKey, nameKey])),
  };
}

export function formatPublicBlogTags(
  tags?: { tag: { id?: string; slug: string; name: string } }[]
): readonly PublicBlogTag[] {
  if (!tags || tags.length === 0) return [];

  const deduped = new Map<
    string,
    { slug: string; label: string; rawSlugs: Set<string> }
  >();

  for (const entry of tags) {
    const formatted = formatPublicBlogTag(entry.tag);
    const existing = deduped.get(formatted.slug);
    if (existing) {
      for (const raw of formatted.rawSlugs) {
        existing.rawSlugs.add(raw);
      }
    } else {
      deduped.set(formatted.slug, {
        slug: formatted.slug,
        label: formatted.label,
        rawSlugs: new Set(formatted.rawSlugs),
      });
    }
  }

  return Array.from(deduped.values()).map((item) => ({
    slug: item.slug,
    label: item.label,
    rawSlugs: Array.from(item.rawSlugs),
  }));
}

export function formatPublicPost(post: PublicPostInput): PublicPostPresentation {
  const curated = CURATED_POSTS[post.slug];
  if (curated) {
    const hasCoverPhoto = Boolean(post.coverMedia?.url);
    return {
      title: curated.title,
      cardExcerpt: curated.cardExcerpt,
      leadExcerpt: curated.leadExcerpt,
      contentHtml: curated.contentHtml,
      imageSrc: post.coverMedia?.url || curated.fallbackImage,
      imageAlt: post.coverMedia?.alt || curated.fallbackAlt,
      hasCoverPhoto,
      tags: curated.tags,
      whatsappMessage: curated.whatsappMessage,
      seoTitle: curated.seoTitle,
      seoDescription: curated.seoDescription,
    };
  }

  const cleanTitle = sanitizePlainBlogText(post.title) || post.title.trim();
  const cleanExcerpt =
    sanitizePlainBlogText(post.excerpt) || post.excerpt.trim();
  const hasCoverPhoto = Boolean(post.coverMedia?.url);

  return {
    title: cleanTitle,
    cardExcerpt: truncateWords(cleanExcerpt, 14),
    leadExcerpt: truncateWords(cleanExcerpt, 19),
    contentHtml: post.contentHtml || "",
    imageSrc: post.coverMedia?.url || "/images/service-blog-management.svg",
    imageAlt: post.coverMedia?.alt || `${cleanTitle} cover illustration`,
    hasCoverPhoto,
    tags: formatPublicBlogTags(post.tags),
    whatsappMessage: `Hi, I read "${cleanTitle}" on your blog and would like to discuss a website for my business.`,
    seoTitle: post.seoTitle
      ? sanitizePlainBlogText(post.seoTitle)
      : cleanTitle,
    seoDescription: post.seoDescription
      ? truncateWords(sanitizePlainBlogText(post.seoDescription), 22)
      : truncateWords(cleanExcerpt, 22),
  };
}

export function getBlogPostWhatsAppMessage(slug: string): string {
  const curated = CURATED_POSTS[slug];
  if (curated) return curated.whatsappMessage;
  return "Hi, I just read an article on your blog and would like to discuss a website for my business.";
}
