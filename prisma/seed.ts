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

  // 0. Clean up prior sample/seeded data so re-seeding leaves zero stale records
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
        "Full-Stack Software Engineer building scalable web platforms & AI workflows.",
      heroSubtitle:
        "Experienced in PHP, Laravel, React, Next.js, PostgreSQL, Redis, ClickHouse, and Docker — architecting enterprise career platforms, ATS & AI interview pipelines, and high-performance data systems.",
      availableForWork: true,
      availabilityText: "Available for Full-Stack & Backend Engineering",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar007",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      resumeMediaId: null,
      resumeDownloads: 0,
      defaultSeoTitle:
        "Rahul Tanwar — Full-Stack Software Engineer (Laravel, React, Next.js)",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Full-Stack Software Engineer specializing in Laravel, React, Next.js, PostgreSQL, Redis, ClickHouse, and Docker.",
    },
    create: {
      id: "singleton",
      heroTitle:
        "Full-Stack Software Engineer building scalable web platforms & AI workflows.",
      heroSubtitle:
        "Experienced in PHP, Laravel, React, Next.js, PostgreSQL, Redis, ClickHouse, and Docker — architecting enterprise career platforms, ATS & AI interview pipelines, and high-performance data systems.",
      availableForWork: true,
      availabilityText: "Available for Full-Stack & Backend Engineering",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar007",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      resumeMediaId: null,
      resumeDownloads: 0,
      defaultSeoTitle:
        "Rahul Tanwar — Full-Stack Software Engineer (Laravel, React, Next.js)",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Full-Stack Software Engineer specializing in Laravel, React, Next.js, PostgreSQL, Redis, ClickHouse, and Docker.",
    },
  });
  console.log("✅ Site settings seeded");

  // 3. Services
  const services = [
    {
      slug: "full-stack-web-platforms",
      title: "Full-Stack Web Applications",
      description:
        "End-to-end web platforms built with Laravel, React, Inertia.js, and Next.js with role-based access control and clean responsive UI.",
      icon: "3–6 Weeks",
      features: ["Laravel / Next.js", "React & TypeScript", "PostgreSQL"],
      order: 1,
    },
    {
      slug: "backend-apis-integrations",
      title: "Backend Architecture & Integrations",
      description:
        "REST APIs, queued background jobs, webhook workflows, and third-party integrations including Moodle LMS, Razorpay, Microsoft Graph, and Google Calendar.",
      icon: "2–4 Weeks",
      features: ["Laravel Octane", "REST APIs & Webhooks", "Queue Processing"],
      order: 2,
    },
    {
      slug: "data-pipelines-ai-workflows",
      title: "Analytics Pipelines & AI Workflows",
      description:
        "High-throughput Redis-to-ClickHouse activity pipelines, ATS resume analyzers, and queued AI mock interview systems with Ollama & cloud fallback.",
      icon: "2–5 Weeks",
      features: ["Redis & ClickHouse", "AI / LLM Workflows", "Docker Compose"],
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
    { category: "Backend & APIs", name: "PHP / Laravel / Octane", level: 95, order: 1 },
    { category: "Backend & APIs", name: "Node.js / Express / REST APIs", level: 90, order: 2 },
    { category: "Backend & APIs", name: "Inertia.js / Queue Processing / RBAC", level: 92, order: 3 },
    { category: "Frontend", name: "React.js / Next.js", level: 94, order: 1 },
    { category: "Frontend", name: "JavaScript / TypeScript", level: 92, order: 2 },
    { category: "Frontend", name: "Tailwind CSS / shadcn/ui", level: 95, order: 3 },
    { category: "Databases, DevOps & Integrations", name: "PostgreSQL / MySQL / MongoDB", level: 93, order: 1 },
    { category: "Databases, DevOps & Integrations", name: "Redis / ClickHouse Analytics", level: 91, order: 2 },
    { category: "Databases, DevOps & Integrations", name: "Docker / FrankenPHP / AWS S3 / Git", level: 90, order: 3 },
  ];

  for (const skill of skillsData) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`✅ ${skillsData.length} skills seeded`);

  // 5. Projects (Real projects from both resumes)
  const projectsData = [
    {
      slug: "careertiger-enterprise-career-platform",
      title: "CareerTiger — Enterprise Career & Placement Platform",
      category: "Full-Stack",
      summary:
        "Multi-tenant career and placement platform supporting students, educational institutions, recruiters, and career experts across ATS analysis, AI interviews, job matching, and LMS workflows.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>Universities, recruiters, and career counselors needed a unified multi-tenant platform to evaluate candidate resumes accurately, automate interview preparation, ingest listings across multiple external ATS providers, and sync academic courses without overwhelming transactional databases.</p>
        <h2>02 // Architecture &amp; Integrations</h2>
        <p>Built core backend and frontend workflows in Laravel Octane (FrankenPHP), React, and Inertia.js backed by PostgreSQL, Redis, and ClickHouse—all orchestrated with Docker Compose alongside Moodle LMS and dedicated queue workers.</p>
        <ul>
          <li><strong>ATS Resume Builder &amp; Analyzer:</strong> Implemented keyword extraction, deterministic scoring, resume-profile synchronization, and SHA-256-based result caching.</li>
          <li><strong>AI Mock Interview Preparation:</strong> Engineered candidate- and job-context interview flows with queued processing, strict output validation, local Ollama inference, and automatic cloud API fallback.</li>
          <li><strong>Job Ingestion &amp; Matching:</strong> Integrated six ATS platforms and external aggregators with filtering across skills, role, location, experience, and academic eligibility.</li>
          <li><strong>Ecosystem Integrations:</strong> Connected Moodle LMS via REST APIs (course sync, enrollment, SSO access, certificate verification) plus Razorpay, Microsoft Graph, and Google Calendar for payments and bookings.</li>
        </ul>
        <h2>03 // Execution &amp; Performance Results</h2>
        <p>Introduced Redis-buffered activity tracking with batch ingestion into ClickHouse, cutting PostgreSQL write load by 85% and dropping complex analytics query latency from over 8 seconds to under 120 ms.</p>
      `,
      techStack: [
        "Laravel Octane",
        "React",
        "Inertia.js",
        "PostgreSQL",
        "Redis",
        "ClickHouse",
        "Docker",
      ],
      metrics: "-85% PG Write Load · <120ms Analytics",
      featured: true,
      status: "PUBLISHED",
      order: 1,
      liveUrl: null,
      repoUrl: null,
      seoTitle:
        "CareerTiger — Enterprise Career & Placement Platform Case Study",
      seoDescription:
        "Multi-tenant career and placement platform built with Laravel Octane, React, PostgreSQL, Redis, ClickHouse, and Docker.",
      publishedAt: new Date("2026-03-15T10:00:00Z"),
    },
    {
      slug: "careertiger-clickhouse-telemetry-pipeline",
      title: "Redis-to-ClickHouse Activity & Analytics Pipeline",
      category: "Backend & API",
      summary:
        "High-throughput Redis-buffered activity tracking and batch ingestion pipeline into ClickHouse, offloading PostgreSQL writes by 85% and accelerating complex analytics from 8s+ to under 120ms.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>High-frequency user activity events and multi-tenant placement analytics queries directly against PostgreSQL created heavy write pressure and caused dashboard queries to exceed 8 seconds.</p>
        <h2>02 // Architecture &amp; Data Flow</h2>
        <p>Decoupled transactional writes from analytical storage by buffering incoming activity events in Redis and flushing structured batches into ClickHouse via background workers running inside the Dockerized Laravel Octane / FrankenPHP stack.</p>
        <h2>03 // Execution &amp; Results</h2>
        <p>Offloaded high-volume event ingestion from the primary relational database, reducing PostgreSQL write load by 85% while lowering complex institutional analytics queries from over 8 seconds to under 120 ms.</p>
      `,
      techStack: [
        "PHP",
        "Laravel",
        "Redis",
        "ClickHouse",
        "PostgreSQL",
        "Docker Compose",
      ],
      metrics: "8s → <120ms Queries · -85% Write Load",
      featured: true,
      status: "PUBLISHED",
      order: 2,
      liveUrl: null,
      repoUrl: null,
      seoTitle:
        "Redis-to-ClickHouse Activity & Analytics Pipeline — Backend Case Study",
      seoDescription:
        "Redis-buffered batch ingestion pipeline into ClickHouse cutting PostgreSQL write load by 85% and analytics query latency below 120ms.",
      publishedAt: new Date("2026-04-10T10:00:00Z"),
    },
    {
      slug: "loginify-authentication-system",
      title: "Loginify — Secure User Authentication & Session System",
      category: "Backend & API",
      summary:
        "Full-stack authentication and authorization platform with HttpOnly JWT cookies, role-based access control (RBAC), email verification, and device-level session tracking.",
      content: `
        <h2>01 // Problem Statement</h2>
        <p>Modern web applications require strict session security, token revocation granularity across devices, and role-based access control without exposing tokens to client-side XSS vectors.</p>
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
      order: 3,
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
      order: 4,
      liveUrl: "https://tour-and-travel-71ur.vercel.app/",
      repoUrl: "https://github.com/rahultanwar007",
      seoTitle: "Valley Vibes — Tour & Travel Platform Case Study",
      seoDescription:
        "Scalable tour and travel platform built with Next.js, Tailwind CSS, shadcn/ui, markdown blogs, and Cloudinary media management.",
      publishedAt: new Date("2025-05-15T10:00:00Z"),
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
      role: "Software Engineer",
      company: "ZSapiens Softech Private Limited",
      location: "Solan, Himachal Pradesh",
      period: "Oct 2025 — Present",
      description:
        "Contributing to full-stack application development, feature implementation, and integration work across backend services, frontend interfaces, and data infrastructure.",
      achievements: [
        "Architected CareerTiger workflows including an ATS resume builder & analyzer with deterministic scoring, keyword extraction, and SHA-256 result caching.",
        "Implemented AI mock interview preparation with queued processing, output validation, local Ollama inference, and cloud API fallback.",
        "Built Redis-buffered activity tracking with batch ClickHouse ingestion, reducing PostgreSQL write load by 85% and cutting analytics query time from >8s to <120ms.",
        "Integrated 6 ATS platforms, Moodle LMS REST APIs (SSO, enrollment, certificates), Razorpay payments, Microsoft Graph, and Google Calendar APIs.",
        "Containerized multi-service environment with Docker Compose across Laravel Octane, FrankenPHP, PostgreSQL, Redis, ClickHouse, and Moodle.",
      ],
      skills: [
        "Laravel",
        "React",
        "Inertia.js",
        "PostgreSQL",
        "Redis",
        "ClickHouse",
        "Docker",
      ],
      order: 1,
    },
    {
      role: "B.Tech in Computer Science & Engineering (AI & ML)",
      company: "Shoolini University",
      location: "Solan, Himachal Pradesh",
      period: "2021 — 2025",
      description:
        "Graduated with 8.0 CGPA specializing in Artificial Intelligence, Machine Learning, Data Structures & Algorithms, and Full-Stack Web Development.",
      achievements: [
        "Solved 150+ Data Structures and Algorithms problems on GeeksforGeeks and built production full-stack applications (Loginify & Valley Vibes).",
        "Earned IBM Design Thinking Certificate and Sprint Participation Certificate.",
        "Volunteered at the International Conference on Applied Artificial Intelligence, supporting event operations and coordination.",
      ],
      skills: [
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Node.js",
        "SQL",
        "DSA",
      ],
      order: 2,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log(`✅ ${experiences.length} experiences seeded`);

  // 7. Endorsement Highlight
  const testimonials = [
    {
      clientName: "Engineering Team",
      clientRole: "Enterprise Platform Architecture",
      company: "ZSapiens Softech Pvt. Ltd.",
      content:
        "Rahul consistently delivers complex end-to-end systems—from cutting our PostgreSQL analytics load by 85% with Redis and ClickHouse to integrating Moodle LMS, ATS pipelines, and local/cloud AI interview workflows.",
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
      slug: "redis-buffered-clickhouse-analytics-pipeline",
      title:
        "Cutting PostgreSQL Write Load by 85% with Redis-Buffered ClickHouse Ingestion",
      excerpt:
        "How decoupling high-frequency activity tracking through Redis queues and batch ClickHouse inserts reduced complex analytics query time from 8+ seconds to under 120 ms.",
      contentHtml: `
        <h2>The Transactional Write Bottleneck</h2>
        <p>Writing every user activity event directly into PostgreSQL creates lock contention and index bloat as multi-tenant traffic grows. Running analytical aggregations over those same OLTP tables quickly pushes reporting queries past 8 seconds.</p>
        <h2>Buffering in Redis, Querying in ClickHouse</h2>
        <p>By pushing lightweight activity payloads into Redis and draining them in scheduled batches into ClickHouse via background workers, PostgreSQL stays focused on consistent relational state while columnar scans complete in milliseconds.</p>
        <pre><code class="language-php">// Buffer activity event in Redis for asynchronous batch flush
Redis::rpush('telemetry:activity_buffer', json_encode([
    'tenant_id' => $tenantId,
    'user_id'   => $userId,
    'event'     => $eventName,
    'occurred_at' => now()->toIso8601String(),
]));</code></pre>
        <h2>Measured Impact</h2>
        <p>This architecture reduced PostgreSQL write load by 85% and brought institutional analytics queries down from over 8 seconds to under 120 ms.</p>
      `,
      readingTime: "4 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle:
        "Cutting PostgreSQL Write Load by 85% with Redis & ClickHouse",
      seoDescription:
        "How Redis-buffered batch ingestion into ClickHouse reduced PostgreSQL write load by 85% and analytics latency from >8s to <120ms.",
      publishedAt: new Date("2026-10-15T10:00:00Z"),
      tags: ["Architecture", "Performance"],
    },
    {
      slug: "hybrid-ai-interview-workflows-ollama-cloud-fallback",
      title:
        "Building Resilient AI Interview Workflows with Queued Processing & Ollama Fallback",
      excerpt:
        "Designing context-aware mock interview preparation combining queued workers, schema validation, local Ollama inference, and automatic cloud API fallback.",
      contentHtml: `
        <h2>Why Synchronous LLM Calls Fail in Production</h2>
        <p>Generating structured mock interview evaluations grounded in candidate resumes and job descriptions involves variable inference latency and occasional provider failures. Running inference inline inside web requests hurts UX and ties up PHP/Node workers.</p>
        <h2>Queued Workers with Local + Cloud Inference</h2>
        <p>Moving interview evaluation into background queues enables deterministic retries, strict schema validation on model outputs, cost-effective local inference via Ollama, and seamless cloud API fallback when local capacity peaks.</p>
        <pre><code class="language-ts">const result = await generateWithFallback({
  primary: "ollama",
  fallback: "cloud-llm",
  context: { resumeKeywords, jobDescription },
  validateOutput: interviewFeedbackSchema.parse,
});</code></pre>
      `,
      readingTime: "4 min read",
      status: "PUBLISHED",
      views: 0,
      likes: 0,
      seoTitle:
        "Resilient AI Interview Workflows with Queues & Ollama Fallback",
      seoDescription:
        "Engineering queued AI interview workflows using candidate and job context, output validation, local Ollama inference, and cloud API fallback.",
      publishedAt: new Date("2026-10-28T10:00:00Z"),
      tags: ["Architecture", "Distributed Systems"],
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
        <h2>Database Integrity with Prisma</h2>
        <p>Using Prisma with PostgreSQL provides end-to-end type safety, reliable migrations, and declarative schema management.</p>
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
