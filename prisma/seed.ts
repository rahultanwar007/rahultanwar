import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "better-auth/crypto";
import dotenv from "dotenv";

dotenv.config();
dotenv.config({ path: ".env.local", override: true });

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres:Pass%402Word@localhost:5432/rahultanwar";

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Starting database seed...");

  // 0. Clean up prior records so re-seeding leaves zero stale data
  await prisma.projectImage.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.postTag.deleteMany({});
  await prisma.post.deleteMany({});
  await prisma.tag.deleteMany({});
  await prisma.service.deleteMany({});
  await prisma.skill.deleteMany({});
  await prisma.experience.deleteMany({});
  await prisma.testimonial.deleteMany({});
  await prisma.inquiry.deleteMany({});
  await prisma.subscriber.deleteMany({});
  await prisma.siteSettings.updateMany({ data: { resumeMediaId: null } });
  await prisma.media.deleteMany({});
  console.log("🧹 Cleared previous portfolio records");

  // 1. Admin User & Better Auth Credential Account
  const adminEmail =
    process.env.ADMIN_EMAIL ||
    process.env.NEXT_EMAIL ||
    process.env.NEXT_PUBLIC_EMAIL ||
    "rahul@tnwr.in";
  const adminPassword = process.env.ADMIN_PASSWORD || "tnwr@123!";
  const adminName = process.env.ADMIN_NAME || "Rahul Tanwar";

  const passwordHash = await hashPassword(adminPassword);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      role: "ADMIN",
      emailVerified: true,
    },
    create: {
      email: adminEmail,
      name: adminName,
      role: "ADMIN",
      emailVerified: true,
    },
  });

  const existingAccount = await prisma.account.findFirst({
    where: { userId: admin.id, providerId: "credential" },
  });

  if (existingAccount) {
    await prisma.account.update({
      where: { id: existingAccount.id },
      data: { password: passwordHash },
    });
  } else {
    await prisma.account.create({
      data: {
        userId: admin.id,
        providerId: "credential",
        accountId: admin.id,
        password: passwordHash,
      },
    });
  }
  console.log(`✅ Admin user seeded: ${admin.email}`);

  // 2. Site Settings Singleton
  const siteSettingsPayload = {
    heroTitle:
      "Full-Stack Software Engineer building scalable web platforms & custom CMS architectures.",
    heroSubtitle:
      "Specializing in Next.js, React, TypeScript, Node.js, Laravel/PHP, PostgreSQL, Redis, and Docker — crafting high-performance storefronts, secure authentication systems, and resilient APIs.",
    availableForWork: true,
    availabilityText: "Available for Full-Stack & Backend Projects",
    email:
      process.env.NEXT_EMAIL ||
      process.env.NEXT_PUBLIC_EMAIL ||
      adminEmail,
    githubUrl: "https://github.com/rahultanwar007",
    linkedinUrl: "https://linkedin.com/in/rahultanwar",
    resumeDownloads: 0,
    hourlyRate: null,
    projectStartingRate: null,
    retainerMonthlyRate: null,
    advisoryWeeklyRate: null,
    budgetOptions: [],
    defaultSeoTitle:
      "Rahul Tanwar — Full-Stack Software Engineer (Next.js, React, Laravel, PostgreSQL)",
    defaultSeoDescription:
      "Portfolio of Rahul Tanwar — Full-Stack Software Engineer building production Next.js, React, TypeScript, Node.js, Laravel, PostgreSQL, and Redis applications.",
  };

  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: siteSettingsPayload,
    create: {
      id: "singleton",
      ...siteSettingsPayload,
    },
  });
  console.log("✅ Site settings seeded");

  // 3. Services — 4 client-facing packages (anchor: AI & Scale Engine first)
  const services = [
    {
      slug: "ai-scale-engine",
      title: "AI & Scale Engine",
      description:
        "Full Admin + AI + Local SEO — Built for multi-city service businesses, agencies, and growing brands scaling content fast.",
      icon: "Bot",
      badge: null,
      price: null,
      features: [
        "Custom multi-page business website",
        "Full Admin Panel: Edit site text, services, banners & galleries without code",
        "AI SEO Assistant (BYOK): 1-click AI generator inside CMS for meta tags, outlines & FAQs",
        "Programmatic SEO: Dynamic template to auto-generate city/service landing pages with unique schemas",
      ],
      order: 1,
    },
    {
      slug: "seo-growth-pro",
      title: "SEO Growth Pro",
      description:
        "Dynamic + Blog CMS — Built for small businesses & startups wanting organic Google traffic without hiring an agency.",
      icon: "TrendingUp",
      badge: null,
      price: null,
      features: [
        "Up to 8 custom responsive pages",
        "Custom Blog CMS (easy post editor)",
        "Technical SEO Suite: Auto-updating sitemap, dynamic robots.txt, Article & FAQ Schema generator",
        "Speed Boost: Auto WebP image compression on upload + caching",
        "Instant email alerts for new leads",
      ],
      order: 2,
    },
    {
      slug: "starter-launch",
      title: "Starter Launch",
      description:
        "Static Website — Ideal for local shops, clinics, and solo consultants needing a fast online presence.",
      icon: "Rocket",
      badge: null,
      price: null,
      features: [
        "4–5 custom responsive pages",
        "Basic on-page SEO & meta tags",
        "Static robots.txt & XML sitemap",
        "Contact form + WhatsApp chat button",
        "Analytics Setup: Google Analytics 4 & Search Console",
      ],
      order: 3,
    },
    {
      slug: "care-security-plan",
      title: "Care & Security Plan",
      description:
        "Ongoing Care — For clients who want zero technical headaches post-launch.",
      icon: "ShieldCheck",
      badge: null,
      price: null,
      features: [
        "Weekly automated database & file backups",
        "24/7 uptime & SSL monitoring",
        "Minor text/image updates (up to 2 requests/month)",
        "Priority bug fixes",
      ],
      order: 4,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`✅ ${services.length} services seeded`);

  // 4. Skills
  const skillsData = [
    {
      category: "Frontend",
      name: "Next.js (App Router) / React 19",
      level: 95,
      order: 1,
    },
    {
      category: "Frontend",
      name: "TypeScript / JavaScript",
      level: 93,
      order: 2,
    },
    {
      category: "Frontend",
      name: "Tailwind CSS v4 / Radix & shadcn/ui",
      level: 95,
      order: 3,
    },
    {
      category: "Backend & APIs",
      name: "Node.js / Express.js / REST APIs",
      level: 92,
      order: 1,
    },
    {
      category: "Backend & APIs",
      name: "PHP / Laravel / Inertia.js",
      level: 93,
      order: 2,
    },
    {
      category: "Backend & APIs",
      name: "Auth (NextAuth v5, Better Auth, JWT, RBAC)",
      level: 94,
      order: 3,
    },
    {
      category: "Databases, Cloud & DevOps",
      name: "PostgreSQL / Drizzle ORM / Prisma",
      level: 94,
      order: 1,
    },
    {
      category: "Databases, Cloud & DevOps",
      name: "Redis / MongoDB / MySQL",
      level: 91,
      order: 2,
    },
    {
      category: "Databases, Cloud & DevOps",
      name: "Docker / Cloudinary / AWS S3 / Git",
      level: 90,
      order: 3,
    },
  ];

  for (const skill of skillsData) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`✅ ${skillsData.length} skills seeded`);

  // 5. Projects (Single Flagship Client Project)
  // TODO(owner): Add verified client outcome metrics or client quote for The Vow Atelier once shared and approved by the client.
  const projectsData = [
    {
      slug: "the-vow-atelier-ecommerce-cms",
      title: "The Vow Atelier",
      category: "Online Store & Custom Orders",
      summary:
        "Custom bouquet shop where visitors build bespoke orders in four steps and send them straight to WhatsApp.",
      content: `
        <h2>The Challenge</h2>
        <p>The Vow Atelier, a handcrafted satin-ribbon bouquet studio, relied on manual catalog sharing and scattered chat messages to collect custom order choices, bouquet size preferences, and delivery notes—leading to slow replies and missed customer enquiries.</p>
        <h2>What We Built</h2>
        <p>We built a fast online bouquet shop and one simple place to manage everything, so shoppers can customize orders on any screen and send ready-to-confirm requests straight to WhatsApp.</p>
        <ul>
          <li><strong>Guided 4-Step Bouquet Builder:</strong> Shoppers pick an occasion, choose curated ribbon colours, select a bouquet size, and add a personal card note with a live summary preview.</li>
          <li><strong>Instant WhatsApp Order Handoff:</strong> Every enquiry saves automatically and opens a pre-filled WhatsApp message for the studio.</li>
          <li><strong>Simple Order &amp; Photo Management:</strong> A private editing area protected from spam and hackers lets the owner update photos, edit categories, and track every order from first enquiry to delivery.</li>
        </ul>
        <h2>Day-to-Day Result</h2>
        <p>Pages open instantly on every phone, the studio updates bouquet photos in minutes without calling a developer, and every customer enquiry stays organised in one place.</p>
      `,
      techStack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "NextAuth v5",
        "Tailwind CSS v4",
        "Cloudinary",
      ],
      metrics: "4-Step Bouquet Builder · Instant WhatsApp Orders",
      featured: true,
      status: "PUBLISHED",
      order: 1,
      liveUrl: "https://thevowatelier.in",
      repoUrl: null,
      seoTitle: "The Vow Atelier — Client Case Study",
      seoDescription:
        "How a guided 4-step bouquet builder and instant WhatsApp orders helped The Vow Atelier organize custom customer enquiries.",
      publishedAt: new Date("2026-10-20T10:00:00Z"),
    },
  ];

  for (const p of projectsData) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✅ ${projectsData.length} project seeded`);

  // 6. Experience & Education Timeline
  const experiences = [
    {
      role: "Independent Full-Stack Software Engineer & Consultant",
      company: "Freelance & Client Engineering",
      location: "Himachal Pradesh, India · Remote",
      period: "2025 — Present",
      description:
        "Architecting and delivering full-stack web platforms, custom e-commerce storefronts, admin CMS/CRM systems, and scalable backend APIs for clients and independent products.",
      achievements: [
        "Architected and delivered The Vow Atelier—a full-stack e-commerce storefront, 4-step custom bouquet configurator, and 6-stage admin order CRM using Next.js 16, React 19, TypeScript, PostgreSQL, Drizzle ORM, and NextAuth v5.",
        "Engineered provider-agnostic cloud media pipelines with Cloudinary v2 (auto-WebP optimization and lifecycle asset cleanup) and AWS S3 adapter readiness.",
        "Built production full-stack applications with Redis remote caching, sliding-window rate limiting, RBAC authentication, and automated test suites (Vitest & Playwright).",
      ],
      skills: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "PostgreSQL",
        "Drizzle ORM",
        "Prisma",
        "Redis",
        "Tailwind CSS v4",
      ],
      order: 1,
    },
    {
      role: "B.Tech in Computer Science & Engineering (AI & ML)",
      company: "Shoolini University",
      location: "Solan, Himachal Pradesh",
      period: "2021 — 2025",
      description:
        "Graduated with 8.0 CGPA specializing in Computer Science, Data Structures & Algorithms, and Full-Stack Web Development.",
      achievements: [
        "Solved 150+ Data Structures and Algorithms problems on GeeksforGeeks and built full-stack web platforms including Loginify (JWT & device-session auth) and Valley Vibes (tour & travel platform).",
        "Earned IBM Design Thinking Certificate and Sprint Participation Certificate.",
        "Volunteered at the International Conference on Applied Artificial Intelligence, supporting event operations and coordination.",
      ],
      skills: [
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "SQL",
      ],
      order: 2,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log(`✅ ${experiences.length} experiences seeded`);

  // 7. Client Testimonial (Placeholder highlight for The Vow Atelier)
  const testimonials = [
    {
      clientName: "Founder & Creative Director",
      clientRole: "Client Partner",
      company: "The Vow Atelier",
      content:
        "Rahul transformed our handcrafted bouquet studio from manual DM catalog sharing into a seamless digital storefront. The 4-step custom bouquet builder and WhatsApp order integration made ordering effortless for our customers, and the admin dashboard lets us manage products and enquiries in seconds.",
      rating: 5,
      order: 1,
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }
  console.log(`✅ ${testimonials.length} testimonial seeded`);

  // 8. Website Guides & Tags
  const tagSpecs = [
    { slug: "orders-enquiries", name: "Orders & Enquiries" },
    { slug: "whatsapp-leads", name: "WhatsApp Leads" },
    { slug: "easy-updates", name: "Easy Updates" },
    { slug: "safety-care", name: "Safety & Care" },
    { slug: "fast-websites", name: "Fast Websites" },
    { slug: "google-visibility", name: "Google Visibility" },
  ];

  const tagMap = new Map<string, string>();
  for (const t of tagSpecs) {
    const upserted = await prisma.tag.upsert({
      where: { slug: t.slug },
      update: { name: t.name },
      create: { slug: t.slug, name: t.name },
    });
    tagMap.set(t.name, upserted.id);
  }

  const postsData = [
    {
      slug: "fault-tolerant-hybrid-commerce-nextjs-drizzle-whatsapp",
      title: "How WhatsApp order handoff prevents lost customer leads",
      excerpt:
        "Save every custom order enquiry and hand shoppers straight to your WhatsApp.",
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
      readingTime: "3 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle: "How WhatsApp Order Handoff Prevents Lost Customer Leads",
      seoDescription:
        "Save every custom order enquiry automatically and hand shoppers straight to your WhatsApp with their choices filled in.",
      publishedAt: new Date("2026-10-25T10:00:00Z"),
      tags: ["Orders & Enquiries", "WhatsApp Leads"],
    },
    {
      slug: "nextjs-edge-compatible-auth-pluggable-cloud-storage",
      title: "Keep your website fast, safe, and updated",
      excerpt:
        "Protect your editing panel from spam and keep product photos loading fast.",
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
      readingTime: "3 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle: "Keep Your Website Fast, Safe, and Easy to Update",
      seoDescription:
        "Keep your editing area protected from spam and hackers while photos load fast on every customer phone.",
      publishedAt: new Date("2026-11-05T10:00:00Z"),
      tags: ["Easy Updates", "Safety & Care"],
    },
    {
      slug: "building-production-ready-web-applications-with-nextjs",
      title: "What makes a modern business website open instantly",
      excerpt:
        "Simple habits that help your pages load fast on every customer phone.",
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
      readingTime: "3 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle: "What Makes a Modern Business Website Open Instantly",
      seoDescription:
        "Simple habits that make your business pages open instantly, look great on any screen, and earn customer trust.",
      publishedAt: new Date("2026-09-15T10:00:00Z"),
      tags: ["Fast Websites", "Google Visibility"],
    },
  ];

  for (const p of postsData) {
    const { tags, ...postFields } = p;
    const saved = await prisma.post.upsert({
      where: { slug: p.slug },
      update: postFields,
      create: postFields,
    });

    await prisma.postTag.deleteMany({ where: { postId: saved.id } });
    await prisma.postTag.createMany({
      data: tags
        .map((t) => tagMap.get(t))
        .filter((tid): tid is string => Boolean(tid))
        .map((tagId) => ({ postId: saved.id, tagId })),
    });
  }
  console.log(`✅ ${postsData.length} blog posts and tags seeded`);

  console.log("🎉 Database seed script completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
