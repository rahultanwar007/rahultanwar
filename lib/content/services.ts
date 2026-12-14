export type ServiceIconName =
  | "Globe"
  | "SlidersHorizontal"
  | "FileText"
  | "Search"
  | "Sparkles"
  | "CalendarCheck"
  | "ShieldCheck";

export interface PublicService {
  slug: string;
  title: string;
  description: string;
  benefits: readonly [string, string, string];
  icon: ServiceIconName;
  whatsappMessage: string;
  illustration: string;
  illustrationAlt: string;
}

export const PUBLIC_SERVICES: readonly PublicService[] = [
  {
    slug: "business-websites",
    title: "Business Websites",
    description: "A site that looks great and brings you customers.",
    benefits: [
      "Pages open instantly and load fast on every phone",
      "Looks great on any screen, from phones to desktops",
      "Clear WhatsApp buttons turn visitors into enquiries",
    ],
    icon: "Globe",
    whatsappMessage: "Hi, I'm interested in Business Websites",
    illustration: "/images/service-business-websites.svg",
    illustrationAlt:
      "Business website mockup on desktop and phone with a WhatsApp enquiry button",
  },
  {
    slug: "easy-edit-admin-panel",
    title: "Easy-Edit Admin Panel",
    description: "Change text, photos and pages yourself, no developer needed.",
    benefits: [
      "One simple place to manage everything",
      "Update headlines, photos and hours in minutes",
      "Protected from spam and hackers",
    ],
    icon: "SlidersHorizontal",
    whatsappMessage: "Hi, I'm interested in Easy-Edit Admin Panel",
    illustration: "/images/service-easy-edit-admin.svg",
    illustrationAlt:
      "Simple visual editing panel for changing page text and photos",
  },
  {
    slug: "blog-management",
    title: "Blog Management",
    description: "Publish posts as easily as writing an email.",
    benefits: [
      "Publish posts and update pages yourself",
      "Add photos and headings without touching code",
      "Share helpful stories that build customer trust",
    ],
    icon: "FileText",
    whatsappMessage: "Hi, I'm interested in Blog Management",
    illustration: "/images/service-blog-management.svg",
    illustrationAlt:
      "Clean article writing screen with photo block and one-click publish button",
  },
  {
    slug: "google-visibility-seo",
    title: "Google Visibility (SEO)",
    description: "Get found when customers search for you.",
    benefits: [
      "Customers find you on Google",
      "Your answers show up right in Google results",
      "Loads fast on every phone so visitors stay",
    ],
    icon: "Search",
    whatsappMessage: "Hi, I'm interested in Google Visibility (SEO)",
    illustration: "/images/service-google-visibility.svg",
    illustrationAlt:
      "Top Google search result card with customer ratings and helpful answers",
  },
  {
    slug: "smart-ai-assistants",
    title: "Smart AI Assistants",
    description: "Answer customer questions and capture leads 24/7.",
    benefits: [
      "A smart assistant that answers customers 24/7",
      "Captures names and enquiries even after hours",
      "Sends warm leads straight to your WhatsApp",
    ],
    icon: "Sparkles",
    whatsappMessage: "Hi, I'm interested in Smart AI Assistants",
    illustration: "/images/service-smart-ai-assistants.svg",
    illustrationAlt:
      "24/7 smart chat assistant replying to a customer and capturing a lead",
  },
  {
    slug: "booking-order-customer-systems",
    title: "Booking, Order and Customer Systems",
    description:
      "Take bookings and orders, and keep every enquiry in one place.",
    benefits: [
      "Sell online and receive orders smoothly",
      "Every customer enquiry organised in one place",
      "Connects with the tools you already use",
    ],
    icon: "CalendarCheck",
    whatsappMessage: "Hi, I'm interested in Booking, Order and Customer Systems",
    illustration: "/images/service-booking-orders.svg",
    illustrationAlt:
      "Online booking calendar and order list with customer enquiries organised in one place",
  },
  {
    slug: "care-and-support",
    title: "Care and Support",
    description: "Updates, backups and fixes so your site stays safe and fast.",
    benefits: [
      "We keep it updated, backed up and online",
      "Protected from spam and hackers around the clock",
      "Direct WhatsApp help whenever you need a quick fix",
    ],
    icon: "ShieldCheck",
    whatsappMessage: "Hi, I'm interested in Care and Support",
    illustration: "/images/service-care-support.svg",
    illustrationAlt:
      "Protective shield with automatic backup, security lock and speed checkmarks",
  },
] as const;

export function getPublicServiceBySlug(
  slug: string
): PublicService | undefined {
  return PUBLIC_SERVICES.find((service) => service.slug === slug);
}
