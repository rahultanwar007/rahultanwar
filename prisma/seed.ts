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
      heroTitle: "Building High-Performance Web Apps & Startup MVPs",
      heroSubtitle:
        "Full-stack engineer specializing in Next.js, TypeScript, PostgreSQL, and scalable cloud architectures.",
      availableForWork: true,
      availabilityText: "Available for new projects",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      defaultSeoTitle: "Rahul Tanwar | Software Engineer & Freelance Developer",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Software Engineer with production experience in Next.js, React, Node.js, and cloud architectures.",
    },
    create: {
      id: "singleton",
      heroTitle: "Building High-Performance Web Apps & Startup MVPs",
      heroSubtitle:
        "Full-stack engineer specializing in Next.js, TypeScript, PostgreSQL, and scalable cloud architectures.",
      availableForWork: true,
      availabilityText: "Available for new projects",
      email: "tanwar.rahul95@gmail.com",
      githubUrl: "https://github.com/rahultanwar",
      linkedinUrl: "https://linkedin.com/in/rahultanwar",
      defaultSeoTitle: "Rahul Tanwar | Software Engineer & Freelance Developer",
      defaultSeoDescription:
        "Portfolio of Rahul Tanwar — Software Engineer with production experience in Next.js, React, Node.js, and cloud architectures.",
    },
  });
  console.log("✅ Site settings seeded");

  // 3. Services
  const services = [
    {
      slug: "custom-full-stack-web-apps",
      title: "Custom Full-Stack Web Apps",
      description:
        "Building scalable, secure web applications from the ground up using Next.js, React, Node.js, and modern databases tailored to your business needs.",
      icon: "Code2",
      features: [
        "End-to-end architecture design",
        "Robust database schemas & migrations",
        "Authentication & role authorization",
        "Clean, maintainable TypeScript code",
      ],
      order: 1,
    },
    {
      slug: "startup-mvp",
      title: "Startup MVP in 2–4 Weeks",
      description:
        "Fast-turnaround development to get your product in front of real users quickly without sacrificing clean architecture or maintainability.",
      icon: "Zap",
      features: [
        "Rapid prototyping & sprint execution",
        "Core feature focus & scope pruning",
        "Stripe payment & billing integration",
        "Immediate Vercel or VPS deployment",
      ],
      order: 2,
    },
    {
      slug: "frontend-ui-ux-development",
      title: "Frontend UI/UX Development",
      description:
        "Translating Figma or wireframe designs into pixel-perfect, accessible, mobile-first, and ultra-fast web pages using modern Tailwind CSS.",
      icon: "Laptop",
      features: [
        "Pixel-perfect Figma to React/Next.js",
        "Mobile-responsive & touch-friendly",
        "Accessible (WCAG compliant) components",
        "95+ Lighthouse performance scores",
      ],
      order: 3,
    },
    {
      slug: "api-development-integrations",
      title: "API Development & Integrations",
      description:
        "Robust REST APIs, secure user authentication, payment processing (Stripe/PayPal), and seamless third-party service connections.",
      icon: "Server",
      features: [
        "RESTful API design with OpenAPI spec",
        "Webhook ingestion & error resilience",
        "Third-party SDK & AI model integration",
        "Rate limiting & Redis caching layer",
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
    // Frontend Engineering
    { category: "Frontend Engineering", name: "React.js", level: 90, order: 1 },
    { category: "Frontend Engineering", name: "Next.js (App Router)", level: 92, order: 2 },
    { category: "Frontend Engineering", name: "TypeScript", level: 88, order: 3 },
    { category: "Frontend Engineering", name: "JavaScript (ES6+)", level: 90, order: 4 },
    { category: "Frontend Engineering", name: "Tailwind CSS", level: 95, order: 5 },
    { category: "Frontend Engineering", name: "HTML5 / Semantic Web", level: 95, order: 6 },
    { category: "Frontend Engineering", name: "CSS Modules / Responsive UI", level: 90, order: 7 },
    { category: "Frontend Engineering", name: "State Management (Redux/Zustand)", level: 85, order: 8 },

    // Backend & APIs
    { category: "Backend & APIs", name: "Node.js", level: 88, order: 1 },
    { category: "Backend & APIs", name: "Express.js", level: 88, order: 2 },
    { category: "Backend & APIs", name: "RESTful API Design", level: 92, order: 3 },
    { category: "Backend & APIs", name: "Server Actions / API Routes", level: 90, order: 4 },
    { category: "Backend & APIs", name: "JWT & Session Authentication", level: 88, order: 5 },
    { category: "Backend & APIs", name: "Third-party API Integrations", level: 90, order: 6 },
    { category: "Backend & APIs", name: "Webhook Handling", level: 85, order: 7 },
    { category: "Backend & APIs", name: "Payment Integrations (Stripe)", level: 82, order: 8 },

    // Databases & ORM
    { category: "Databases & ORM", name: "PostgreSQL", level: 86, order: 1 },
    { category: "Databases & ORM", name: "MongoDB", level: 84, order: 2 },
    { category: "Databases & ORM", name: "Prisma ORM", level: 90, order: 3 },
    { category: "Databases & ORM", name: "Mongoose", level: 82, order: 4 },
    { category: "Databases & ORM", name: "Schema Architecture", level: 85, order: 5 },
    { category: "Databases & ORM", name: "Database Indexing & Queries", level: 82, order: 6 },

    // Tools & Workflow
    { category: "Tools & Workflow", name: "Git & GitHub Version Control", level: 92, order: 1 },
    { category: "Tools & Workflow", name: "Vercel Deployment", level: 92, order: 2 },
    { category: "Tools & Workflow", name: "Postman / API Testing", level: 88, order: 3 },
    { category: "Tools & Workflow", name: "VS Code / Turbopack", level: 90, order: 4 },
    { category: "Tools & Workflow", name: "Docker Basics", level: 78, order: 5 },
    { category: "Tools & Workflow", name: "Agile / Sprint Planning", level: 85, order: 6 },
  ];

  await prisma.skill.deleteMany({});
  for (const skill of skillsData) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`✅ ${skillsData.length} skills seeded`);

  // 5. Projects
  const projectsData = [
    {
      slug: "flowmetrics-saas-analytics",
      title: "FlowMetrics — SaaS Analytics Platform",
      category: "Full Stack",
      summary:
        "A full-stack performance and user analytics dashboard built for early-stage SaaS companies with real-time charting, event tracking, and team workspaces.",
      content:
        "## Overview\n\nFlowMetrics delivers lightweight, privacy-conscious event tracking and real-time visualization for emerging SaaS products.\n\n### Tech Stack\n- Next.js 16 (App Router, Cache Components)\n- PostgreSQL + Prisma\n- Redis Cache\n- Recharts & Tailwind CSS",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
      metrics: "Sub-100ms API response",
      featured: true,
      status: "PUBLISHED",
      order: 1,
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rahultanwar",
      publishedAt: new Date("2025-01-15"),
    },
    {
      slug: "zenith-commerce",
      title: "Zenith Commerce — Modern Headless Store",
      category: "Frontend",
      summary:
        "High-converting e-commerce storefront featuring instant search, dynamic cart drawer, Stripe checkout integration, and 99+ mobile performance score.",
      content:
        "## Overview\n\nZenith Commerce is an optimized headless shopping experience with instant client-side transitions and seamless checkout.",
      techStack: ["React", "Next.js", "Tailwind CSS", "Stripe API", "Zustand"],
      metrics: "99+ Lighthouse Score",
      featured: true,
      status: "PUBLISHED",
      order: 2,
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rahultanwar",
      publishedAt: new Date("2025-02-10"),
    },
    {
      slug: "taskpulse-sprint-manager",
      title: "TaskPulse — Collaborative Sprint Manager",
      category: "Full Stack",
      summary:
        "Real-time project tracking tool with drag-and-drop Kanban boards, role-based access control, activity feeds, and automated email notifications.",
      content:
        "## Overview\n\nTaskPulse empowers agile teams with instant state updates, intuitive sprint retrospectives, and notification pipelines.",
      techStack: ["Next.js", "Node.js", "Express", "MongoDB", "WebSockets"],
      metrics: "Real-time sync",
      featured: false,
      status: "PUBLISHED",
      order: 3,
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rahultanwar",
      publishedAt: new Date("2025-03-01"),
    },
    {
      slug: "devdocs-ai-assistant",
      title: "DevDocs AI — Documentation Search Assistant",
      category: "API & Tools",
      summary:
        "Developer utility that indexes technical documentation and provides smart semantic search and interactive code snippets with syntax highlighting.",
      content:
        "## Overview\n\nDevDocs AI simplifies traversing complex documentation sites through embedding search and code generation snippets.",
      techStack: ["TypeScript", "Next.js", "OpenAI API", "Tailwind CSS"],
      metrics: "1,200+ queries indexed",
      featured: false,
      status: "PUBLISHED",
      order: 4,
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/rahultanwar",
      publishedAt: new Date("2025-03-20"),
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

  // 6. Experience Timeline
  const experiences = [
    {
      role: "Freelance Full-Stack Developer",
      company: "Self-Employed • Remote / Global Clients",
      period: "2025 – Present",
      description:
        "Architecting, developing, and shipping custom web solutions, SaaS MVPs, and responsive frontends for startups and businesses. Handling the entire project lifecycle from specification to deployment and maintenance.",
      achievements: [
        "Shipped 5+ client web applications with 100% on-time milestone delivery",
        "Built responsive interfaces with average 95+ Google Lighthouse scores",
        "Integrated payment gateways, authentication layers, and automated email pipelines",
      ],
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs", "Vercel"],
      order: 1,
    },
    {
      role: "Software Engineer",
      company: "Software Engineering & Product Development",
      period: "1 Year Experience",
      description:
        "Collaborated with cross-functional engineering teams to build production features, refactor legacy code, integrate backend APIs, and implement responsive UI components. Maintained high code quality via code reviews, Git branching strategies, and unit tests.",
      achievements: [
        "Implemented high-volume REST endpoints with robust validation and error handling",
        "Reduced page load time by 30% through image optimization and bundle size reduction",
        "Authored comprehensive integration and unit tests for critical business logic",
      ],
      skills: ["JavaScript", "React", "Node.js", "Git", "SQL", "Agile/Scrum"],
      order: 2,
    },
    {
      role: "Bachelor of Technology / Computer Science",
      company: "Academic Background",
      period: "Graduated",
      description:
        "Strong foundation in Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, and Web Technologies.",
      achievements: [
        "Top-tier coursework in Distributed Systems, Database Systems, and Network Architecture",
        "Engineered multiple capstone web projects using modern JavaScript stacks",
      ],
      skills: ["Data Structures", "Algorithms", "DBMS", "Computer Networks", "Software Engineering"],
      order: 3,
    },
  ];

  await prisma.experience.deleteMany({});
  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log(`✅ ${experiences.length} experiences seeded`);

  // 7. Testimonials
  const testimonials = [
    {
      clientName: "Alex Morgan",
      clientRole: "Founder",
      company: "SaaS Launchpad",
      content:
        "Rahul built our MVP ahead of schedule with remarkable code quality. His proactive communication and grasp of Next.js made working together a breeze.",
      rating: 5,
      order: 1,
    },
    {
      clientName: "Priya Sharma",
      clientRole: "Tech Lead & Former Colleague",
      company: "Engineering Team",
      content:
        "Despite having 1 year of professional experience, Rahul writes code with the care and structure of a senior engineer. Clean, modular, and fast.",
      rating: 5,
      order: 2,
    },
    {
      clientName: "David Chen",
      clientRole: "Product Manager",
      company: "E-Commerce Brand",
      content:
        "Transformed our Figma designs into a blazing fast, pixel-perfect web application. Highly recommended for any startup needing quality freelance dev work.",
      rating: 5,
      order: 3,
    },
  ];

  await prisma.testimonial.deleteMany({});
  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }
  console.log(`✅ ${testimonials.length} testimonials seeded`);

  // 8. Sample Blog Post & Tags
  const tagWebDev = await prisma.tag.upsert({
    where: { slug: "web-development" },
    update: { name: "Web Development" },
    create: { slug: "web-development", name: "Web Development" },
  });

  const tagNextjs = await prisma.tag.upsert({
    where: { slug: "nextjs" },
    update: { name: "Next.js" },
    create: { slug: "nextjs", name: "Next.js" },
  });

  const postSlug = "building-production-ready-web-applications-with-nextjs";
  const post = await prisma.post.upsert({
    where: { slug: postSlug },
    update: {
      title: "Building Production-Ready Web Applications with Next.js",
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
      readingTime: "4 min read",
      status: "PUBLISHED",
      publishedAt: new Date(),
    },
    create: {
      slug: postSlug,
      title: "Building Production-Ready Web Applications with Next.js",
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
      readingTime: "4 min read",
      status: "PUBLISHED",
      publishedAt: new Date(),
    },
  });

  await prisma.postTag.deleteMany({ where: { postId: post.id } });
  await prisma.postTag.createMany({
    data: [
      { postId: post.id, tagId: tagWebDev.id },
      { postId: post.id, tagId: tagNextjs.id },
    ],
  });
  console.log("✅ Initial blog post and tags seeded");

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

