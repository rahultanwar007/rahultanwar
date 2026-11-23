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
  const adminEmail = process.env.ADMIN_EMAIL || "tanwar.rahul95@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminPassword123!";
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
  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {
      heroTitle:
        "Full-Stack Software Engineer building scalable web platforms & custom CMS architectures.",
      heroSubtitle:
        "Specializing in Next.js, React, TypeScript, Node.js, Laravel/PHP, PostgreSQL, Redis, and Docker — crafting high-performance storefronts, secure authentication systems, and resilient APIs.",
      availableForWork: true,
      availabilityText: "Available for Full-Stack & Backend Projects",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar007",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      resumeMediaId: null,
      resumeDownloads: 0,
      defaultSeoTitle:
        "Rahul Tanwar — Full-Stack Software Engineer (Next.js, React, Laravel, PostgreSQL)",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Full-Stack Software Engineer building production Next.js, React, TypeScript, Node.js, Laravel, PostgreSQL, and Redis applications.",
    },
    create: {
      id: "singleton",
      heroTitle:
        "Full-Stack Software Engineer building scalable web platforms & custom CMS architectures.",
      heroSubtitle:
        "Specializing in Next.js, React, TypeScript, Node.js, Laravel/PHP, PostgreSQL, Redis, and Docker — crafting high-performance storefronts, secure authentication systems, and resilient APIs.",
      availableForWork: true,
      availabilityText: "Available for Full-Stack & Backend Projects",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar007",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      resumeMediaId: null,
      resumeDownloads: 0,
      defaultSeoTitle:
        "Rahul Tanwar — Full-Stack Software Engineer (Next.js, React, Laravel, PostgreSQL)",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Full-Stack Software Engineer building production Next.js, React, TypeScript, Node.js, Laravel, PostgreSQL, and Redis applications.",
    },
  });
  console.log("✅ Site settings seeded");

  // 3. Services
  const services = [
    {
      slug: "full-stack-web-platforms",
      title: "Full-Stack Web Platforms & Storefronts",
      description:
        "End-to-end web applications, custom e-commerce storefronts, and bespoke admin CMS/CRM portals built with Next.js, React, TypeScript, and PostgreSQL.",
      icon: "3–6 Weeks",
      features: ["Next.js 16 & React 19", "TypeScript & Drizzle/Prisma", "PostgreSQL"],
      order: 1,
    },
    {
      slug: "backend-apis-auth-systems",
      title: "Backend APIs, Auth & Cloud Media",
      description:
        "Secure REST APIs with Zod validation, JWT/NextAuth/Better Auth RBAC, device session tracking, and provider-agnostic Cloudinary/S3 media pipelines.",
      icon: "2–4 Weeks",
      features: ["Node.js / Laravel", "RBAC & JWT Security", "Cloudinary & AWS S3"],
      order: 2,
    },
    {
      slug: "caching-performance-devops",
      title: "Performance, Caching & Docker DevOps",
      description:
        "Sub-50ms server rendering with React Suspense streaming, Redis remote cache handlers, sliding-window rate limiting, and containerized Docker deployments.",
      icon: "2–4 Weeks",
      features: ["Redis Caching", "Suspense Streaming", "Docker & Caddy"],
      order: 3,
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

  // 5. Projects (Genuine client, freelance & personal projects)
  const projectsData = [
    {
      slug: "the-vow-atelier-ecommerce-cms",
      title: "The Vow Atelier — Full-Stack E-Commerce Storefront & Admin CMS",
      category: "Full-Stack",
      summary:
        "Full-stack luxury bouquet storefront, 4-step interactive custom-order configurator, and role-protected admin CMS/CRM built with Next.js 16, React 19, TypeScript, PostgreSQL, Drizzle ORM, NextAuth v5, and Cloudinary.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>The Vow Atelier, a handcrafted satin-ribbon bouquet studio, relied on manual catalog sharing and unstructured chat messages to collect custom order specifications, pricing preferences, and delivery notes—leading to slow response cycles and lost enquiries.</p>
        <h2>02 // Architecture &amp; Technical Highlights</h2>
        <p>Engineered a full-stack e-commerce storefront and admin CMS/CRM spanning ~5,860+ lines of TypeScript, TSX, and CSS across 67 source files, 8 Zod v4-validated REST API route handlers, 4 normalized PostgreSQL tables with Drizzle ORM, and 15 custom Radix/Tailwind v4 UI primitives.</p>
        <ul>
          <li><strong>4-Step Bespoke Bouquet Configurator:</strong> Guided shoppers through occasion selection, curated color palette swatches, bouquet size tiers (7 to 50+ roses), and personalized calligraphy notes with live summary previews and fault-tolerant dual-channel lead capture (PostgreSQL persistence + pre-filled WhatsApp order handoff).</li>
          <li><strong>Split Edge/Node NextAuth v5 Security:</strong> Separated Edge-safe JWT middleware config (<code>auth.config.ts</code>) from Node-runtime Drizzle/<code>bcryptjs</code> verification (<code>auth.ts</code>), paired with defense-in-depth session checks on all mutating endpoints.</li>
          <li><strong>6-Stage Order CRM &amp; Cloud Media Pipeline:</strong> Built a protected <code>/admin</code> portal featuring real-time SQL KPI aggregations, inline category editing, parallel drag-and-drop Cloudinary v2 multi-image uploads behind a Strategy-pattern storage interface (S3-ready) with remote asset cleanup, and an interactive 6-stage order enquiry lifecycle (<code>new</code> → <code>read</code> → <code>confirmed</code> → <code>shipped</code> → <code>delivered</code> | <code>cancelled</code>).</li>
        </ul>
        <h2>03 // Execution &amp; Results</h2>
        <p>Delivered zero-downtime user journeys using React Server Components with <code>&lt;Suspense&gt;</code> streaming, Embla touch/keyboard image carousels with per-product ambient CSS theming, graceful static catalog fallback when the database is unreachable, and seamless WhatsApp commerce continuity.</p>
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
      metrics: "4-Step Configurator · 6-Stage Order CRM",
      featured: true,
      status: "PUBLISHED",
      order: 1,
      liveUrl: null,
      repoUrl: null,
      seoTitle:
        "The Vow Atelier — Full-Stack E-Commerce Storefront & Admin CMS",
      seoDescription:
        "Case study on building The Vow Atelier with Next.js 16, React 19, PostgreSQL, Drizzle ORM, NextAuth v5, Cloudinary, and a 4-step custom bouquet configurator.",
      publishedAt: new Date("2026-10-20T10:00:00Z"),
    },
    {
      slug: "loginify-authentication-system",
      title: "Loginify — Secure User Authentication & Device Session System",
      category: "Backend & API",
      summary:
        "Full-stack authentication and authorization platform with HttpOnly JWT cookies, role-based access control (RBAC), email verification, and device-level session tracking.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>Modern web applications require strict session security, per-device token revocation granularity, and role-based access control without exposing authentication tokens to client-side XSS vectors.</p>
        <h2>02 // Architecture &amp; Security Design</h2>
        <p>Designed a full-stack authentication service using Next.js, Node.js, Express.js, and MongoDB with HttpOnly JWT cookies, strict backend validation middleware, and Role-Based Access Control (RBAC).</p>
        <ul>
          <li><strong>Account Lifecycle:</strong> Built email verification, secure password reset flows, and Cloudinary-backed avatar uploads.</li>
          <li><strong>Device-Level Sessions:</strong> Tracked active user sessions per device with individual remote logout capabilities.</li>
        </ul>
        <h2>03 // Execution &amp; Results</h2>
        <p>Delivered a modular authentication and session-management foundation demonstrating hardened cookie handling, clean middleware boundaries, and full-stack Next.js integration.</p>
      `,
      techStack: [
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
      ],
      metrics: "Device Session Tracking · RBAC & JWT",
      featured: true,
      status: "PUBLISHED",
      order: 2,
      liveUrl: null,
      repoUrl: "https://github.com/rahultanwar007",
      seoTitle:
        "Loginify — Secure User Authentication & Device Session Tracking",
      seoDescription:
        "Full-stack authentication system built with Next.js, Express, MongoDB, HttpOnly JWT cookies, RBAC, and device-level session tracking.",
      publishedAt: new Date("2025-07-01T10:00:00Z"),
    },
    {
      slug: "valley-vibes-travel-platform",
      title: "Valley Vibes — Scalable Tour & Travel Platform",
      category: "Full-Stack",
      summary:
        "Responsive tour and travel booking platform featuring markdown-powered travel blogs, tour package management, Cloudinary media optimization, and shadcn/ui design system.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>Tour operators needed a fast, mobile-friendly digital storefront to publish destination packages and long-form travel guides without relying on heavy legacy CMS themes.</p>
        <h2>02 // Architecture &amp; Content Workflow</h2>
        <p>Built a responsive Next.js and React.js web platform styled with Tailwind CSS and shadcn/ui components, integrating Cloudinary image uploads and markdown-based blog and package management.</p>
        <h2>03 // Execution &amp; Results</h2>
        <p>Shipped to live production on Vercel with minimalist UI consistency, optimized media delivery via Cloudinary, and seamless browsing across mobile and desktop viewports.</p>
      `,
      techStack: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Cloudinary",
      ],
      metrics: "Live Production · Responsive UX",
      featured: true,
      status: "PUBLISHED",
      order: 3,
      liveUrl: "https://tour-and-travel-71ur.vercel.app/",
      repoUrl: "https://github.com/rahultanwar007",
      seoTitle: "Valley Vibes — Tour & Travel Platform Case Study",
      seoDescription:
        "Scalable tour and travel platform built with Next.js, Tailwind CSS, shadcn/ui, markdown blogs, and Cloudinary media management.",
      publishedAt: new Date("2025-05-15T10:00:00Z"),
    },
    {
      slug: "tnwr-headless-portfolio-cms",
      title: "tnwr.in — Next.js 16 Headless Portfolio & Engineering CMS",
      category: "Full-Stack",
      summary:
        "Production headless portfolio and engineering blog CMS utilizing Next.js 16 Cache Components, Redis Hole Punching, Tiptap rich-text editor, Better Auth, and pluggable Cloudinary/S3 media storage.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>Traditional static developer portfolios require full code rebuilds for every project or article edit, while fully dynamic SSR apps sacrifice edge-like response speeds and database efficiency.</p>
        <h2>02 // Architecture &amp; Caching Design</h2>
        <p>Architected on Next.js 16 (App Router) with <code>cacheComponents: true</code>, <code>partialPrefetching: true</code>, and a custom Redis remote cache handler paired with Prisma 7 on PostgreSQL.</p>
        <ul>
          <li><strong>Hole Punching &amp; Surgical Revalidation:</strong> Cached static article shells in Redis (<code>'use cache: remote'</code> + entity cache tags) while streaming real-time views and interactive likes inside isolated <code>&lt;Suspense&gt;</code> holes.</li>
          <li><strong>Admin CMS &amp; Pluggable Storage:</strong> Built a Better Auth-protected dashboard with a Tiptap rich-text editor, inquiry inbox, subscriber CSV export, sliding-window Redis rate limiting, and a Strategy-pattern Cloudinary/S3 media layer.</li>
        </ul>
        <h2>03 // Execution &amp; Results</h2>
        <p>Containerized with multi-stage Docker + Caddy HTTPS alongside automated Vitest unit tests (50/50 passing) and Playwright end-to-end verification.</p>
      `,
      techStack: [
        "Next.js 16",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Better Auth",
        "Tiptap",
        "Docker",
      ],
      metrics: "50/50 Automated Tests · Redis Cache Tags",
      featured: true,
      status: "PUBLISHED",
      order: 4,
      liveUrl: "https://tnwr.in",
      repoUrl: "https://github.com/rahultanwar007/rahultanwar",
      seoTitle:
        "tnwr.in — Next.js 16 Headless Portfolio & Engineering CMS",
      seoDescription:
        "Production Next.js 16 headless portfolio and CMS using Cache Components, Redis hole punching, Prisma, Better Auth, Tiptap, and Docker.",
      publishedAt: new Date("2026-11-12T10:00:00Z"),
    },
  ];

  for (const p of projectsData) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✅ ${projectsData.length} projects seeded`);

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

  // 8. Engineering Blog Posts & Tags
  const tagSpecs = [
    { slug: "architecture", name: "Architecture" },
    { slug: "distributed-systems", name: "Distributed Systems" },
    { slug: "nextjs", name: "Next.js" },
    { slug: "performance", name: "Performance" },
    { slug: "web-development", name: "Web Development" },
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
      title:
        "Architecting Fault-Tolerant E-Commerce Funnels with Next.js 16, Drizzle ORM & WhatsApp Handoff",
      excerpt:
        "How combining PostgreSQL enquiry persistence, Suspense-streamed catalogs with static fallbacks, and pre-filled WhatsApp briefs ensures zero lost customer leads.",
      contentHtml: `
        <h2>Never Dropping a Customer Lead</h2>
        <p>For bespoke storefronts, transient database hiccups or cold starts should never block a shopper from placing a custom order. In The Vow Atelier configurator, enquiries are first validated with Zod v4 and persisted to PostgreSQL via Drizzle ORM, while always degrading gracefully to a structured WhatsApp order handoff.</p>
        <h2>Dual-Channel Submission Flow</h2>
        <pre><code class="language-ts">try {
  await fetch("/api/enquiries", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });
} catch {
  // Graceful degradation: preserve lead capture via WhatsApp even if DB write fails
} finally {
  window.open(buildWhatsAppOrderUrl(orderPayload), "_blank");
}</code></pre>
        <h2>Streaming with Graceful Catalog Fallbacks</h2>
        <p>Wrapping the async product query in a React <code>&lt;Suspense&gt;</code> boundary lets the hero and brand story render immediately while database items stream in—with an automatic fallback dataset if PostgreSQL is unreachable.</p>
      `,
      readingTime: "4 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle:
        "Fault-Tolerant E-Commerce Funnels with Next.js 16 & Drizzle ORM",
      seoDescription:
        "Designing resilient custom-order configurators with Next.js 16 Suspense streaming, PostgreSQL Drizzle persistence, and WhatsApp commerce fallbacks.",
      publishedAt: new Date("2026-10-25T10:00:00Z"),
      tags: ["Architecture", "Next.js"],
    },
    {
      slug: "nextjs-edge-compatible-auth-pluggable-cloud-storage",
      title:
        "Edge-Compatible NextAuth v5 & Strategy-Pattern Cloud Storage in Next.js App Router",
      excerpt:
        "Splitting Edge middleware auth from Node database drivers and isolating Cloudinary v2 behind an S3-ready storage interface.",
      contentHtml: `
        <h2>Splitting Edge and Node Auth Configurations</h2>
        <p>Edge middleware cannot bundle Node-native dependencies such as <code>pg</code> or <code>bcryptjs</code>. By keeping stateless JWT authorization callbacks in <code>auth.config.ts</code> and extending them in <code>auth.ts</code> for Node API routes, protected <code>/admin/*</code> routes stay fast and secure.</p>
        <h2>Zero-Lock-In Media Uploads</h2>
        <pre><code class="language-ts">export interface StorageProvider {
  upload(buffer: Buffer, filename: string): Promise&lt;{ url: string; publicId: string }&gt;;
  delete(publicId: string): Promise&lt;void&gt;;
}</code></pre>
        <p>Storing both the CDN <code>url</code> and provider <code>publicId</code> lets admins upload auto-optimized WebP assets in parallel and cleanly delete remote cloud objects when products are updated.</p>
      `,
      readingTime: "4 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle:
        "Edge-Compatible NextAuth v5 & Strategy-Pattern Cloud Storage",
      seoDescription:
        "Practical patterns for splitting Edge NextAuth v5 config and decoupling Cloudinary/S3 media uploads in Next.js App Router.",
      publishedAt: new Date("2026-11-05T10:00:00Z"),
      tags: ["Architecture", "Web Development"],
    },
    {
      slug: "building-production-ready-web-applications-with-nextjs",
      title:
        "Building Production-Ready Web Applications with Next.js & Type-Safe APIs",
      excerpt:
        "A practical guide on structuring scalable full-stack applications with Next.js 16, App Router, caching patterns, and database best practices.",
      contentHtml: `
        <h2>Introduction</h2>
        <p>Building high-performing web applications in modern production environments demands clean architecture, solid database schemas, and intelligent caching.</p>
        <h2>Why Next.js App Router?</h2>
        <p>The App Router unlocks React Server Components (RSC), allowing data fetching directly on the server without shipping bulky client JavaScript bundles.</p>
        <h2>Database Integrity with Prisma &amp; Drizzle</h2>
        <p>Using schema-first ORMs with PostgreSQL provides end-to-end type safety, reliable migrations, and predictable runtime queries.</p>
      `,
      readingTime: "3 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle:
        "Building Production-Ready Web Applications with Next.js",
      seoDescription:
        "A practical guide on structuring scalable full-stack applications with Next.js 16, App Router, caching patterns, and database best practices.",
      publishedAt: new Date("2026-09-15T10:00:00Z"),
      tags: ["Web Development", "Next.js"],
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
