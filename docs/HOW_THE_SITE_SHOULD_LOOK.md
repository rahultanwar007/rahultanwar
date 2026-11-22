<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alex Mercer — Responsive Full-Stack Portfolio & Headless Admin CMS</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          colors: {
            obsidian: {
              950: '#09090B',
              900: '#111114',
              850: '#16161A',
              800: '#1C1C21',
            }
          }
        }
      }
    };
  </script>
</head>
<body class="min-h-screen flex flex-col font-sans antialiased bg-[#050507] bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.14),transparent_55%),radial-gradient(circle_at_85%_90%,rgba(16,185,129,0.10),transparent_45%),linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:100%_100%,100%_100%,32px_32px,32px_32px] selection:bg-indigo-500 selection:text-white">

  <!-- ======================================================================= -->
  <!-- TOP STUDIO CONTROL BAR (Viewport Switcher + Mode + Theme + Route Pill)  -->
  <!-- ======================================================================= -->
  <div class="sticky top-0 z-50 w-full bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 px-3 sm:px-6 py-2.5">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">

      <!-- Left: Viewport Switcher (Desktop / Mobile / Auto) -->
      <div class="flex items-center gap-2">
        <div class="inline-flex items-center p-0.5 rounded-xl bg-zinc-900 border border-white/10">
          <button id="btn-vp-desktop" onclick="setViewport('desktop')" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1.5 bg-indigo-600 text-white shadow-sm">
            <i data-lucide="monitor" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Desktop</span>
          </button>
          <button id="btn-vp-mobile" onclick="setViewport('mobile')" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1.5 text-zinc-400 hover:text-white">
            <i data-lucide="smartphone" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Mobile (390px)</span>
          </button>
          <button id="btn-vp-auto" onclick="setViewport('auto')" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1.5 text-zinc-400 hover:text-white">
            <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
            <span class="hidden md:inline">Auto</span>
          </button>
        </div>

        <!-- Mode Switcher (Public vs Admin CMS) -->
        <div class="inline-flex items-center p-0.5 rounded-xl bg-zinc-900 border border-white/10">
          <button id="btn-mode-public" onclick="switchMode('public')" class="px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all bg-white text-zinc-950 shadow-sm">
            Public Portfolio
          </button>
          <button id="btn-mode-admin" onclick="switchMode('admin')" class="px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all text-zinc-400 hover:text-white flex items-center gap-1.5">
            <span>Admin CMS</span>
            <span id="studio-unread-dot" class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>
        </div>
      </div>

      <!-- Right: Live Route Inspector & Theme Toggle -->
      <div class="flex items-center gap-2 ml-auto sm:ml-0">
        <div class="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-white/10 text-[11px] font-mono text-zinc-400">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="text-zinc-500">ROUTE:</span>
          <span id="active-route-pill" class="text-indigo-300 font-semibold">/</span>
          <span class="text-zinc-600">|</span>
          <span id="viewport-telemetry" class="text-zinc-400">1280px+ Desktop</span>
        </div>

        <button onclick="toggleTheme()" id="btn-theme-toggle" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-200 text-xs font-medium transition active:scale-95" title="Toggle Obsidian / Studio Light">
          <span id="theme-icon">☾</span>
          <span id="theme-label" class="font-mono text-[11px]">Obsidian</span>
        </button>
      </div>
    </div>
  </div>

  <!-- ======================================================================= -->
  <!-- MAIN ADAPTIVE STAGE (Full Desktop Bleed OR 390px iPhone 15 Pro Frame)   -->
  <!-- ======================================================================= -->
  <div id="stage-wrapper" class="flex-1 flex flex-col w-full transition-all duration-300">
    <!-- Rendered dynamically -->
  </div>

  <!-- FLOATING TOAST NOTIFICATION -->
  <div id="global-toast" class="pointer-events-none opacity-0 translate-y-2 transition-all duration-200 fixed bottom-6 right-6 z-50 flex justify-center">
    <div class="bg-zinc-900/95 dark:bg-zinc-800/95 backdrop-blur-md text-white text-xs font-medium px-4 py-3 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-2.5 max-w-sm">
      <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse"></span>
      <span id="global-toast-text">Action completed</span>
    </div>
  </div>

  <script>
    // =========================================================================
    // REUSABLE TAILWIND DESIGN TOKENS (100% Utility Classes)
    // =========================================================================
    const TW = {
      card: 'bg-white dark:bg-gradient-to-b dark:from-zinc-900/95 dark:to-obsidian-900/95 border border-zinc-200/85 dark:border-white/[0.08] shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]',
      cardInteractive: 'bg-white dark:bg-gradient-to-b dark:from-zinc-900/95 dark:to-obsidian-900/95 border border-zinc-200/85 dark:border-white/[0.08] shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:border-indigo-500/45 dark:hover:border-indigo-500/45 hover:-translate-y-0.5 transition-all duration-200',
      scrollArea: 'flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      pillStrip: 'flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      input: 'w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500 transition-colors'
    };

    // =========================================================================
    // REACTIVE APPLICATION STATE (Shared Database for Public + Admin CMS)
    // =========================================================================
    const state = {
      viewport: 'desktop', // 'desktop' | 'mobile' | 'auto'
      theme: 'dark',       // 'dark' | 'light'
      mode: 'public',      // 'public' | 'admin'
      publicRoute: '/',
      activeSlug: null,
      drawerOpen: false,
      projectCategory: 'All Projects',
      blogTag: 'All',
      blogSearch: '',
      testimonialIdx: 0,
      galleryIdx: 0,
      readProgress: 0,
      showJsonLd: false,
      likedPosts: {},
      heartAnimating: null,
      openFaqIdx: 0,
      contactPresetType: 'Startup MVP Sprint',

      // Admin CMS State
      adminLoggedIn: true,
      adminTab: 'overview',
      adminSubView: null,
      editingItemId: null,
      adminContentTab: 'services',
      inquiryFilter: 'ALL',
      subscriberSearch: '',

      // Site Settings (Synchronized live across Public & Admin)
      settings: {
        available: true,
        availabilityText: 'Available for Q4/Q1 Engineering',
        heroHeadline: 'Architecting resilient web platforms & applied AI.',
        heroSubtitle: 'Staff-level full-stack engineer crafting sub-50ms distributed APIs, Next.js products, and high-craft interfaces for ambitious teams.',
        contactEmail: 'alex@mercer.dev',
        githubUrl: 'https://github.com/alexmercer',
        linkedinUrl: 'https://linkedin.com/in/alexmercer',
        seoTitle: 'Alex Mercer — Full-Stack Software Engineer',
        seoDescription: 'Portfolio, engineering blog, and distributed systems case studies by Alex Mercer.',
        resumeFile: 'Alex_Mercer_Staff_CV_2026.pdf',
        resumeDownloads: 418
      },

      // Projects Portfolio
      projects: [
        {
          id: 'p1',
          slug: 'pulsedb-analytics-engine',
          title: 'PulseDB Telemetry Engine',
          category: 'Backend & API',
          metric: '-62% P99 Latency',
          secondaryMetric: '48k events/sec',
          featured: true,
          status: 'PUBLISHED',
          accent: 'emerald',
          summary: 'High-throughput event ingestion pipeline & real-time aggregation API sustaining 48k events/sec with 24ms p99 latency.',
          tech: ['TypeScript', 'Node.js', 'ClickHouse', 'Redis'],
          liveUrl: 'https://pulsedb.mercer.dev',
          repoUrl: 'https://github.com/alexmercer/pulsedb',
          problem: 'Monolithic PostgreSQL reporting queries suffered severe lock contention and 1.4s timeouts during customer traffic bursts.',
          architecture: 'Engineered an asynchronous Kafka-to-ClickHouse ingestion pipeline paired with Redis sliding-window rollups and zero-downtime schema migrations.',
          execution: 'Implemented idempotent batch consumers, backpressure circuit breakers, and typed tRPC query builders with edge caching.',
          outcome: 'Slashed p99 dashboard latency from 1.4s to 24ms while reducing monthly AWS compute spend by 38%.'
        },
        {
          id: 'p2',
          slug: 'synthflow-ai-copilot',
          title: 'SynthFlow Legal RAG Studio',
          category: 'AI & ML',
          metric: '+340% Throughput',
          secondaryMetric: '98.4% Citation Acc.',
          featured: true,
          status: 'PUBLISHED',
          accent: 'indigo',
          summary: 'Citation-grounded contract analysis workspace with hybrid vector+BM25 retrieval, streaming diffs, and SOC2 audit trails.',
          tech: ['Next.js', 'Python', 'pgvector', 'AI SDK'],
          liveUrl: 'https://synthflow.mercer.dev',
          repoUrl: 'https://github.com/alexmercer/synthflow',
          problem: 'Enterprise legal teams spent 6+ hours manually cross-checking vendor MSAs against internal compliance playbooks.',
          architecture: 'Built hybrid semantic + lexical retrieval over pgvector with deterministic clause bounding-box citations and streaming RSC.',
          execution: 'Created an automated golden-dataset evaluation harness measuring Recall@5 and faithfulness on every prompt revision.',
          outcome: 'Adopted by 22 enterprise teams; compressed first-pass contract review time from 6 hours to 65 minutes.'
        },
        {
          id: 'p3',
          slug: 'ledgerly-metered-billing',
          title: 'Ledgerly Usage Billing OS',
          category: 'Full-Stack',
          metric: '$2.4M ARR Processed',
          secondaryMetric: '99.99% Webhook SLA',
          featured: true,
          status: 'PUBLISHED',
          accent: 'cyan',
          summary: 'Multi-tenant metered billing & entitlements platform with double-entry ledgers, Stripe webhooks, and instant PDF invoicing.',
          tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe'],
          liveUrl: 'https://ledgerly.mercer.dev',
          repoUrl: 'https://github.com/alexmercer/ledgerly',
          problem: 'API-first startups struggled to reconcile seat-based subscriptions with real-time token and compute usage metering.',
          architecture: 'Designed an append-only double-entry ledger schema with idempotent Stripe webhook processors and edge-cached entitlement checks.',
          execution: 'Built real-time usage burn alerts, role-based team permissions, and automated tax-compliant invoice generation.',
          outcome: 'Zero billing discrepancies across 180k+ monthly invoices with sub-12ms entitlement verification.'
        },
        {
          id: 'p4',
          slug: 'edgeguard-shield-proxy',
          title: 'EdgeGuard Distributed Shield',
          category: 'Backend & API',
          metric: '< 1.1ms Overhead',
          secondaryMetric: '300+ Edge PoPs',
          featured: true,
          status: 'PUBLISHED',
          accent: 'amber',
          summary: 'Zero-dependency sliding-window rate limiter & bot telemetry middleware engineered for global edge runtimes.',
          tech: ['TypeScript', 'Cloudflare Workers', 'Upstash'],
          liveUrl: 'https://edgeguard.mercer.dev',
          repoUrl: 'https://github.com/alexmercer/edgeguard',
          problem: 'Public auth and inquiry endpoints faced credential stuffing bursts that exhausted origin connection pools.',
          architecture: 'Authored an atomic Lua sliding-window rate limiter replicated across 300+ global edge PoPs.',
          execution: 'Packaged as a 2.8KB typed middleware with structured telemetry headers and automatic burst mitigation.',
          outcome: 'Neutralized 99.6% of automated abuse traffic at the edge before hitting origin servers.'
        }
      ],

      // Engineering Blog Posts
      posts: [
        {
          id: 'b1',
          slug: 'zero-downtime-postgres-migrations',
          title: 'Zero-Downtime PostgreSQL Migrations at Scale',
          date: 'Nov 14, 2026',
          readingTime: '6 min read',
          status: 'PUBLISHED',
          views: 3420,
          likes: 184,
          tags: ['Architecture', 'Distributed Systems'],
          excerpt: 'How to add constraints, backfill tens of millions of rows, and swap columns without acquiring ACCESS EXCLUSIVE locks.',
          seoTitle: 'Zero-Downtime PostgreSQL Migrations Guide',
          seoDesc: 'Step-by-step expand-and-contract PostgreSQL migration pattern for high-throughput tables.',
          content: `Running a naive ALTER TABLE command on a high-throughput production table acquires an ACCESS EXCLUSIVE lock—blocking every incoming read and write until completion.\n\nInstead, evolve schemas safely using the three-phase Expand, Dual-Write & Backfill, and Contract pattern so zero requests ever stall.`,
          codeSnippet: `-- Phase 1: Add constraint without blocking writes\nALTER TABLE inquiries\nADD CONSTRAINT chk_budget_positive\nCHECK (budget_cents >= 0) NOT VALID;\n\n-- Phase 2: Validate concurrently via ShareUpdateExclusiveLock\nALTER TABLE inquiries VALIDATE CONSTRAINT chk_budget_positive;`
        },
        {
          id: 'b2',
          slug: 'nextjs-surgical-cache-tags',
          title: 'Surgical CMS Revalidation with Next.js Cache Tags',
          date: 'Oct 30, 2026',
          readingTime: '5 min read',
          status: 'PUBLISHED',
          views: 2590,
          likes: 139,
          tags: ['Next.js', 'Performance'],
          excerpt: 'Why entity-scoped cache tags outperform full-site rebuilds for database-driven portfolios and headless CMS platforms.',
          seoTitle: 'Surgical Cache Tags in Next.js',
          seoDesc: 'Entity-scoped cache invalidation patterns for Next.js App Router CMS architectures.',
          content: `Static generation delivers sub-30ms TTFB, while dynamic SSR guarantees real-time accuracy. Entity-scoped cache tagging merges both paradigms cleanly.\n\nWhen an administrator updates a project or toggles availability in the CMS, surgical tag invalidation purges only affected routes in under 15ms.`,
          codeSnippet: `export async function saveProject(id: string, payload: ProjectDTO) {\n  const updated = await db.project.update({ where: { id }, data: payload });\n  revalidateTag('projects-list');\n  revalidateTag(\`project:\${updated.slug}\`);\n  return updated;\n}`
        },
        {
          id: 'b3',
          slug: 'rag-faithfulness-evaluation-harnesses',
          title: 'Evaluating Production RAG Beyond Cosine Similarity',
          date: 'Oct 11, 2026',
          readingTime: '8 min read',
          status: 'PUBLISHED',
          views: 4180,
          likes: 267,
          tags: ['Architecture', 'Performance'],
          excerpt: 'Building deterministic Recall@5 and citation faithfulness pipelines to catch retrieval regressions before deployment.',
          seoTitle: 'Production RAG Evaluation Pipelines',
          seoDesc: 'Deterministic evaluation harnesses for hybrid vector and BM25 retrieval pipelines.',
          content: `Most LLM retrieval prototypes degrade silently in production due to chunk boundary drift and lexical mismatch on domain acronyms.\n\nCombining Reciprocal Rank Fusion (BM25 + dense embeddings) with automated citation verification keeps hallucination rates below 1.5%.`,
          codeSnippet: `const evalReport = await runEvalSuite({\n  dataset: 'legal-msa-golden-v4',\n  metrics: ['recall@5', 'citationFaithfulness', 'p95LatencyMs'],\n  threshold: { citationFaithfulness: 0.98 }\n});`
        },
        {
          id: 'b4',
          slug: 'sliding-window-edge-rate-limiting',
          title: 'Sliding-Window Rate Limiting Without Dependency Bloat',
          date: 'Nov 20, 2026',
          readingTime: '4 min read',
          status: 'DRAFT',
          views: 0,
          likes: 0,
          tags: ['Next.js', 'Distributed Systems'],
          excerpt: 'Protecting public inquiry forms, newsletter signups, and optimistic like endpoints with bounded memory buckets.',
          seoTitle: 'Sliding-Window Edge Rate Limiting',
          seoDesc: 'Bounded sliding-window rate limiting middleware for Next.js Server Actions.',
          content: `Unprotected public Server Actions attract automated spam bots within hours of launch.\n\nA deterministic sliding-window IP counter keeps memory strictly bounded while returning standards-compliant Retry-After headers.`,
          codeSnippet: `const allowed = await slidingWindow.check(clientIp, { max: 5, window: '1m' });\nif (!allowed) return NextResponse.json({ error: 'Rate limited' }, { status: 429 });`
        }
      ],

      // Core Services
      services: [
        {
          id: 's1',
          num: '01',
          title: 'Full-Stack Web Platforms',
          sprint: '3–6 Weeks',
          desc: 'End-to-end Next.js & TypeScript applications engineered for sub-50ms responsiveness, SEO, and clean maintainability.',
          badges: ['Next.js', 'TypeScript', 'PostgreSQL']
        },
        {
          id: 's2',
          num: '02',
          title: 'Distributed APIs & Data Systems',
          sprint: '2–4 Weeks',
          desc: 'High-throughput REST/RPC APIs, idempotent billing webhooks, background queues, and query latency optimization.',
          badges: ['Node.js', 'Redis', 'System Design']
        },
        {
          id: 's3',
          num: '03',
          title: 'Applied AI & RAG Engineering',
          sprint: '2–5 Weeks',
          desc: 'Citation-grounded vector search, streaming AI copilots, structured tool calling, and automated evaluation suites.',
          badges: ['pgvector', 'AI SDK', 'Eval Pipelines']
        }
      ],

      // Technical Stack Matrix with Proficiency
      skills: [
        { id: 'sk1', category: 'Frontend', name: 'Next.js / React', pct: 98 },
        { id: 'sk2', category: 'Frontend', name: 'TypeScript', pct: 97 },
        { id: 'sk3', category: 'Frontend', name: 'Tailwind / Design Systems', pct: 95 },
        { id: 'sk4', category: 'Backend & APIs', name: 'Node.js / Go', pct: 95 },
        { id: 'sk5', category: 'Backend & APIs', name: 'PostgreSQL / Prisma', pct: 96 },
        { id: 'sk6', category: 'Backend & APIs', name: 'Redis / Kafka', pct: 90 },
        { id: 'sk7', category: 'Cloud & DevOps', name: 'AWS / Docker / CI', pct: 91 },
        { id: 'sk8', category: 'Cloud & DevOps', name: 'OpenAI / pgvector', pct: 93 }
      ],

      // Career Experience Timeline
      experiences: [
        {
          id: 'e1',
          role: 'Staff Full-Stack Engineer',
          company: 'Veloce Cloud',
          location: 'San Francisco · Remote',
          period: '2024 — Present',
          achievements: [
            'Architected multi-tenant observability dashboard serving 45k+ daily active engineers.',
            'Reduced Core Web Vitals LCP by 54% via RSC streaming and surgical edge caching.'
          ]
        },
        {
          id: 'e2',
          role: 'Senior Software Engineer',
          company: 'Northstar Systems',
          location: 'New York, NY',
          period: '2022 — 2024',
          achievements: [
            'Built double-entry Stripe metered billing engine processing $2.4M+ ARR.',
            'Led migration from legacy monolith APIs to end-to-end typed RPC services.'
          ]
        }
      ],

      // Client Endorsements
      testimonials: [
        {
          id: 't1',
          quote: 'Alex turned a rough architectural spec into a production-ready AI platform in three weeks. Our enterprise customers immediately felt the speed.',
          author: 'Maya Lin',
          role: 'Co-Founder & CTO',
          company: 'SynthFlow AI',
          rating: 5
        },
        {
          id: 't2',
          quote: 'Rare blend of Linear-grade frontend craft and deep PostgreSQL systems mastery. He cut our p99 query latency by over 60% in week one.',
          author: 'David Vance',
          role: 'VP of Engineering',
          company: 'PulseMetrics',
          rating: 5
        }
      ],

      // Media Library
      media: [
        { id: 'm1', name: 'pulsedb-topology-v3.webp', type: 'IMAGE/WEBP', size: '184 KB', provider: 'Cloudinary', alt: 'PulseDB clickhouse pipeline', url: 'https://cdn.mercer.dev/media/pulsedb-v3.webp' },
        { id: 'm2', name: 'synthflow-rag-ui.webp', type: 'IMAGE/WEBP', size: '240 KB', provider: 'Cloudinary', alt: 'SynthFlow citation workspace', url: 'https://cdn.mercer.dev/media/synthflow-ui.webp' },
        { id: 'm3', name: 'Alex_Mercer_Staff_CV_2026.pdf', type: 'APPLICATION/PDF', size: '412 KB', provider: 'S3 Object', alt: 'Staff Engineer CV', url: 'https://cdn.mercer.dev/cv-2026.pdf' },
        { id: 'm4', name: 'ledgerly-double-entry.webp', type: 'IMAGE/WEBP', size: '156 KB', provider: 'S3 Object', alt: 'Ledgerly metered billing ledger', url: 'https://cdn.mercer.dev/media/ledgerly.webp' }
      ],

      // Inquiries Inbox
      inquiries: [
        {
          id: 'inq1',
          name: 'Hannah Abbott',
          email: 'hannah@kinetix.io',
          projectType: 'Startup MVP Sprint',
          budget: '$15k – $30k',
          status: 'NEW',
          date: '18m ago',
          message: 'Hi Alex — we just closed our seed round and need a production Next.js + Postgres v1 workflow platform shipped in 4 weeks.'
        },
        {
          id: 'inq2',
          name: 'Marcus Sterling',
          email: 'm.sterling@fincore.co',
          projectType: 'Technical Advisory & Code Audit',
          budget: '$5k – $15k',
          status: 'READ',
          date: '1d ago',
          message: 'Looking for a comprehensive PostgreSQL query & API throughput audit ahead of our Q1 enterprise rollout.'
        },
        {
          id: 'inq3',
          name: 'Priya Nair',
          email: 'priya@vervehealth.ai',
          projectType: 'Full-Stack Feature Development',
          budget: '$15k – $30k',
          status: 'REPLIED',
          date: '3d ago',
          message: 'Would love your help embedding a citation-grounded RAG search experience into our clinical portal.'
        }
      ],

      // Newsletter Subscribers
      subscribers: [
        { id: 'sub1', email: 'elena.rostova@stripe.com', status: 'Subscribed', date: 'Nov 19, 2026' },
        { id: 'sub2', email: 'staff.eng@linear-community.io', status: 'Subscribed', date: 'Nov 16, 2026' },
        { id: 'sub3', email: 'samir.patel@vercel.dev', status: 'Subscribed', date: 'Nov 11, 2026' },
        { id: 'sub4', email: 'archive.reader@example.org', status: 'Unsubscribed', date: 'Oct 22, 2026' }
      ]
    };

    // Helper: Is the active layout rendering inside the 390px mobile chassis?
    function isMobileSimulated() {
      if (state.viewport === 'mobile') return true;
      if (state.viewport === 'desktop') return false;
      return window.innerWidth < 768;
    }

    // =========================================================================
    // VIEWPORT, THEME, MODE & NAVIGATION CONTROLLERS
    // =========================================================================
    function setViewport(vp) {
      state.viewport = vp;
      syncStudioBar();
      render();
    }

    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      const html = document.documentElement;
      const icon = document.getElementById('theme-icon');
      const label = document.getElementById('theme-label');

      if (state.theme === 'dark') {
        html.classList.add('dark');
        icon.textContent = '☾';
        label.textContent = 'Obsidian';
      } else {
        html.classList.remove('dark');
        icon.textContent = '☀';
        label.textContent = 'Studio Light';
      }
      render();
    }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('global-toast');
      const txt = document.getElementById('global-toast-text');
      if (!el || !txt) return;
      txt.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-2');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2600);
    }

    function copyText(text, label = 'Copied to clipboard') {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      showToast(label);
    }

    function getActiveRouteString() {
      if (state.mode === 'public') {
        if (state.publicRoute === '/projects/:slug') return `/projects/${state.activeSlug || ''}`;
        if (state.publicRoute === '/blog/:slug') return `/blog/${state.activeSlug || ''}`;
        return state.publicRoute;
      } else {
        if (!state.adminLoggedIn) return '/admin/login';
        if (state.adminTab === 'overview') return '/admin';
        if (state.adminSubView === 'project-form') {
          return state.editingItemId ? `/admin/projects/${state.editingItemId}/edit` : '/admin/projects/new';
        }
        if (state.adminSubView === 'post-form') {
          return state.editingItemId ? `/admin/posts/${state.editingItemId}/edit` : '/admin/posts/new';
        }
        return `/admin/${state.adminTab}`;
      }
    }

    function syncStudioBar() {
      const btnPub = document.getElementById('btn-mode-public');
      const btnAdm = document.getElementById('btn-mode-admin');
      const unreadDot = document.getElementById('studio-unread-dot');
      const routePill = document.getElementById('active-route-pill');
      const vpTelemetry = document.getElementById('viewport-telemetry');

      const hasUnread = state.inquiries.some(i => i.status === 'NEW');
      if (unreadDot) unreadDot.style.display = hasUnread ? 'inline-block' : 'none';
      if (routePill) routePill.textContent = getActiveRouteString();
      if (vpTelemetry) {
        vpTelemetry.textContent = state.viewport === 'mobile'
          ? '390×844 iPhone Frame'
          : state.viewport === 'desktop'
            ? '1280px+ Desktop'
            : `Auto (${window.innerWidth}px)`;
      }

      // Viewport buttons
      ['desktop', 'mobile', 'auto'].forEach(vp => {
        const el = document.getElementById(`btn-vp-${vp}`);
        if (!el) return;
        if (state.viewport === vp) {
          el.className = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1.5 bg-indigo-600 text-white shadow-sm';
        } else {
          el.className = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all flex items-center gap-1.5 text-zinc-400 hover:text-white';
        }
      });

      // Mode buttons
      if (state.mode === 'public') {
        btnPub.className = 'px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all bg-white text-zinc-950 shadow-sm';
        btnAdm.className = 'px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all text-zinc-400 hover:text-white flex items-center gap-1.5';
      } else {
        btnAdm.className = 'px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all bg-white text-zinc-950 shadow-sm flex items-center gap-1.5';
        btnPub.className = 'px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all text-zinc-400 hover:text-white';
      }
    }

    function switchMode(mode) {
      state.mode = mode;
      state.drawerOpen = false;
      state.adminSubView = null;
      syncStudioBar();
      render();
    }

    function scrollMainToTop() {
      const mobileScroller = document.getElementById('mobile-scroll-area');
      if (mobileScroller) mobileScroller.scrollTop = 0;
      const adminScroller = document.getElementById('admin-scroll-area');
      if (adminScroller) adminScroller.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function navPublic(route, slug = null, preset = null) {
      state.mode = 'public';
      state.publicRoute = route;
      state.activeSlug = slug;
      state.drawerOpen = false;
      state.galleryIdx = 0;
      state.readProgress = 0;
      state.showJsonLd = false;
      if (preset) state.contactPresetType = preset;
      syncStudioBar();
      render();
      scrollMainToTop();
    }

    function navAdmin(tab, subView = null, editId = null) {
      state.mode = 'admin';
      state.adminTab = tab;
      state.adminSubView = subView;
      state.editingItemId = editId;
      state.drawerOpen = false;
      syncStudioBar();
      render();
      scrollMainToTop();
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    // =========================================================================
    // BESPOKE SVG ARCHITECTURAL DIAGRAMS FOR PROJECT PREVIEWS
    // =========================================================================
    function renderProjectDiagramSVG(accent = 'emerald', tall = false) {
      const palette = {
        emerald: { stroke: '#10B981', glow: 'rgba(16,185,129,0.22)', pill: '#064E3B', text: '#6EE7B7' },
        indigo: { stroke: '#818CF8', glow: 'rgba(129,140,248,0.25)', pill: '#1E1B4B', text: '#C7D2FE' },
        cyan: { stroke: '#22D3EE', glow: 'rgba(34,211,238,0.22)', pill: '#083344', text: '#A5F3FC' },
        amber: { stroke: '#FBBF24', glow: 'rgba(251,191,36,0.20)', pill: '#451A03', text: '#FDE68A' }
      }[accent] || { stroke: '#10B981', glow: 'rgba(16,185,129,0.22)', pill: '#064E3B', text: '#6EE7B7' };

      const heightClass = tall ? 'h-36 sm:h-44' : 'h-24 sm:h-28';

      return `
        <div class="relative ${heightClass} rounded-xl overflow-hidden bg-zinc-950 border border-white/10 mb-3.5 flex items-center justify-center">
          <svg class="w-full h-full" viewBox="0 0 320 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-${accent}-${tall ? 't' : 's'}" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="320" height="96" fill="url(#grid-${accent}-${tall ? 't' : 's'})"/>
            <circle cx="160" cy="48" r="55" fill="${palette.glow}" />
            <path d="M74 48 H122" stroke="${palette.stroke}" stroke-width="1.5" stroke-dasharray="3 3"/>
            <path d="M198 48 H246" stroke="${palette.stroke}" stroke-width="1.5"/>
            <rect x="18" y="32" width="56" height="32" rx="8" fill="#121216" stroke="rgba(255,255,255,0.14)"/>
            <text x="46" y="51" fill="#A1A1AA" font-family="JetBrains Mono" font-size="8.5" text-anchor="middle">EDGE API</text>
            <rect x="122" y="26" width="76" height="44" rx="10" fill="${palette.pill}" stroke="${palette.stroke}" stroke-width="1.2"/>
            <text x="160" y="45" fill="#FFFFFF" font-family="JetBrains Mono" font-size="8.5" font-weight="600" text-anchor="middle">CORE ENGINE</text>
            <text x="160" y="58" fill="${palette.text}" font-family="JetBrains Mono" font-size="7.5" text-anchor="middle">● 24ms P99</text>
            <rect x="246" y="32" width="56" height="32" rx="8" fill="#121216" stroke="rgba(255,255,255,0.14)"/>
            <text x="274" y="51" fill="#A1A1AA" font-family="JetBrains Mono" font-size="8.5" text-anchor="middle">CLUSTER</text>
          </svg>
        </div>
      `;
    }

    // =========================================================================
    // PUBLIC PORTFOLIO SHELL (ADAPTS BETWEEN DESKTOP TOP-NAV & MOBILE SHELL)
    // =========================================================================
    function renderPublicShell(mobile) {
      const isDetail = state.publicRoute === '/projects/:slug' || state.publicRoute === '/blog/:slug';
      const backTarget = state.publicRoute === '/projects/:slug' ? '/projects' : '/blog';
      const backLabel = state.publicRoute === '/projects/:slug' ? 'All Projects' : 'All Articles';

      const navLinks = [
        { label: 'Home', path: '/' },
        { label: 'Projects', path: '/projects' },
        { label: 'Blog', path: '/blog' },
        { label: 'Services', path: '/services' },
        { label: 'About', path: '/about' },
        { label: 'Contact', path: '/contact' },
      ];

      if (mobile) {
        return `
          <!-- Mobile Sticky Header -->
          <header class="shrink-0 px-4 py-2.5 bg-white/85 dark:bg-obsidian-950/85 backdrop-blur-xl border-b border-zinc-200/70 dark:border-white/[0.07] flex items-center justify-between z-30">
            ${isDetail ? `
              <button onclick="navPublic('${backTarget}')" class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white py-1 pr-2">
                <i data-lucide="chevron-left" class="w-4 h-4"></i>
                <span>${backLabel}</span>
              </button>
            ` : `
              <button onclick="navPublic('/')" class="flex items-center gap-2.5 text-left">
                <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px]">
                  <div class="w-full h-full rounded-[7px] bg-zinc-950 text-white font-mono text-[11px] font-semibold flex items-center justify-center">AM</div>
                </div>
                <div>
                  <div class="text-[13px] font-display font-bold tracking-tight leading-none text-zinc-900 dark:text-white">Alex Mercer</div>
                  <div class="font-mono text-[9.5px] text-zinc-500 dark:text-zinc-400 mt-0.5">v4.2 • Next.js SSR</div>
                </div>
              </button>
            `}

            <div class="flex items-center gap-1.5">
              ${state.settings.available ? `
                <button onclick="navPublic('/contact')" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Open</span>
                </button>
              ` : ''}
              <button onclick="toggleDrawer()" aria-label="Menu" class="w-8 h-8 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-200 active:scale-95 transition">
                <i data-lucide="${state.drawerOpen ? 'x' : 'menu'}" class="w-4 h-4"></i>
              </button>
            </div>
          </header>

          ${state.publicRoute === '/blog/:slug' ? `
            <div class="h-[2px] w-full bg-zinc-200 dark:bg-white/5 shrink-0 z-30">
              <div id="article-progress-bar" class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-100" style="width: ${state.readProgress}%"></div>
            </div>
          ` : ''}

          ${state.drawerOpen ? renderPublicDrawer() : ''}

          <main id="mobile-scroll-area" onscroll="handleViewportScroll(this)" class="${TW.scrollArea} pb-20">
            ${renderPublicRoute(true)}
            ${renderPublicFooter(true)}
          </main>

          ${renderPublicBottomDock()}
        `;
      }

      // DESKTOP FULL-BLEED PUBLIC SHELL
      return `
        <header class="sticky top-[49px] z-30 w-full bg-white/80 dark:bg-obsidian-950/80 backdrop-blur-xl border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button onclick="navPublic('/')" class="flex items-center gap-3 text-left group">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px]">
                <div class="w-full h-full rounded-[11px] bg-zinc-950 text-white font-mono text-xs font-bold flex items-center justify-center">AM</div>
              </div>
              <div>
                <div class="text-sm font-display font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-indigo-500 transition-colors">Alex Mercer</div>
                <div class="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Staff Full-Stack & AI Systems</div>
              </div>
            </button>

            <nav class="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/[0.06]">
              ${navLinks.map(l => {
                const active = state.publicRoute === l.path || (l.path !== '/' && state.publicRoute.startsWith(l.path));
                return `
                  <button onclick="navPublic('${l.path}')" class="px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${active ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm font-semibold' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}">
                    ${l.label}
                  </button>
                `;
              }).join('')}
            </nav>

            <div class="flex items-center gap-2.5">
              ${state.settings.available ? `
                <button onclick="navPublic('/contact')" class="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>${escapeHtml(state.settings.availabilityText)}</span>
                </button>
              ` : ''}
              <button onclick="downloadResume()" class="px-3.5 py-2 rounded-xl ${TW.cardInteractive} text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <i data-lucide="download" class="w-3.5 h-3.5 text-emerald-500"></i>
                <span>CV</span>
              </button>
            </div>
          </div>

          ${state.publicRoute === '/blog/:slug' ? `
            <div class="h-[2px] w-full bg-zinc-200 dark:bg-white/5">
              <div id="article-progress-bar" class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-100" style="width: ${state.readProgress}%"></div>
            </div>
          ` : ''}
        </header>

        <main class="flex-1 w-full">
          ${renderPublicRoute(false)}
        </main>

        ${renderPublicFooter(false)}
      `;
    }

    function handleViewportScroll(el) {
      if (state.publicRoute === '/blog/:slug') {
        const max = el.scrollHeight - el.clientHeight;
        const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0;
        state.readProgress = pct;
        const bar = document.getElementById('article-progress-bar');
        if (bar) bar.style.width = pct + '%';
      }
    }

    window.addEventListener('scroll', () => {
      if (!isMobileSimulated() && state.publicRoute === '/blog/:slug') {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
        state.readProgress = pct;
        const bar = document.getElementById('article-progress-bar');
        if (bar) bar.style.width = pct + '%';
      }
    });

    function toggleDrawer() {
      state.drawerOpen = !state.drawerOpen;
      render();
    }

    function renderPublicBottomDock() {
      const items = [
        { id: '/', label: 'Home', icon: 'home' },
        { id: '/projects', label: 'Projects', icon: 'code-2' },
        { id: '/blog', label: 'Blog', icon: 'book-open' },
        { id: '/services', label: 'Services', icon: 'zap' },
        { id: '/contact', label: 'Contact', icon: 'message-square' }
      ];

      return `
        <div class="absolute bottom-2.5 inset-x-3.5 z-30 pointer-events-none flex justify-center">
          <nav class="pointer-events-auto w-full max-w-[348px] px-1.5 py-1.5 rounded-2xl bg-white/85 dark:bg-obsidian-900/85 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 shadow-2xl flex items-center justify-between">
            ${items.map(it => {
              const active = state.publicRoute === it.id || (it.id !== '/' && state.publicRoute.startsWith(it.id));
              return `
                <button onclick="navPublic('${it.id}')" class="flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${active ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}">
                  <i data-lucide="${it.icon}" class="w-3.5 h-3.5"></i>
                  <span class="text-[9.5px] font-medium tracking-tight">${it.label}</span>
                </button>
              `;
            }).join('')}
          </nav>
        </div>
      `;
    }

    function renderPublicDrawer() {
      const links = [
        { label: 'Home Overview', path: '/', tag: '/' },
        { label: 'Projects & Case Studies', path: '/projects', tag: '/projects' },
        { label: 'Engineering Blog', path: '/blog', tag: '/blog' },
        { label: 'Services & Sprints', path: '/services', tag: '/services' },
        { label: 'About & Philosophy', path: '/about', tag: '/about' },
        { label: 'Start a Project', path: '/contact', tag: '/contact' },
      ];

      return `
        <div class="absolute inset-x-0 top-[53px] bottom-0 z-40 bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-xl p-4 flex flex-col justify-between transition-all">
          <div class="space-y-1">
            <div class="px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">Command Navigation</div>
            ${links.map(l => {
              const active = state.publicRoute === l.path;
              return `
                <button onclick="navPublic('${l.path}')" class="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition ${active ? 'bg-indigo-500/15 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300 font-semibold' : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5'}">
                  <span class="text-xs">${l.label}</span>
                  <span class="font-mono text-[10.5px] text-zinc-400">${l.tag}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="space-y-2 pt-3 border-t border-zinc-200/80 dark:border-white/10">
            <button onclick="downloadResume()" class="w-full py-2.5 px-4 rounded-xl ${TW.card} text-xs font-medium flex items-center justify-between">
              <span class="flex items-center gap-2"><span class="text-emerald-500">↓</span><span>Download Resume PDF</span></span>
              <span class="font-mono text-[10px] text-zinc-400">/api/resume</span>
            </button>
            <button onclick="navAdmin('overview')" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-xs font-semibold flex items-center justify-between shadow-lg shadow-indigo-500/20">
              <span>Launch Headless Admin CMS</span>
              <span class="font-mono text-[10.5px]">/admin →</span>
            </button>
          </div>
        </div>
      `;
    }

    function renderPublicRoute(mobile) {
      switch (state.publicRoute) {
        case '/': return renderHomePage(mobile);
        case '/projects': return renderProjectsPage(mobile);
        case '/projects/:slug': return renderProjectDetailPage(mobile);
        case '/blog': return renderBlogPage(mobile);
        case '/blog/:slug': return renderBlogDetailPage(mobile);
        case '/services': return renderServicesPage(mobile);
        case '/about': return renderAboutPage(mobile);
        case '/contact': return renderContactPage(mobile);
        default: return renderHomePage(mobile);
      }
    }

    // =========================================================================
    // 1. PUBLIC HOME PAGE (/) — Asymmetric Desktop Hero + Responsive Grids
    // =========================================================================
    function renderHomePage(mobile) {
      const publishedProjects = state.projects.filter(p => p.status === 'PUBLISHED');
      const featuredProjects = publishedProjects.filter(p => p.featured).slice(0, mobile ? 3 : 4);
      const publishedPosts = state.posts.filter(p => p.status === 'PUBLISHED').slice(0, mobile ? 2 : 3);
      const skillCategories = ['Frontend', 'Backend & APIs', 'Cloud & DevOps'];
      const activeTestimonial = state.testimonials[state.testimonialIdx % state.testimonials.length];

      const wrap = mobile ? 'px-4' : 'max-w-6xl mx-auto px-6 lg:px-8';

      return `
        <!-- HERO SECTION -->
        <section class="${wrap} ${mobile ? 'pt-6 pb-6' : 'pt-14 pb-16'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="${mobile ? 'space-y-5' : 'grid grid-cols-12 gap-10 items-center'}">
            <!-- Left Editorial Column -->
            <div class="${mobile ? '' : 'col-span-7'}">
              <div class="flex items-center gap-3 mb-4">
                ${state.settings.available ? `
                  <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] sm:text-xs font-medium">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>${escapeHtml(state.settings.availabilityText)}</span>
                  </div>
                ` : ''}
                <span class="font-mono text-[11px] text-zinc-400">SF / UTC-8</span>
              </div>

              <h1 class="font-display ${mobile ? 'text-[25px] leading-[1.16]' : 'text-4xl lg:text-[46px] leading-[1.1]'} font-extrabold tracking-tight text-zinc-900 dark:text-white mb-4">
                ${escapeHtml(state.settings.heroHeadline)}
              </h1>
              <p class="${mobile ? 'text-[13px]' : 'text-base max-w-xl'} leading-relaxed text-zinc-600 dark:text-zinc-400 mb-6">
                ${escapeHtml(state.settings.heroSubtitle)}
              </p>

              <!-- Primary CTAs -->
              <div class="${mobile ? 'grid grid-cols-2 gap-2.5' : 'flex flex-wrap items-center gap-3'} mb-6">
                <button onclick="navPublic('/contact')" class="${mobile ? 'py-2.5 px-4 text-xs' : 'py-3 px-6 text-sm'} rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-semibold hover:opacity-95 active:scale-[0.99] transition shadow-lg shadow-indigo-500/15 flex items-center justify-center gap-2">
                  <span>Start a Project</span>
                  <span>→</span>
                </button>
                <button onclick="downloadResume()" class="${mobile ? 'py-2.5 px-4 text-xs' : 'py-3 px-5 text-sm'} rounded-xl ${TW.cardInteractive} text-zinc-800 dark:text-zinc-200 font-medium flex items-center justify-center gap-2">
                  <span class="text-emerald-500">↓</span>
                  <span>Download Resume</span>
                </button>
              </div>

              <!-- 3-Column Bento KPI Strip -->
              <div class="grid grid-cols-3 gap-2.5 ${mobile ? '' : 'max-w-lg'}">
                <div class="p-3 rounded-2xl ${TW.card} text-center">
                  <div class="font-mono ${mobile ? 'text-[13px]' : 'text-lg'} font-bold text-emerald-600 dark:text-emerald-400">99.98%</div>
                  <div class="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Uptime SLA</div>
                </div>
                <div class="p-3 rounded-2xl ${TW.card} text-center">
                  <div class="font-mono ${mobile ? 'text-[13px]' : 'text-lg'} font-bold text-zinc-900 dark:text-white">40+</div>
                  <div class="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">Shipped</div>
                </div>
                <div class="p-3 rounded-2xl ${TW.card} text-center">
                  <div class="font-mono ${mobile ? 'text-[13px]' : 'text-lg'} font-bold text-indigo-600 dark:text-indigo-400">&lt;45ms</div>
                  <div class="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">P99 Latency</div>
                </div>
              </div>
            </div>

            <!-- Right Desktop Architecture Telemetry Card (Hidden on Mobile) -->
            ${!mobile ? `
              <div class="col-span-5">
                <div class="p-5 rounded-3xl ${TW.card} shadow-2xl">
                  <div class="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200/70 dark:border-white/[0.07]">
                    <div class="flex items-center gap-2">
                      <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                      <span class="font-mono text-[11px] text-zinc-400 ml-1">edge-runtime.ts</span>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">● SSR 18ms</span>
                  </div>
                  ${renderProjectDiagramSVG('indigo', false)}
                  <div class="space-y-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-obsidian-950 p-3.5 rounded-2xl border border-zinc-200/80 dark:border-white/[0.06]">
                    <div class="flex justify-between"><span class="text-zinc-400">Architecture</span><span class="text-indigo-400">Next.js App Router + RSC</span></div>
                    <div class="flex justify-between"><span class="text-zinc-400">Data Layer</span><span class="text-emerald-400">PostgreSQL + Redis Cache</span></div>
                    <div class="flex justify-between"><span class="text-zinc-400">AI Retrieval</span><span class="text-cyan-400">Hybrid pgvector + BM25</span></div>
                    <div class="flex justify-between"><span class="text-zinc-400">Revalidation</span><span class="text-zinc-200">Surgical Tag Purge (&lt;15ms)</span></div>
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- FEATURED PROJECTS GRID (2-Col Desktop / 1-Col Mobile) -->
        <section class="${wrap} ${mobile ? 'py-6' : 'py-14'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="flex items-end justify-between mb-6">
            <div>
              <div class="font-mono text-[10.5px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400">Selected Systems</div>
              <h2 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-bold text-zinc-900 dark:text-white mt-0.5">Featured Case Studies</h2>
            </div>
            <button onclick="navPublic('/projects')" class="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.06] hover:bg-zinc-200/70 dark:hover:bg-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition">
              View All (${publishedProjects.length}) →
            </button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-3.5' : 'grid-cols-1 md:grid-cols-2 gap-6'}">
            ${featuredProjects.map(p => renderProjectCard(p, true)).join('')}
          </div>
        </section>

        <!-- SERVICES OVERVIEW (3-Col Desktop / 1-Col Mobile) -->
        <section class="${wrap} ${mobile ? 'py-6' : 'py-14'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="flex items-end justify-between mb-6">
            <div>
              <div class="font-mono text-[10.5px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Capabilities</div>
              <h2 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-bold text-zinc-900 dark:text-white mt-0.5">Engineering Services</h2>
            </div>
            <button onclick="navPublic('/services')" class="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
              Engagement Models →
            </button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 md:grid-cols-3 gap-5'}">
            ${state.services.map(s => `
              <div class="p-4 sm:p-5 rounded-2xl ${TW.card} flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-mono text-[10.5px] font-semibold">${s.num}</span>
                    <span class="font-mono text-[10.5px] text-zinc-400">${escapeHtml(s.sprint || '2–4 Wks')}</span>
                  </div>
                  <h3 class="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-white mb-1.5">${escapeHtml(s.title)}</h3>
                  <p class="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mb-4">${escapeHtml(s.desc)}</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${s.badges.map(b => `<span class="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 font-mono text-[10px]">${escapeHtml(b)}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- TECHNICAL STACK MATRIX (3-Col Desktop / 1-Col Mobile) -->
        <section class="${wrap} ${mobile ? 'py-6' : 'py-14'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="mb-6">
            <div class="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">Production Matrix</div>
            <h2 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-bold text-zinc-900 dark:text-white mt-0.5">Technical Stack</h2>
          </div>
          <div class="grid ${mobile ? 'grid-cols-1 gap-3' : 'grid-cols-1 md:grid-cols-3 gap-5'}">
            ${skillCategories.map(cat => {
              const items = state.skills.filter(sk => sk.category === cat);
              return `
                <div class="p-4 sm:p-5 rounded-2xl ${TW.card}">
                  <div class="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">${cat}</div>
                  <div class="space-y-3">
                    ${items.map(sk => `
                      <div>
                        <div class="flex items-center justify-between text-xs mb-1">
                          <span class="font-medium text-zinc-800 dark:text-zinc-200">${escapeHtml(sk.name)}</span>
                          <span class="font-mono text-[10.5px] text-zinc-400">${sk.pct}%</span>
                        </div>
                        <div class="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-white/[0.07] overflow-hidden">
                          <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style="width: ${sk.pct}%"></div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- CAREER EXPERIENCE & CLIENT ENDORSEMENTS (2-Col Split on Desktop) -->
        <section class="${wrap} ${mobile ? 'py-6 space-y-6' : 'py-14 grid grid-cols-12 gap-10'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <!-- Left: Career Timeline -->
          <div class="${mobile ? '' : 'col-span-7'}">
            <div class="flex items-center justify-between mb-5">
              <div>
                <div class="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">Track Record</div>
                <h2 class="font-display ${mobile ? 'text-base' : 'text-xl'} font-bold text-zinc-900 dark:text-white">Career Experience</h2>
              </div>
              <button onclick="navPublic('/about')" class="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">Philosophy →</button>
            </div>

            <div class="relative pl-5 border-l border-zinc-200 dark:border-white/15 space-y-6">
              ${state.experiences.map((exp, i) => `
                <div class="relative">
                  <span class="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-emerald-400 ring-4 ring-emerald-500/20' : 'bg-zinc-400 dark:bg-zinc-600'}"></span>
                  <div class="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">${escapeHtml(exp.period)}</div>
                  <div class="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">${escapeHtml(exp.role)}</div>
                  <div class="text-xs text-zinc-500 dark:text-zinc-400 mb-2">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
                  <ul class="space-y-1.5">
                    ${exp.achievements.map(a => `<li class="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed flex gap-2"><span class="text-indigo-400">▹</span><span>${escapeHtml(a)}</span></li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right: Client Endorsements -->
          <div class="${mobile ? '' : 'col-span-5'}">
            <div class="flex items-center justify-between mb-5">
              <div>
                <div class="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">Social Proof</div>
                <h2 class="font-display ${mobile ? 'text-base' : 'text-xl'} font-bold text-zinc-900 dark:text-white">Client Endorsements</h2>
              </div>
              <div class="flex items-center gap-1">
                <button onclick="cycleTestimonial(-1)" class="w-7 h-7 rounded-lg ${TW.card} flex items-center justify-center text-zinc-600 dark:text-zinc-300">‹</button>
                <button onclick="cycleTestimonial(1)" class="w-7 h-7 rounded-lg ${TW.card} flex items-center justify-center text-zinc-600 dark:text-zinc-300">›</button>
              </div>
            </div>
            ${activeTestimonial ? `
              <div class="p-5 rounded-2xl ${TW.card}">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-amber-400 text-xs tracking-wider">${'★'.repeat(activeTestimonial.rating)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">✓ Verified Client</span>
                </div>
                <p class="text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">“${escapeHtml(activeTestimonial.quote)}”</p>
                <div class="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
                  <div>
                    <div class="text-xs font-semibold text-zinc-900 dark:text-white">${escapeHtml(activeTestimonial.author)}</div>
                    <div class="text-[11px] text-zinc-500 dark:text-zinc-400">${escapeHtml(activeTestimonial.role)}, ${escapeHtml(activeTestimonial.company)}</div>
                  </div>
                  <span class="font-mono text-[10px] text-zinc-400">0${(state.testimonialIdx % state.testimonials.length) + 1}/0${state.testimonials.length}</span>
                </div>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- LATEST ENGINEERING ARTICLES (3-Col Desktop / 1-Col Mobile) -->
        <section class="${wrap} ${mobile ? 'py-6' : 'py-14'} border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div class="flex items-end justify-between mb-6">
            <div>
              <div class="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">Technical Notes</div>
              <h2 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-bold text-zinc-900 dark:text-white mt-0.5">Latest Writing</h2>
            </div>
            <button onclick="navPublic('/blog')" class="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">All Posts →</button>
          </div>
          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 md:grid-cols-3 gap-5'}">
            ${publishedPosts.map(post => `
              <button onclick="navPublic('/blog/:slug', '${post.slug}')" class="w-full p-4 sm:p-5 rounded-2xl ${TW.cardInteractive} text-left flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between font-mono text-[10.5px] text-zinc-400 mb-2">
                    <span>${post.date}</span>
                    <span>${post.views.toLocaleString()} views</span>
                  </div>
                  <div class="font-display text-sm font-bold text-zinc-900 dark:text-white leading-snug mb-2">${escapeHtml(post.title)}</div>
                  <p class="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-3.5">${escapeHtml(post.excerpt)}</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${post.tags.map(t => `<span class="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 font-mono text-[10px]">#${escapeHtml(t)}</span>`).join('')}
                </div>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- EMBEDDED PROJECT CTA BANNER -->
        <section class="${wrap} ${mobile ? 'pt-6 pb-4' : 'py-14'}">
          <div class="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950 text-white border border-white/10 shadow-2xl ${mobile ? '' : 'flex items-center justify-between gap-8'}">
            <div>
              <div class="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-400 mb-2">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>SLA: &lt; 24H RESPONSE</span>
              </div>
              <h3 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-bold mb-1.5">Ready to ship your next system?</h3>
              <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed ${mobile ? 'mb-4' : 'max-w-lg'}">
                Share your scope, architecture goals, or target launch date.
              </p>
            </div>
            <button onclick="navPublic('/contact')" class="${mobile ? 'w-full py-2.5 px-4 text-xs' : 'shrink-0 py-3.5 px-6 text-sm'} rounded-xl bg-white text-zinc-950 font-semibold hover:bg-zinc-100 transition">
              Open Project Brief →
            </button>
          </div>
        </section>
      `;
    }

    function cycleTestimonial(dir) {
      const len = state.testimonials.length;
      state.testimonialIdx = (state.testimonialIdx + dir + len) % len;
      render();
    }

    function renderProjectCard(p, showDiagram = true) {
      return `
        <div class="p-4 sm:p-5 rounded-2xl ${TW.cardInteractive} flex flex-col justify-between">
          <div>
            ${showDiagram ? renderProjectDiagramSVG(p.accent, false) : ''}
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-300 text-[10.5px] font-medium">${escapeHtml(p.category)}</span>
              <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-mono text-[10.5px] font-semibold">${escapeHtml(p.metric)}</span>
            </div>
            <h3 class="font-display text-[15px] sm:text-base font-bold text-zinc-900 dark:text-white mb-1.5">${escapeHtml(p.title)}</h3>
            <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3.5">${escapeHtml(p.summary)}</p>
          </div>
          <div>
            <div class="flex flex-wrap gap-1.5 mb-3.5">
              ${p.tech.map(t => `<span class="px-2 py-0.5 rounded bg-zinc-100/80 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/[0.06] font-mono text-[10px] text-zinc-700 dark:text-zinc-300">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="pt-3 border-t border-zinc-100 dark:border-white/[0.07] flex items-center justify-between">
              <button onclick="navPublic('/projects/:slug', '${p.slug}')" class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                <span>Inspect Case Study</span>
                <span>→</span>
              </button>
              <div class="flex items-center gap-1">
                <button onclick="showToast('Opening GitHub: ${escapeHtml(p.repoUrl)}')" class="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10" title="GitHub Repository">
                  <i data-lucide="github" class="w-3.5 h-3.5"></i>
                </button>
                <button onclick="showToast('Launching Live Demo: ${escapeHtml(p.liveUrl)}')" class="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10" title="Live Application">
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 2. PROJECTS DIRECTORY (/projects)
    // =========================================================================
    function renderProjectsPage(mobile) {
      const cats = ['All Projects', 'Full-Stack', 'Backend & API', 'AI & ML'];
      const published = state.projects.filter(p => p.status === 'PUBLISHED');
      const filtered = state.projectCategory === 'All Projects'
        ? published
        : published.filter(p => p.category === state.projectCategory);

      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-6xl mx-auto px-6 lg:px-8 py-12';

      return `
        <div class="${wrap}">
          <div class="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400 mb-1">/projects?category=${encodeURIComponent(state.projectCategory)}</div>
          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white mb-1.5">Production Archive</h1>
          <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-5">Filterable portfolio of shipped systems & architecture breakdowns.</p>

          <div class="${TW.pillStrip} pb-4 mb-5 border-b border-zinc-200/70 dark:border-white/[0.07]">
            ${cats.map(c => {
              const count = c === 'All Projects' ? published.length : published.filter(p => p.category === c).length;
              const active = state.projectCategory === c;
              return `
                <button onclick="setProjectCategory('${c}')" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition ${active ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950' : `${TW.card} text-zinc-600 dark:text-zinc-300`}">
                  ${c} <span class="font-mono text-[10px] opacity-70">(${count})</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-3.5' : 'grid-cols-1 md:grid-cols-2 gap-6'}">
            ${filtered.map(p => renderProjectCard(p, true)).join('')}
          </div>
        </div>
      `;
    }

    function setProjectCategory(cat) {
      state.projectCategory = cat;
      render();
    }

    // =========================================================================
    // 3. PROJECT CASE STUDY (/projects/[slug]) — Sticky Desktop Sidebar
    // =========================================================================
    function renderProjectDetailPage(mobile) {
      const p = state.projects.find(item => item.slug === state.activeSlug) || state.projects[0];
      const slides = ['System Architecture Topology', 'Latency & Throughput Telemetry', 'Database Schema & Indexing'];
      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-5xl mx-auto px-6 lg:px-8 py-12';

      return `
        <article class="${wrap}">
          ${!mobile ? `
            <button onclick="navPublic('/projects')" class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-6">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
              <span>Back to Projects Directory</span>
            </button>
          ` : ''}

          <div class="${mobile ? 'space-y-5' : 'grid grid-cols-12 gap-10 items-start'}">
            <!-- Main Editorial Column -->
            <div class="${mobile ? '' : 'col-span-8'}">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-2.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-300 text-[11px] font-medium">${escapeHtml(p.category)}</span>
                <button onclick="toggleJsonLd()" class="px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400 hover:text-indigo-400">
                  { } CreativeWork Schema
                </button>
              </div>

              ${state.showJsonLd ? `
                <pre class="p-3.5 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[10.5px] border border-white/10 mb-4 overflow-x-auto">{
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": "${escapeHtml(p.title)}",
  "author": "Alex Mercer"
}</pre>
              ` : ''}

              <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white leading-tight mb-3">${escapeHtml(p.title)}</h1>
              <p class="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">${escapeHtml(p.summary)}</p>

              <!-- Interactive Gallery Switcher -->
              <div class="mb-6">
                <div class="flex items-center justify-between mb-2">
                  <span class="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">${slides[state.galleryIdx]}</span>
                  <div class="flex gap-1.5">
                    ${slides.map((_, idx) => `
                      <button onclick="setGalleryIdx(${idx})" class="w-6 h-1.5 rounded-full transition ${state.galleryIdx === idx ? 'bg-indigo-500' : 'bg-zinc-300 dark:bg-white/15'}"></button>
                    `).join('')}
                  </div>
                </div>
                ${renderProjectDiagramSVG(p.accent, !mobile)}
              </div>

              <div class="space-y-4 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                <div class="p-4 sm:p-5 rounded-2xl ${TW.card}">
                  <h2 class="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1.5">01 // Problem Statement</h2>
                  <p>${escapeHtml(p.problem)}</p>
                </div>
                <div class="p-4 sm:p-5 rounded-2xl ${TW.card}">
                  <h2 class="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1.5">02 // Architecture & Data Flow</h2>
                  <p>${escapeHtml(p.architecture)}</p>
                </div>
                <div class="p-4 sm:p-5 rounded-2xl ${TW.card}">
                  <h2 class="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1.5">03 // Execution & Results</h2>
                  <p>${escapeHtml(p.outcome)}</p>
                </div>
              </div>
            </div>

            <!-- Sticky Metadata & Action Sidebar -->
            <aside class="${mobile ? '' : 'col-span-4 sticky top-28 space-y-4'}">
              <div class="grid grid-cols-2 ${mobile ? 'gap-2.5 mb-4' : 'grid-cols-1 gap-3'}">
                <div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
                  <div class="font-mono text-[10px] uppercase text-emerald-700 dark:text-emerald-400">Primary Impact</div>
                  <div class="font-mono text-base font-bold text-emerald-800 dark:text-emerald-300 mt-0.5">${escapeHtml(p.metric)}</div>
                </div>
                <div class="p-3.5 rounded-2xl ${TW.card}">
                  <div class="font-mono text-[10px] uppercase text-zinc-400">Scale Benchmark</div>
                  <div class="font-mono text-base font-bold text-zinc-900 dark:text-white mt-0.5">${escapeHtml(p.secondaryMetric || '99.99% SLA')}</div>
                </div>
              </div>

              <div class="p-4 rounded-2xl ${TW.card} mb-4">
                <div class="font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2.5">Stack & Infrastructure</div>
                <div class="flex flex-wrap gap-1.5 mb-4">
                  ${p.tech.map(t => `<span class="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] font-mono text-[11px]">${escapeHtml(t)}</span>`).join('')}
                </div>
                <div class="space-y-2">
                  <button onclick="showToast('Opening ${escapeHtml(p.liveUrl)}')" class="w-full py-2.5 px-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold flex items-center justify-center gap-1.5">
                    <span>Live Application</span>
                    <span>↗</span>
                  </button>
                  <button onclick="showToast('Opening ${escapeHtml(p.repoUrl)}')" class="w-full py-2.5 px-3 rounded-xl ${TW.cardInteractive} text-xs font-medium flex items-center justify-center gap-1.5">
                    <i data-lucide="github" class="w-3.5 h-3.5"></i>
                    <span>Source Code</span>
                  </button>
                </div>
              </div>

              <div class="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white text-center shadow-lg shadow-indigo-500/20">
                <div class="font-display text-sm font-bold mb-1">Need similar throughput?</div>
                <p class="text-[11.5px] text-indigo-100 mb-3">Let’s architect your roadmap together.</p>
                <button onclick="navPublic('/contact')" class="w-full py-2.5 rounded-xl bg-white text-zinc-950 text-xs font-semibold">
                  Schedule Technical Consult →
                </button>
              </div>
            </aside>
          </div>
        </article>
      `;
    }

    function setGalleryIdx(idx) { state.galleryIdx = idx; render(); }
    function toggleJsonLd() { state.showJsonLd = !state.showJsonLd; render(); }

    // =========================================================================
    // 4. BLOG DIRECTORY (/blog)
    // =========================================================================
    function renderBlogPage(mobile) {
      const published = state.posts.filter(p => p.status === 'PUBLISHED');
      const tagCounts = { All: published.length };
      published.forEach(p => p.tags.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));

      const filtered = published.filter(p => {
        const matchTag = state.blogTag === 'All' || p.tags.includes(state.blogTag);
        const q = state.blogSearch.toLowerCase();
        const matchSearch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
        return matchTag && matchSearch;
      });

      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-5xl mx-auto px-6 lg:px-8 py-12';

      return `
        <div class="${wrap}">
          <div class="flex items-center justify-between mb-1">
            <span class="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400">/blog</span>
            <button onclick="showToast('RSS 2.0 XML stream ready at /feed.xml')" class="font-mono text-[11px] text-zinc-400 hover:text-zinc-900 dark:hover:text-white">RSS /feed.xml ↗</button>
          </div>
          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white mb-1.5">Engineering Blog</h1>
          <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-5">Notes on systems architecture, Next.js internals, and performance.</p>

          <div class="${mobile ? 'space-y-3' : 'flex items-center justify-between gap-4'} pb-4 mb-5 border-b border-zinc-200/70 dark:border-white/[0.07]">
            <div class="${TW.pillStrip}">
              ${Object.entries(tagCounts).map(([tag, count]) => {
                const active = state.blogTag === tag;
                return `
                  <button onclick="setBlogTag('${tag}')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition ${active ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950' : `${TW.card} text-zinc-600 dark:text-zinc-300`}">
                    ${tag} <span class="font-mono text-[10px] opacity-70">(${count})</span>
                  </button>
                `;
              }).join('')}
            </div>
            <input type="text" value="${escapeHtml(state.blogSearch)}" oninput="setBlogSearch(this.value)" placeholder="Search articles..." class="${TW.input} ${mobile ? '' : 'max-w-xs'}" />
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-3' : 'grid-cols-1 md:grid-cols-2 gap-5'}">
            ${filtered.map(post => `
              <button onclick="navPublic('/blog/:slug', '${post.slug}')" class="w-full p-4 sm:p-5 rounded-2xl ${TW.cardInteractive} text-left flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between font-mono text-[10.5px] text-zinc-400 mb-2">
                    <span>${post.date} · ${post.readingTime}</span>
                    <span>${post.views.toLocaleString()} views · ♥ ${post.likes}</span>
                  </div>
                  <h2 class="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug mb-2">${escapeHtml(post.title)}</h2>
                  <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">${escapeHtml(post.excerpt)}</p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${post.tags.map(t => `<span class="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 font-mono text-[10px]">#${escapeHtml(t)}</span>`).join('')}
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    function setBlogTag(tag) { state.blogTag = tag; render(); }
    function setBlogSearch(val) { state.blogSearch = val; render(); }

    // =========================================================================
    // 5. BLOG ARTICLE (/blog/[slug])
    // =========================================================================
    function renderBlogDetailPage(mobile) {
      const post = state.posts.find(p => p.slug === state.activeSlug) || state.posts[0];
      const liked = !!state.likedPosts[post.id];
      const animating = state.heartAnimating === post.id;
      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-3xl mx-auto px-6 lg:px-8 py-12';

      return `
        <article class="${wrap}">
          ${!mobile ? `
            <button onclick="navPublic('/blog')" class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-6">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i>
              <span>Back to Engineering Blog</span>
            </button>
          ` : ''}

          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex gap-1.5">
              ${post.tags.map(t => `<span class="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-mono text-[11px]">#${escapeHtml(t)}</span>`).join('')}
            </div>
            <button onclick="toggleJsonLd()" class="px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] font-mono text-[10.5px] text-zinc-400">
              { } BlogPosting
            </button>
          </div>

          ${state.showJsonLd ? `
            <pre class="p-3.5 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[10.5px] border border-white/10 mb-4 overflow-x-auto">{
  "@type": "BlogPosting",
  "headline": "${escapeHtml(post.title)}",
  "datePublished": "${post.date}"
}</pre>
          ` : ''}

          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white leading-tight mb-2.5">${escapeHtml(post.title)}</h1>
          <div class="flex items-center gap-2 font-mono text-xs text-zinc-400 mb-5">
            <span>${post.date}</span>
            <span>·</span>
            <span>${post.readingTime}</span>
          </div>

          <div class="px-4 py-3 rounded-2xl ${TW.card} flex items-center justify-between mb-6">
            <div class="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span class="font-mono font-semibold">${(post.views + 1).toLocaleString()}</span>
              <span class="text-[11px] text-zinc-400">deduplicated views</span>
            </div>

            <button onclick="togglePostLike('${post.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${liked ? 'bg-rose-500/15 border-rose-500/30 text-rose-500' : 'bg-zinc-100 dark:bg-white/[0.06] border-transparent text-zinc-700 dark:text-zinc-200'}">
              <span class="${animating ? 'scale-125 animate-bounce inline-block' : 'inline-block transition-transform'}">${liked ? '♥' : '♡'}</span>
              <span class="font-mono">${post.likes}</span>
            </button>
          </div>

          <div class="space-y-4 text-[13px] sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
            <p class="font-medium text-zinc-900 dark:text-white">${escapeHtml(post.excerpt)}</p>
            ${post.content.split('\n\n').map(para => `<p>${escapeHtml(para)}</p>`).join('')}
          </div>

          ${post.codeSnippet ? `
            <div class="rounded-2xl bg-zinc-950 text-zinc-100 p-4 font-mono text-xs overflow-x-auto mb-6 border border-white/10 shadow-xl">
              <div class="flex items-center justify-between text-[10.5px] text-zinc-500 pb-2.5 mb-2.5 border-b border-white/10">
                <div class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-rose-500/70"></span>
                  <span class="w-2 h-2 rounded-full bg-amber-500/70"></span>
                  <span class="w-2 h-2 rounded-full bg-emerald-500/70"></span>
                  <span class="ml-1">production.ts</span>
                </div>
                <button onclick="copyText(\`${escapeHtml(post.codeSnippet)}\`, 'Code snippet copied')" class="text-indigo-400 hover:text-indigo-300">Copy</button>
              </div>
              <pre class="leading-relaxed text-emerald-300">${escapeHtml(post.codeSnippet)}</pre>
            </div>
          ` : ''}

          <div class="pt-4 border-t border-zinc-200/70 dark:border-white/[0.07] flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Cached via tag: post:${post.slug}</span>
            <button onclick="copyText('https://alexmercer.dev/blog/${post.slug}', 'Article URL copied')" class="text-indigo-500 dark:text-indigo-400 font-semibold">Share ↗</button>
          </div>
        </article>
      `;
    }

    function togglePostLike(postId) {
      const post = state.posts.find(p => p.id === postId);
      if (!post) return;
      if (state.likedPosts[postId]) {
        delete state.likedPosts[postId];
        post.likes -= 1;
      } else {
        state.likedPosts[postId] = true;
        post.likes += 1;
        state.heartAnimating = postId;
        showToast('Optimistic like persisted');
        setTimeout(() => { state.heartAnimating = null; render(); }, 350);
      }
      render();
    }

    // =========================================================================
    // 6. SERVICES & ENGAGEMENT MODELS (/services)
    // =========================================================================
    function renderServicesPage(mobile) {
      const models = [
        {
          name: 'Startup MVP Sprint',
          duration: '3–4 Weeks',
          badge: 'Most Popular',
          deliverables: ['Full-stack Next.js + Postgres architecture', 'Auth, Stripe billing & custom Admin CMS', 'Automated CI/CD & Vercel/AWS deployment']
        },
        {
          name: 'Full-Stack Feature Development',
          duration: 'Monthly Retainer',
          badge: 'Embedded',
          deliverables: ['Senior autonomous feature ownership', 'End-to-end TypeScript & API implementation', 'Async Linear/GitHub sprint velocity']
        },
        {
          name: 'Technical Advisory & Code Audit',
          duration: '1 Week Fixed',
          badge: 'Deep Dive',
          deliverables: ['PostgreSQL query & p99 latency profiling', 'Auth, rate-limiting & security hardening', 'Prioritized architectural roadmap']
        }
      ];

      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-6xl mx-auto px-6 lg:px-8 py-12';

      return `
        <div class="${wrap}">
          <div class="font-mono text-[10.5px] text-emerald-500 mb-1">/services</div>
          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white mb-1.5">Engagement Models</h1>
          <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-6">High-leverage engineering sprints tailored to product stage.</p>

          <div class="grid ${mobile ? 'grid-cols-1 gap-3.5' : 'grid-cols-1 md:grid-cols-3 gap-6'}">
            ${models.map(m => `
              <div class="p-5 rounded-2xl ${TW.card} flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-medium">${m.duration}</span>
                    <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[10.5px]">${m.badge}</span>
                  </div>
                  <h2 class="font-display text-base font-bold text-zinc-900 dark:text-white mb-3">${m.name}</h2>
                  <ul class="space-y-2 mb-5">
                    ${m.deliverables.map(d => `
                      <li class="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                        <span class="text-emerald-500 font-bold">✓</span>
                        <span>${d}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
                <button onclick="navPublic('/contact', null, '${m.name}')" class="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold transition">
                  Select ${m.name.split(' ')[0]} Sprint →
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 7. ABOUT & PHILOSOPHY (/about)
    // =========================================================================
    function renderAboutPage(mobile) {
      const pillars = [
        { num: '01', title: 'Type-Safe End-to-End', desc: 'Strict TypeScript contracts from PostgreSQL schemas to React Server Components eliminate whole classes of runtime bugs.' },
        { num: '02', title: 'Sub-50ms Performance', desc: 'Speed builds user trust. Every route is engineered with surgical cache tags, edge middleware, and indexed queries.' },
        { num: '03', title: 'Zero-Downtime Systems', desc: 'Idempotent webhooks, sliding-window rate limiters, and non-blocking migrations ensure effortless production scale.' }
      ];

      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-5xl mx-auto px-6 lg:px-8 py-12';

      return `
        <div class="${wrap}">
          <div class="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400 mb-1">/about</div>
          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white mb-3">Engineering Manifesto</h1>
          <p class="text-xs sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl mb-6">
            I’m Alex Mercer—a full-stack software engineer obsessed with the intersection of systems reliability and refined product design. Over the past 5+ years, I’ve helped startups and engineering teams ship resilient platforms without unnecessary bloat.
          </p>

          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 md:grid-cols-3 gap-5'} mb-6">
            ${pillars.map(p => `
              <div class="p-4 sm:p-5 rounded-2xl ${TW.card}">
                <div class="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400 mb-1">PILLAR ${p.num}</div>
                <div class="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1.5">${p.title}</div>
                <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">${p.desc}</p>
              </div>
            `).join('')}
          </div>

          <div class="flex flex-wrap gap-3">
            <button onclick="downloadResume()" class="py-2.5 px-5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold">
              Download CV ↓
            </button>
            <button onclick="navPublic('/contact')" class="py-2.5 px-5 rounded-xl ${TW.cardInteractive} text-xs font-medium">
              Contact Me →
            </button>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 8. CONTACT & FAQ (/contact) — 2-Column Desktop Split
    // =========================================================================
    function renderContactPage(mobile) {
      const types = ['Startup MVP Sprint', 'Full-Stack Feature Development', 'Technical Advisory & Code Audit'];
      const faqs = [
        { q: 'What is your typical kickoff timeline?', a: 'Most engagements start within 5–7 business days after a brief architectural scoping call.' },
        { q: 'Do you work with existing engineering teams?', a: 'Yes—I embed directly into your GitHub, Linear, and Slack workflows with daily async updates.' },
        { q: 'Who owns the code and IP?', a: 'You retain 100% ownership of all repositories, infrastructure configurations, and documentation.' }
      ];

      const wrap = mobile ? 'px-4 pt-5 pb-6' : 'max-w-5xl mx-auto px-6 lg:px-8 py-12';

      return `
        <div class="${wrap}">
          <div class="font-mono text-[10.5px] text-emerald-500 mb-1">/contact</div>
          <h1 class="font-display ${mobile ? 'text-xl' : 'text-3xl'} font-extrabold text-zinc-900 dark:text-white mb-1.5">Project Inquiry</h1>
          <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-6">Submissions sync directly into the Admin Inquiries Inbox.</p>

          <div class="${mobile ? 'space-y-6' : 'grid grid-cols-12 gap-8 items-start'}">
            <!-- Left: Channels & FAQ -->
            <div class="${mobile ? '' : 'col-span-5 space-y-5'}">
              <div class="grid grid-cols-2 ${mobile ? 'gap-2 mb-5' : 'grid-cols-1 gap-3'}">
                <button onclick="copyText('${escapeHtml(state.settings.contactEmail)}', 'Email copied')" class="p-3.5 rounded-2xl ${TW.cardInteractive} text-left">
                  <div class="font-mono text-[10px] text-zinc-400">DIRECT EMAIL (CLICK TO COPY)</div>
                  <div class="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white truncate mt-0.5">${escapeHtml(state.settings.contactEmail)}</div>
                </button>
                <div class="p-3.5 rounded-2xl ${TW.card}">
                  <div class="font-mono text-[10px] text-zinc-400">RESPONSE SLA</div>
                  <div class="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">&lt; 24 Hours · San Francisco</div>
                </div>
              </div>

              ${!mobile ? `
                <div>
                  <div class="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400 mb-2.5">Frequently Asked</div>
                  <div class="space-y-2">
                    ${faqs.map((f, idx) => {
                      const open = state.openFaqIdx === idx;
                      return `
                        <div class="rounded-2xl ${TW.card} overflow-hidden">
                          <button onclick="toggleFaq(${idx})" class="w-full p-3.5 text-left flex items-center justify-between gap-2 text-xs font-semibold text-zinc-900 dark:text-white">
                            <span>${f.q}</span>
                            <span class="font-mono text-zinc-400">${open ? '−' : '+'}</span>
                          </button>
                          ${open ? `<div class="px-3.5 pb-3.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-white/[0.05] pt-2.5">${f.a}</div>` : ''}
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Right: Inquiry Form -->
            <div class="${mobile ? '' : 'col-span-7'}">
              <form onsubmit="submitInquiryForm(event)" class="space-y-3.5 p-4 sm:p-6 rounded-2xl ${TW.card}">
                <div class="${mobile ? 'space-y-3' : 'grid grid-cols-2 gap-3'}">
                  <div>
                    <label class="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1">Your Name</label>
                    <input id="inq-name" type="text" required placeholder="Elena Rostova" class="${TW.input}" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1">Work Email</label>
                    <input id="inq-email" type="email" required placeholder="elena@company.com" class="${TW.input}" />
                  </div>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Engagement Type</label>
                  <div class="flex flex-wrap gap-1.5">
                    ${types.map(t => `
                      <button type="button" onclick="selectPresetType('${t}')" class="px-3 py-1.5 rounded-lg text-[11px] font-medium border transition ${state.contactPresetType === t ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300'}">
                        ${t}
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1">Estimated Budget</label>
                  <select id="inq-budget" class="${TW.input}">
                    <option>$5k – $15k</option>
                    <option selected>$15k – $30k</option>
                    <option>$30k+</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1">Project Details</label>
                  <textarea id="inq-msg" rows="4" required placeholder="Outline your architecture goals, stack, and target timeline..." class="${TW.input}"></textarea>
                </div>
                <button type="submit" class="w-full py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-95 transition">
                  Send Project Inquiry →
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    function selectPresetType(t) { state.contactPresetType = t; render(); }
    function toggleFaq(idx) { state.openFaqIdx = state.openFaqIdx === idx ? -1 : idx; render(); }

    function submitInquiryForm(e) {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim();
      const email = document.getElementById('inq-email').value.trim();
      const budget = document.getElementById('inq-budget').value;
      const message = document.getElementById('inq-msg').value.trim();

      state.inquiries.unshift({
        id: 'inq_' + Date.now(),
        name,
        email,
        projectType: state.contactPresetType,
        budget,
        status: 'NEW',
        date: 'Just now',
        message
      });

      e.target.reset();
      syncStudioBar();
      showToast('Sent! Added to Admin Inquiries Inbox');
    }

    // --- PUBLIC FOOTER ---
    function renderPublicFooter(mobile) {
      const wrap = mobile ? 'px-4 py-6' : 'max-w-6xl mx-auto px-6 lg:px-8 py-10';
      return `
        <footer class="border-t border-zinc-200/70 dark:border-white/[0.07] bg-zinc-100/60 dark:bg-obsidian-900/60">
          <div class="${wrap}">
            <div class="${mobile ? 'mb-4' : 'flex items-center justify-between gap-8 mb-6'}">
              <div class="${mobile ? 'mb-2.5' : ''}">
                <div class="font-display text-xs sm:text-sm font-bold text-zinc-900 dark:text-white mb-1">Systems Engineering Dispatch</div>
                <p class="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">Deep dives on distributed systems & Next.js. Zero noise.</p>
              </div>
              <form onsubmit="submitNewsletter(event)" class="flex gap-2 ${mobile ? '' : 'w-full max-w-sm'}">
                <input id="sub-email-input" type="email" required placeholder="engineer@domain.com" class="flex-1 min-w-0 px-3 py-2 rounded-xl ${TW.card} text-xs focus:outline-none focus:border-indigo-500" />
                <button type="submit" class="shrink-0 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold">
                  Subscribe
                </button>
              </form>
            </div>

            <div class="pt-4 border-t border-zinc-200/70 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <div class="flex items-center gap-4 font-mono text-[10.5px]">
                <button onclick="downloadResume()" class="hover:text-zinc-900 dark:hover:text-white">CV.pdf</button>
                <button onclick="showToast('Serving dynamic /sitemap.xml')" class="hover:text-zinc-900 dark:hover:text-white">sitemap.xml</button>
                <button onclick="showToast('Serving crawler /robots.txt')" class="hover:text-zinc-900 dark:hover:text-white">robots.txt</button>
                <button onclick="showToast('Serving RSS 2.0 /feed.xml')" class="hover:text-zinc-900 dark:hover:text-white">feed.xml</button>
              </div>
              <button onclick="navAdmin('overview')" class="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
                Admin CMS ↗
              </button>
            </div>
          </div>
        </footer>
      `;
    }

    function submitNewsletter(e) {
      e.preventDefault();
      const input = document.getElementById('sub-email-input');
      const email = input.value.trim();
      if (!email) return;
      state.subscribers.unshift({ id: 'sub_' + Date.now(), email, status: 'Subscribed', date: 'Today' });
      input.value = '';
      showToast('Subscribed! Synced to Admin Subscribers');
    }

    function downloadResume() {
      state.settings.resumeDownloads += 1;
      showToast(`GET /api/resume → ${state.settings.resumeFile} (#${state.settings.resumeDownloads})`);
      if (state.mode === 'admin') render();
    }

    // =========================================================================
    // HEADLESS ADMIN CMS (/admin/*) — DESKTOP SIDEBAR + MOBILE SHELL
    // =========================================================================
    function renderAdminShell(mobile) {
      if (!state.adminLoggedIn) {
        return renderAdminLogin(mobile);
      }

      const unreadCount = state.inquiries.filter(i => i.status === 'NEW').length;
      const tabs = [
        { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'projects', label: 'Projects', icon: 'folder-git-2' },
        { id: 'posts', label: 'Blog CMS', icon: 'file-text' },
        { id: 'content', label: 'Content', icon: 'layers' },
        { id: 'media', label: 'Media', icon: 'image' },
        { id: 'inquiries', label: `Inbox${unreadCount ? ` (${unreadCount})` : ''}`, icon: 'inbox' },
        { id: 'subscribers', label: 'Subscribers', icon: 'users' },
        { id: 'settings', label: 'Settings', icon: 'settings' }
      ];

      if (mobile) {
        return `
          <header class="shrink-0 bg-zinc-950 text-white px-4 pt-2.5 pb-2.5 border-b border-white/10 z-30">
            <div class="flex items-center justify-between mb-2.5">
              <div class="flex items-center gap-2">
                <span class="px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 font-mono text-[10px] font-semibold text-indigo-300">HEADLESS CMS</span>
                <span class="font-display text-xs font-bold tracking-tight">Studio Control</span>
              </div>
              <div class="flex items-center gap-1.5">
                <button onclick="navPublic('/')" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-zinc-200">Live Site ↗</button>
                <button onclick="adminLogout()" class="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400" title="Sign Out">
                  <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>

            <div class="${TW.pillStrip}">
              ${tabs.map(t => {
                const active = state.adminTab === t.id;
                return `
                  <button onclick="navAdmin('${t.id}')" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${active ? 'bg-white text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white hover:bg-white/5'}">
                    ${t.label}
                  </button>
                `;
              }).join('')}
            </div>
          </header>

          <main id="mobile-scroll-area" class="${TW.scrollArea} p-4 pb-20">
            ${renderAdminModule(true)}
          </main>

          ${renderAdminBottomDock()}
        `;
      }

      // DESKTOP ADMIN SHELL WITH PERSISTENT LEFT SIDEBAR (240px)
      return `
        <div class="flex-1 flex max-w-7xl w-full mx-auto">
          <!-- Persistent Left Sidebar -->
          <aside class="w-60 shrink-0 border-r border-zinc-200/80 dark:border-white/[0.08] bg-white/60 dark:bg-obsidian-900/60 backdrop-blur-xl p-4 flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2.5 px-2 py-2 mb-4">
                <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px]">
                  <div class="w-full h-full rounded-[11px] bg-zinc-950 text-white font-mono text-[11px] font-bold flex items-center justify-center">CMS</div>
                </div>
                <div>
                  <div class="font-display text-xs font-bold text-zinc-900 dark:text-white">Studio Control</div>
                  <div class="font-mono text-[10px] text-emerald-500">● requireAdmin()</div>
                </div>
              </div>

              <nav class="space-y-1">
                ${tabs.map(t => {
                  const active = state.adminTab === t.id;
                  return `
                    <button onclick="navAdmin('${t.id}')" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition ${active ? 'bg-indigo-600 text-white shadow-sm font-semibold' : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-white'}">
                      <i data-lucide="${t.icon}" class="w-4 h-4"></i>
                      <span>${t.label}</span>
                    </button>
                  `;
                }).join('')}
              </nav>
            </div>

            <div class="space-y-2 pt-4 border-t border-zinc-200/80 dark:border-white/[0.08]">
              <button onclick="navPublic('/')" class="w-full py-2 px-3 rounded-xl ${TW.cardInteractive} text-xs font-medium flex items-center justify-between">
                <span>View Public Site</span>
                <span>↗</span>
              </button>
              <button onclick="adminLogout()" class="w-full py-2 px-3 rounded-xl text-xs text-rose-500 hover:bg-rose-500/10 flex items-center gap-2">
                <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          <!-- Main Desktop Admin Content -->
          <main id="admin-scroll-area" class="flex-1 p-6 lg:p-8 overflow-y-auto">
            ${renderAdminModule(false)}
          </main>
        </div>
      `;
    }

    function renderAdminBottomDock() {
      const dockItems = [
        { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'projects', label: 'Projects', icon: 'folder-git-2' },
        { id: 'posts', label: 'Posts', icon: 'file-text' },
        { id: 'content', label: 'Content', icon: 'layers' },
        { id: 'settings', label: 'Settings', icon: 'settings' }
      ];

      return `
        <div class="absolute bottom-2.5 inset-x-3.5 z-30 pointer-events-none flex justify-center">
          <nav class="pointer-events-auto w-full max-w-[348px] px-1.5 py-1.5 rounded-2xl bg-white/85 dark:bg-obsidian-900/85 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 shadow-2xl flex items-center justify-between">
            ${dockItems.map(it => {
              const active = state.adminTab === it.id;
              return `
                <button onclick="navAdmin('${it.id}')" class="flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${active ? 'bg-indigo-600 text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}">
                  <i data-lucide="${it.icon}" class="w-3.5 h-3.5"></i>
                  <span class="text-[9.5px] font-medium tracking-tight">${it.label}</span>
                </button>
              `;
            }).join('')}
          </nav>
        </div>
      `;
    }

    // --- /admin/login ---
    function renderAdminLogin(mobile) {
      return `
        <div class="flex-1 flex flex-col items-center justify-center px-5 py-12">
          <div class="w-full max-w-sm p-6 rounded-3xl ${TW.card}">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px] mb-4">
              <div class="w-full h-full rounded-[15px] bg-zinc-950 text-white font-mono text-xs font-bold flex items-center justify-center">CMS</div>
            </div>
            <div class="font-mono text-[10.5px] text-indigo-500 mb-0.5">/admin/login · requireAdmin()</div>
            <h1 class="font-display text-lg font-extrabold text-zinc-900 dark:text-white mb-1">Administrator Access</h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400 mb-4">Public sign-up disabled. Rate-limited session authentication.</p>

            <form onsubmit="adminLogin(event)" class="space-y-3">
              <div>
                <label class="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1">Admin Email</label>
                <input type="email" value="alex@mercer.dev" required class="${TW.input}" />
              </div>
              <div>
                <label class="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1">Password</label>
                <input type="password" value="••••••••••••" required class="${TW.input}" />
              </div>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 transition">
                Demo Auto-Fill & Sign In →
              </button>
            </form>
          </div>
          <button onclick="navPublic('/')" class="mt-4 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white text-center">
            ← Return to Public Portfolio
          </button>
        </div>
      `;
    }

    function adminLogin(e) { e.preventDefault(); state.adminLoggedIn = true; syncStudioBar(); showToast('Session verified via requireAdmin()'); render(); }
    function adminLogout() { state.adminLoggedIn = false; syncStudioBar(); render(); }

    function renderAdminModule(mobile) {
      switch (state.adminTab) {
        case 'overview': return renderAdminOverview(mobile);
        case 'projects': return renderAdminProjects(mobile);
        case 'posts': return renderAdminPosts(mobile);
        case 'content': return renderAdminContent(mobile);
        case 'media': return renderAdminMedia(mobile);
        case 'inquiries': return renderAdminInquiries(mobile);
        case 'subscribers': return renderAdminSubscribers(mobile);
        case 'settings': return renderAdminSettings(mobile);
        default: return renderAdminOverview(mobile);
      }
    }

    // --- 1. ADMIN OVERVIEW (/admin) ---
    function renderAdminOverview(mobile) {
      const totalViews = state.posts.reduce((acc, p) => acc + p.views, 0);
      const unreadInq = state.inquiries.filter(i => i.status === 'NEW').length;
      const activeSubs = state.subscribers.filter(s => s.status === 'Subscribed').length;
      const topPosts = [...state.posts].filter(p => p.status === 'PUBLISHED').sort((a, b) => b.views - a.views).slice(0, 3);

      return `
        <div class="space-y-5">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Telemetry & Overview</h1>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Real-time database & cache status</p>
            </div>
            <span class="font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">● Tags Synced</span>
          </div>

          <div class="grid ${mobile ? 'grid-cols-2 gap-2.5' : 'grid-cols-5 gap-4'}">
            <button onclick="navAdmin('projects')" class="p-4 rounded-2xl ${TW.cardInteractive} text-left">
              <div class="text-xs text-zinc-500 dark:text-zinc-400">Projects</div>
              <div class="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">${state.projects.length}</div>
            </button>
            <button onclick="navAdmin('posts')" class="p-4 rounded-2xl ${TW.cardInteractive} text-left">
              <div class="text-xs text-zinc-500 dark:text-zinc-400">Articles</div>
              <div class="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">${state.posts.length}</div>
            </button>
            <button onclick="navAdmin('posts')" class="p-4 rounded-2xl ${TW.cardInteractive} text-left">
              <div class="text-xs text-zinc-500 dark:text-zinc-400">Blog Views</div>
              <div class="font-mono text-2xl font-bold text-indigo-500 mt-1">${totalViews.toLocaleString()}</div>
            </button>
            <button onclick="navAdmin('inquiries')" class="p-4 rounded-2xl ${TW.cardInteractive} text-left">
              <div class="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span>Inquiries</span>
                ${unreadInq ? `<span class="px-1.5 py-0.5 rounded-full bg-emerald-500 text-zinc-950 font-mono text-[9.5px] font-bold">${unreadInq} NEW</span>` : ''}
              </div>
              <div class="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">${state.inquiries.length}</div>
            </button>
            <button onclick="navAdmin('subscribers')" class="p-4 rounded-2xl ${TW.cardInteractive} text-left ${mobile ? 'col-span-2' : ''}">
              <div class="text-xs text-zinc-500 dark:text-zinc-400">Subscribers</div>
              <div class="font-mono text-2xl font-bold text-emerald-500 mt-1">${activeSubs}</div>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2.5">
            <button onclick="navAdmin('projects', 'project-form', null)" class="py-2.5 px-3 rounded-xl bg-indigo-600 text-white text-xs font-semibold text-center">+ New Project</button>
            <button onclick="navAdmin('posts', 'post-form', null)" class="py-2.5 px-3 rounded-xl ${TW.cardInteractive} text-xs font-semibold text-center">+ New Article</button>
            <button onclick="exportSubscribersCsv()" class="py-2.5 px-3 rounded-xl ${TW.cardInteractive} text-xs font-semibold text-center">Export CSV</button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-4' : 'grid-cols-2 gap-6'}">
            <div class="p-4 rounded-2xl ${TW.card}">
              <div class="flex items-center justify-between mb-3">
                <h2 class="font-display text-sm font-bold text-zinc-900 dark:text-white">Recent Inquiries</h2>
                <button onclick="navAdmin('inquiries')" class="text-xs text-indigo-500 dark:text-indigo-400 font-medium">View All →</button>
              </div>
              <div class="divide-y divide-zinc-100 dark:divide-white/[0.06]">
                ${state.inquiries.slice(0, 3).map(inq => `
                  <div class="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="text-xs font-semibold text-zinc-900 dark:text-white truncate">${escapeHtml(inq.name)}</span>
                        <span class="px-1.5 py-0.2 rounded bg-emerald-500/15 font-mono text-[9.5px] text-emerald-600 dark:text-emerald-300">${inq.status}</span>
                      </div>
                      <div class="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">${escapeHtml(inq.projectType)} · ${escapeHtml(inq.budget)}</div>
                    </div>
                    <a href="mailto:${escapeHtml(inq.email)}" onclick="showToast('Launching mailto:${escapeHtml(inq.email)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.08] text-[11px] font-medium">Reply</a>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="p-4 rounded-2xl ${TW.card}">
              <h2 class="font-display text-sm font-bold text-zinc-900 dark:text-white mb-3">Top Articles by Views</h2>
              <div class="space-y-2.5">
                ${topPosts.map((p, idx) => `
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <span class="font-mono text-[11px] text-indigo-400">0${idx + 1}</span>
                      <span class="text-zinc-800 dark:text-zinc-200 truncate">${escapeHtml(p.title)}</span>
                    </div>
                    <span class="shrink-0 font-mono text-xs text-zinc-500 dark:text-zinc-400">${p.views.toLocaleString()}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // --- 2. ADMIN PROJECTS (/admin/projects) ---
    function renderAdminProjects(mobile) {
      if (state.adminSubView === 'project-form') {
        const editing = state.projects.find(p => p.id === state.editingItemId);
        return `
          <div class="max-w-2xl space-y-4">
            <div class="flex items-center justify-between">
              <button onclick="navAdmin('projects')" class="text-xs font-medium text-zinc-500 dark:text-zinc-400">← Back to Projects</button>
              <span class="font-mono text-[10.5px] text-indigo-400">${editing ? 'EDITING PROJECT' : 'NEW PROJECT'}</span>
            </div>
            <h1 class="font-display text-xl font-extrabold text-zinc-900 dark:text-white">${editing ? 'Edit Project' : 'Create Project'}</h1>

            <form onsubmit="saveProjectForm(event)" class="space-y-3.5 p-5 rounded-2xl ${TW.card}">
              <div>
                <label class="block text-[11px] font-medium mb-1">Project Title</label>
                <input id="pf-title" type="text" required value="${editing ? escapeHtml(editing.title) : ''}" placeholder="e.g. HyperScale Stream Router" class="${TW.input}" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-medium mb-1">Category</label>
                  <select id="pf-cat" class="${TW.input}">
                    <option ${editing?.category === 'Full-Stack' ? 'selected' : ''}>Full-Stack</option>
                    <option ${editing?.category === 'Backend & API' ? 'selected' : ''}>Backend & API</option>
                    <option ${editing?.category === 'AI & ML' ? 'selected' : ''}>AI & ML</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-medium mb-1">Publish Status</label>
                  <select id="pf-status" class="${TW.input}">
                    <option value="PUBLISHED" ${editing?.status === 'PUBLISHED' ? 'selected' : ''}>PUBLISHED</option>
                    <option value="DRAFT" ${editing?.status === 'DRAFT' ? 'selected' : ''}>DRAFT</option>
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-medium mb-1">Impact Metric Badge</label>
                  <input id="pf-metric" type="text" required value="${editing ? escapeHtml(editing.metric) : '-50% P99 Latency'}" class="${TW.input} font-mono" />
                </div>
                <div>
                  <label class="block text-[11px] font-medium mb-1">Tech Stack (comma separated)</label>
                  <input id="pf-tech" type="text" value="${editing ? escapeHtml(editing.tech.join(', ')) : 'Next.js, TypeScript, PostgreSQL'}" class="${TW.input} font-mono" />
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-medium mb-1">Summary</label>
                <textarea id="pf-summary" rows="2" required class="${TW.input}">${editing ? escapeHtml(editing.summary) : ''}</textarea>
              </div>
              <label class="flex items-center gap-2 text-xs pt-1">
                <input id="pf-featured" type="checkbox" ${editing?.featured ?? true ? 'checked' : ''} class="accent-indigo-500" />
                <span>Pin as Featured on Public Homepage</span>
              </label>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                Save & Revalidate Cache
              </button>
            </form>
          </div>
        `;
      }

      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Projects (${state.projects.length})</h1>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Tap status pill to publish/unpublish live</p>
            </div>
            <button onclick="navAdmin('projects', 'project-form', null)" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
              + New Project
            </button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 lg:grid-cols-2 gap-4'}">
            ${state.projects.map(p => `
              <div class="p-4 rounded-2xl ${TW.card}">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <div class="flex items-center gap-2">
                    <button onclick="toggleProjectStatus('${p.id}')" class="px-2 py-0.5 rounded font-mono text-[10px] font-bold ${p.status === 'PUBLISHED' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25' : 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/25'}">
                      ${p.status} ↻
                    </button>
                    <span class="text-xs text-zinc-400">${escapeHtml(p.category)}</span>
                  </div>
                  <button onclick="toggleProjectFeatured('${p.id}')" class="text-base ${p.featured ? 'text-amber-400' : 'text-zinc-500'}" title="Toggle Featured">★</button>
                </div>
                <div class="text-sm font-bold text-zinc-900 dark:text-white">${escapeHtml(p.title)}</div>
                <div class="font-mono text-[11px] text-zinc-400 mb-3">/projects/${escapeHtml(p.slug)}</div>

                <div class="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-white/[0.06]">
                  <button onclick="navPublic('/projects/:slug', '${p.slug}')" class="text-xs text-indigo-500 dark:text-indigo-400 font-medium">Live Preview ↗</button>
                  <div class="flex items-center gap-2">
                    <button onclick="navAdmin('projects', 'project-form', '${p.id}')" class="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium">Edit</button>
                    <button onclick="deleteProject('${p.id}')" class="px-3 py-1 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10">Delete</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function toggleProjectStatus(id) {
      const p = state.projects.find(item => item.id === id);
      if (p) { p.status = p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED'; showToast(`Status → ${p.status}`); render(); }
    }
    function toggleProjectFeatured(id) {
      const p = state.projects.find(item => item.id === id);
      if (p) { p.featured = !p.featured; showToast(p.featured ? 'Pinned to homepage' : 'Unpinned'); render(); }
    }
    function saveProjectForm(e) {
      e.preventDefault();
      const title = document.getElementById('pf-title').value.trim();
      const category = document.getElementById('pf-cat').value;
      const status = document.getElementById('pf-status').value;
      const metric = document.getElementById('pf-metric').value.trim();
      const summary = document.getElementById('pf-summary').value.trim();
      const tech = document.getElementById('pf-tech').value.split(',').map(s => s.trim()).filter(Boolean);
      const featured = document.getElementById('pf-featured').checked;
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

      if (state.editingItemId) {
        const idx = state.projects.findIndex(p => p.id === state.editingItemId);
        if (idx !== -1) state.projects[idx] = { ...state.projects[idx], title, slug, category, status, metric, summary, tech, featured };
        showToast('Project updated & revalidated');
      } else {
        state.projects.unshift({
          id: 'p_' + Date.now(), slug, title, category, metric, secondaryMetric: '99.99% SLA', featured, status, accent: 'indigo', summary, tech,
          liveUrl: 'https://demo.mercer.dev', repoUrl: 'https://github.com/alexmercer/' + slug,
          problem: 'Legacy bottlenecks required a resilient distributed architecture.',
          architecture: 'Engineered modular service boundaries and surgical edge caching.',
          execution: 'Shipped with full observability and zero downtime.',
          outcome: 'Delivered immediate latency reductions and higher throughput.'
        });
        showToast('Project created & synced');
      }
      navAdmin('projects');
    }
    function deleteProject(id) { state.projects = state.projects.filter(p => p.id !== id); showToast('Project removed'); render(); }

    // --- 3. ADMIN BLOG CMS (/admin/posts) ---
    function renderAdminPosts(mobile) {
      if (state.adminSubView === 'post-form') {
        const editing = state.posts.find(p => p.id === state.editingItemId);
        return `
          <div class="max-w-2xl space-y-4">
            <div class="flex items-center justify-between">
              <button onclick="navAdmin('posts')" class="text-xs font-medium text-zinc-500 dark:text-zinc-400">← Back to Articles</button>
              <span class="font-mono text-[10.5px] text-emerald-400">TIPTAP WYSIWYG</span>
            </div>
            <h1 class="font-display text-xl font-extrabold text-zinc-900 dark:text-white">${editing ? 'Edit Article' : 'Compose Article'}</h1>

            <form onsubmit="savePostForm(event)" class="space-y-3.5 p-5 rounded-2xl ${TW.card}">
              <div>
                <label class="block text-[11px] font-medium mb-1">Article Title</label>
                <input id="bf-title" type="text" required value="${editing ? escapeHtml(editing.title) : ''}" placeholder="Distributed Consensus in Practice..." class="${TW.input}" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-[11px] font-medium mb-1">Status</label>
                  <select id="bf-status" class="${TW.input}">
                    <option value="PUBLISHED" ${editing?.status === 'PUBLISHED' ? 'selected' : ''}>PUBLISHED</option>
                    <option value="DRAFT" ${editing?.status === 'DRAFT' ? 'selected' : ''}>DRAFT</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-medium mb-1">Tags (comma separated)</label>
                  <input id="bf-tags" type="text" value="${editing ? escapeHtml(editing.tags.join(', ')) : 'Architecture, Next.js'}" class="${TW.input} font-mono" />
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-medium mb-1">Excerpt</label>
                <textarea id="bf-excerpt" rows="2" required class="${TW.input}">${editing ? escapeHtml(editing.excerpt) : ''}</textarea>
              </div>
              <div>
                <label class="block text-[11px] font-medium mb-1">Tiptap Rich Editor</label>
                <div class="rounded-xl border border-zinc-200 dark:border-white/10 overflow-hidden">
                  <div class="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-100 dark:bg-white/[0.05] border-b border-zinc-200 dark:border-white/10 font-mono text-[11px]">
                    <button type="button" onclick="showToast('Bold applied')" class="px-1.5 py-0.5 rounded hover:bg-white/10 font-bold">B</button>
                    <button type="button" onclick="showToast('Italic applied')" class="px-1.5 py-0.5 rounded hover:bg-white/10 italic">I</button>
                    <button type="button" onclick="showToast('H2 heading')" class="px-1.5 py-0.5 rounded hover:bg-white/10">H2</button>
                    <button type="button" onclick="showToast('Code block')" class="px-1.5 py-0.5 rounded hover:bg-white/10">&lt;/&gt;</button>
                    <button type="button" onclick="showToast('Blockquote')" class="px-1.5 py-0.5 rounded hover:bg-white/10">“”</button>
                  </div>
                  <textarea id="bf-content" rows="5" required class="w-full p-3.5 bg-zinc-50 dark:bg-obsidian-950 text-xs sm:text-sm focus:outline-none">${editing ? escapeHtml(editing.content) : 'Write your technical deep dive here...'}</textarea>
                </div>
              </div>
              <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                Save & Revalidate Blog
              </button>
            </form>
          </div>
        `;
      }

      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Blog CMS (${state.posts.length})</h1>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Tap status badge to toggle live visibility</p>
            </div>
            <button onclick="navAdmin('posts', 'post-form', null)" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
              + Write Article
            </button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 lg:grid-cols-2 gap-4'}">
            ${state.posts.map(post => `
              <div class="p-4 rounded-2xl ${TW.card}">
                <div class="flex items-center justify-between mb-2">
                  <button onclick="togglePostStatus('${post.id}')" class="px-2 py-0.5 rounded font-mono text-[10px] font-bold ${post.status === 'PUBLISHED' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25' : 'bg-zinc-500/15 text-zinc-500 dark:text-zinc-300'}">
                    ${post.status} ↻
                  </button>
                  <span class="font-mono text-[11px] text-zinc-400">${post.views.toLocaleString()} views · ♥ ${post.likes}</span>
                </div>
                <div class="text-sm font-bold text-zinc-900 dark:text-white leading-snug mb-2.5">${escapeHtml(post.title)}</div>
                <div class="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-white/[0.06]">
                  ${post.status === 'PUBLISHED'
                    ? `<button onclick="navPublic('/blog/:slug', '${post.slug}')" class="text-xs text-indigo-500 dark:text-indigo-400 font-medium">Read Live ↗</button>`
                    : `<span class="text-xs text-zinc-400">Draft only</span>`
                  }
                  <div class="flex items-center gap-2">
                    <button onclick="navAdmin('posts', 'post-form', '${post.id}')" class="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium">Edit</button>
                    <button onclick="deletePost('${post.id}')" class="px-3 py-1 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10">Delete</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function togglePostStatus(id) {
      const p = state.posts.find(item => item.id === id);
      if (p) { p.status = p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED'; showToast(`Article → ${p.status}`); render(); }
    }
    function savePostForm(e) {
      e.preventDefault();
      const title = document.getElementById('bf-title').value.trim();
      const status = document.getElementById('bf-status').value;
      const tags = document.getElementById('bf-tags').value.split(',').map(s => s.trim()).filter(Boolean);
      const excerpt = document.getElementById('bf-excerpt').value.trim();
      const content = document.getElementById('bf-content').value.trim();
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const readingTime = `${Math.max(1, Math.ceil(content.split(/\s+/).length / 180))} min read`;

      if (state.editingItemId) {
        const idx = state.posts.findIndex(p => p.id === state.editingItemId);
        if (idx !== -1) state.posts[idx] = { ...state.posts[idx], title, slug, status, tags, excerpt, content, readingTime };
        showToast('Article updated');
      } else {
        state.posts.unshift({ id: 'b_' + Date.now(), slug, title, date: 'Nov 21, 2026', readingTime, status, views: 1, likes: 0, tags, excerpt, content, codeSnippet: null });
        showToast('Article published');
      }
      navAdmin('posts');
    }
    function deletePost(id) { state.posts = state.posts.filter(p => p.id !== id); showToast('Article deleted'); render(); }

    // --- 4. CONTENT MANAGER (/admin/content) ---
    function renderAdminContent(mobile) {
      const subTabs = [
        { id: 'services', label: 'Services' },
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Career' },
        { id: 'testimonials', label: 'Quotes' }
      ];

      return `
        <div class="max-w-3xl space-y-4">
          <div>
            <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Homepage Content Blocks</h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">No-code structured homepage sections</p>
          </div>

          <div class="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl ${TW.card}">
            ${subTabs.map(t => `
              <button onclick="setAdminContentTab('${t.id}')" class="py-2 rounded-xl text-xs font-semibold transition ${state.adminContentTab === t.id ? 'bg-indigo-600 text-white' : 'text-zinc-500 dark:text-zinc-400'}">
                ${t.label}
              </button>
            `).join('')}
          </div>

          ${state.adminContentTab === 'services' ? `
            <div class="space-y-2.5">
              ${state.services.map(s => `
                <div class="p-3.5 rounded-2xl ${TW.card} flex items-start justify-between gap-2">
                  <div>
                    <div class="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">${s.num} · ${escapeHtml(s.title)}</div>
                    <div class="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">${escapeHtml(s.desc)}</div>
                  </div>
                  <button onclick="removeContentItem('services', '${s.id}')" class="text-xs text-rose-500 px-2 py-1">✕</button>
                </div>
              `).join('')}
              <form onsubmit="addQuickItem(event, 'service')" class="flex gap-2 pt-1">
                <input id="quick-service-title" type="text" required placeholder="Add new capability..." class="flex-1 px-3.5 py-2.5 rounded-xl ${TW.card} text-xs" />
                <button type="submit" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">+ Add</button>
              </form>
            </div>
          ` : ''}

          ${state.adminContentTab === 'skills' ? `
            <div class="space-y-3">
              <div class="flex flex-wrap gap-2 p-4 rounded-2xl ${TW.card}">
                ${state.skills.map(sk => `
                  <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium">
                    <span>${escapeHtml(sk.name)}</span>
                    <button onclick="removeContentItem('skills', '${sk.id}')" class="text-zinc-400 hover:text-rose-500">×</button>
                  </span>
                `).join('')}
              </div>
              <form onsubmit="addQuickItem(event, 'skill')" class="flex gap-2">
                <input id="quick-skill-name" type="text" required placeholder="Add tech (e.g. Kubernetes)..." class="flex-1 px-3.5 py-2.5 rounded-xl ${TW.card} text-xs" />
                <button type="submit" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">+ Add</button>
              </form>
            </div>
          ` : ''}

          ${state.adminContentTab === 'experience' ? `
            <div class="space-y-2.5">
              ${state.experiences.map(e => `
                <div class="p-3.5 rounded-2xl ${TW.card} flex items-start justify-between">
                  <div>
                    <div class="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">${escapeHtml(e.role)}</div>
                    <div class="text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(e.company)} · ${escapeHtml(e.period)}</div>
                  </div>
                  <button onclick="removeContentItem('experiences', '${e.id}')" class="text-xs text-rose-500 px-2 py-1">✕</button>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${state.adminContentTab === 'testimonials' ? `
            <div class="space-y-2.5">
              ${state.testimonials.map(t => `
                <div class="p-3.5 rounded-2xl ${TW.card} flex items-start justify-between gap-2">
                  <div>
                    <div class="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">${escapeHtml(t.author)} · ${escapeHtml(t.company)}</div>
                    <div class="text-xs text-zinc-500 dark:text-zinc-400 italic mt-0.5">“${escapeHtml(t.quote)}”</div>
                  </div>
                  <button onclick="removeContentItem('testimonials', '${t.id}')" class="text-xs text-rose-500 px-2 py-1">✕</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    function setAdminContentTab(tab) { state.adminContentTab = tab; render(); }
    function removeContentItem(col, id) { state[col] = state[col].filter(i => i.id !== id); showToast('Removed & revalidated'); render(); }
    function addQuickItem(e, type) {
      e.preventDefault();
      if (type === 'skill') {
        const val = document.getElementById('quick-skill-name').value.trim();
        if (!val) return;
        state.skills.push({ id: 'sk_' + Date.now(), category: 'Cloud & DevOps', name: val, pct: 92 });
        showToast(`Added ${val}`);
      } else {
        const val = document.getElementById('quick-service-title').value.trim();
        if (!val) return;
        state.services.push({ id: 's_' + Date.now(), num: '0' + (state.services.length + 1), title: val, sprint: '2–4 Wks', desc: 'Bespoke systems architecture and implementation.', badges: ['TypeScript', 'Edge'] });
        showToast(`Added capability: ${val}`);
      }
      render();
    }

    // --- 5. MEDIA LIBRARY (/admin/media) ---
    function renderAdminMedia(mobile) {
      return `
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Media Library</h1>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Unified StorageProvider (S3 / Cloudinary)</p>
            </div>
            <button onclick="simulateMediaUpload()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
              + Upload Asset
            </button>
          </div>

          <div class="grid ${mobile ? 'grid-cols-2 gap-2.5' : 'grid-cols-2 sm:grid-cols-4 gap-4'}">
            ${state.media.map(m => `
              <div class="p-3.5 rounded-2xl ${TW.card} flex flex-col justify-between">
                <div>
                  <div class="h-20 rounded-xl bg-zinc-950 border border-white/10 flex flex-col items-center justify-center font-mono text-[10px] text-zinc-400 mb-2.5">
                    <span class="text-indigo-400 font-semibold">${m.type.includes('PDF') ? 'PDF' : 'WEBP'}</span>
                    <span class="text-[9px] text-zinc-500 mt-0.5">${m.provider}</span>
                  </div>
                  <div class="text-xs font-semibold text-zinc-900 dark:text-white truncate">${escapeHtml(m.name)}</div>
                  <div class="font-mono text-[10px] text-zinc-400 mt-0.5">${m.size}</div>
                </div>
                <div class="flex items-center gap-1.5 mt-3 pt-2 border-t border-zinc-100 dark:border-white/[0.06]">
                  <button onclick="copyText('${escapeHtml(m.url)}', 'CDN URL copied')" class="flex-1 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-[11px] font-medium">
                    Copy URL
                  </button>
                  <button onclick="deleteMedia('${m.id}')" class="px-2 py-1.5 rounded-lg text-[11px] text-rose-500">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function simulateMediaUpload() {
      state.media.unshift({
        id: 'm_' + Date.now(), name: `architecture-blueprint-${state.media.length + 1}.webp`, type: 'IMAGE/WEBP', size: '208 KB',
        provider: 'Cloudinary', url: `https://cdn.mercer.dev/media/blueprint-${state.media.length + 1}.webp`
      });
      showToast('Asset uploaded via StorageProvider');
      render();
    }
    function deleteMedia(id) { state.media = state.media.filter(m => m.id !== id); showToast('Asset deleted'); render(); }

    // --- 6. INQUIRIES INBOX (/admin/inquiries) ---
    function renderAdminInquiries(mobile) {
      const statuses = ['ALL', 'NEW', 'READ', 'REPLIED', 'ARCHIVED'];
      const filtered = state.inquiryFilter === 'ALL'
        ? state.inquiries
        : state.inquiries.filter(i => i.status === state.inquiryFilter);

      return `
        <div class="space-y-4">
          <div>
            <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Inquiries Inbox</h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">Triage leads submitted from /contact</p>
          </div>

          <div class="${TW.pillStrip} pb-1">
            ${statuses.map(st => {
              const count = st === 'ALL' ? state.inquiries.length : state.inquiries.filter(i => i.status === st).length;
              const active = state.inquiryFilter === st;
              return `
                <button onclick="setInquiryFilter('${st}')" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium ${active ? 'bg-indigo-600 text-white' : `${TW.card} text-zinc-500 dark:text-zinc-300`}">
                  ${st} (${count})
                </button>
              `;
            }).join('')}
          </div>

          <div class="grid ${mobile ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 lg:grid-cols-2 gap-4'}">
            ${filtered.map(inq => `
              <div class="p-4 rounded-2xl ${TW.card} flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div class="text-sm font-bold text-zinc-900 dark:text-white">${escapeHtml(inq.name)}</div>
                      <div class="text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(inq.email)} · ${inq.date}</div>
                    </div>
                    <select onchange="updateInquiryStatus('${inq.id}', this.value)" class="px-2 py-1 rounded-lg bg-zinc-100 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-[10.5px]">
                      ${['NEW', 'READ', 'REPLIED', 'ARCHIVED'].map(opt => `<option value="${opt}" ${inq.status === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                    </select>
                  </div>
                  <div class="flex gap-1.5 mb-2.5">
                    <span class="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[10.5px] font-medium">${escapeHtml(inq.projectType)}</span>
                    <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 font-mono text-[10.5px]">${escapeHtml(inq.budget)}</span>
                  </div>
                  <p class="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3.5">${escapeHtml(inq.message)}</p>
                </div>
                <div class="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-white/[0.06]">
                  <a href="mailto:${escapeHtml(inq.email)}" onclick="updateInquiryStatus('${inq.id}', 'REPLIED')" class="text-xs font-semibold text-indigo-500 dark:text-indigo-400">Reply via Email ↗</a>
                  <button onclick="deleteInquiry('${inq.id}')" class="text-xs text-rose-500">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function setInquiryFilter(st) { state.inquiryFilter = st; render(); }
    function updateInquiryStatus(id, status) {
      const inq = state.inquiries.find(i => i.id === id);
      if (inq) { inq.status = status; syncStudioBar(); showToast(`Status → ${status}`); render(); }
    }
    function deleteInquiry(id) { state.inquiries = state.inquiries.filter(i => i.id !== id); syncStudioBar(); showToast('Inquiry deleted'); render(); }

    // --- 7. SUBSCRIBERS (/admin/subscribers) ---
    function renderAdminSubscribers(mobile) {
      const list = state.subscribers.filter(s => s.email.toLowerCase().includes(state.subscriberSearch.toLowerCase()));
      return `
        <div class="max-w-3xl space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Subscribers</h1>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">/api/admin/subscribers/export</p>
            </div>
            <button onclick="exportSubscribersCsv()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
              Export CSV
            </button>
          </div>

          <input type="text" value="${escapeHtml(state.subscriberSearch)}" oninput="searchSubscribers(this.value)" placeholder="Search subscriber email..." class="${TW.input}" />

          <div class="divide-y divide-zinc-100 dark:divide-white/[0.06] rounded-2xl ${TW.card} px-4">
            ${list.map(sub => `
              <div class="py-3.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white truncate">${escapeHtml(sub.email)}</div>
                  <div class="text-[11px] text-zinc-400">Added ${sub.date}</div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button onclick="toggleSubStatus('${sub.id}')" class="px-3 py-1 rounded-full text-[11px] font-semibold ${sub.status === 'Subscribed' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25' : 'bg-zinc-500/15 text-zinc-500'}">
                    ${sub.status}
                  </button>
                  <button onclick="deleteSubscriber('${sub.id}')" class="text-xs text-rose-500 px-1.5">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function searchSubscribers(val) { state.subscriberSearch = val; render(); }
    function toggleSubStatus(id) {
      const sub = state.subscribers.find(s => s.id === id);
      if (sub) { sub.status = sub.status === 'Subscribed' ? 'Unsubscribed' : 'Subscribed'; showToast(`Status → ${sub.status}`); render(); }
    }
    function deleteSubscriber(id) { state.subscribers = state.subscribers.filter(s => s.id !== id); showToast('Subscriber removed'); render(); }
    function exportSubscribersCsv() {
      const csv = 'email,status,date\n' + state.subscribers.map(s => `${s.email},${s.status},${s.date}`).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'subscribers.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported subscribers.csv (${state.subscribers.length} rows)`);
    }

    // --- 8. SETTINGS & RESUME (/admin/settings) ---
    function renderAdminSettings(mobile) {
      return `
        <div class="max-w-3xl space-y-4">
          <div>
            <h1 class="font-display ${mobile ? 'text-base' : 'text-2xl'} font-extrabold text-zinc-900 dark:text-white">Site Settings & Resume</h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">Edits update public portfolio instantaneously</p>
          </div>

          <form onsubmit="saveSiteSettings(event)" class="space-y-3.5 p-5 rounded-2xl ${TW.card}">
            <div class="flex items-center justify-between pb-2.5 border-b border-zinc-100 dark:border-white/[0.06]">
              <span class="text-xs sm:text-sm font-semibold">Availability Status Pill</span>
              <input id="set-avail" type="checkbox" ${state.settings.available ? 'checked' : ''} class="w-4 h-4 accent-emerald-500" />
            </div>
            <div class="grid ${mobile ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-3'}">
              <div>
                <label class="block text-[11px] font-medium mb-1">Availability Badge Copy</label>
                <input id="set-avail-text" type="text" value="${escapeHtml(state.settings.availabilityText)}" class="${TW.input}" />
              </div>
              <div>
                <label class="block text-[11px] font-medium mb-1">Public Contact Email</label>
                <input id="set-email" type="email" value="${escapeHtml(state.settings.contactEmail)}" class="${TW.input}" />
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-medium mb-1">Hero Headline</label>
              <input id="set-headline" type="text" value="${escapeHtml(state.settings.heroHeadline)}" class="${TW.input}" />
            </div>
            <div>
              <label class="block text-[11px] font-medium mb-1">Hero Subtitle</label>
              <textarea id="set-subtitle" rows="2" class="${TW.input}">${escapeHtml(state.settings.heroSubtitle)}</textarea>
            </div>
            <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
              Save & Purge Cache Tag: settings
            </button>
          </form>

          <div class="p-5 rounded-2xl ${TW.card}">
            <div class="flex items-center justify-between mb-1">
              <span class="text-xs sm:text-sm font-bold">Active Curriculum Vitae</span>
              <span class="font-mono text-xs text-emerald-500">${state.settings.resumeDownloads} downloads</span>
            </div>
            <div class="font-mono text-xs text-zinc-400 mb-3.5">${escapeHtml(state.settings.resumeFile)}</div>
            <div class="grid grid-cols-2 gap-2.5">
              <button onclick="downloadResume()" class="py-2.5 rounded-xl bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium">
                Test /api/resume
              </button>
              <button onclick="replaceResume()" class="py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                Upload New PDF
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function saveSiteSettings(e) {
      e.preventDefault();
      state.settings.available = document.getElementById('set-avail').checked;
      state.settings.availabilityText = document.getElementById('set-avail-text').value.trim();
      state.settings.contactEmail = document.getElementById('set-email').value.trim();
      state.settings.heroHeadline = document.getElementById('set-headline').value.trim();
      state.settings.heroSubtitle = document.getElementById('set-subtitle').value.trim();
      showToast('Settings saved! Public hero updated');
    }

    function replaceResume() {
      state.settings.resumeFile = 'Alex_Mercer_Staff_CV_v2.pdf';
      showToast('Uploaded new Resume PDF to /api/resume');
      render();
    }

    // =========================================================================
    // MASTER RENDER LOOP (Renders either iPhone 15 Pro Frame or Full Desktop)
    // =========================================================================
    function render() {
      const stage = document.getElementById('stage-wrapper');
      if (!stage) return;

      const mobile = isMobileSimulated();
      const statusBarClasses = state.theme === 'dark'
        ? 'bg-obsidian-950 text-white'
        : 'bg-[#FAFAFA] text-zinc-900';
      const homeBarClasses = state.theme === 'dark'
        ? 'bg-obsidian-950'
        : 'bg-[#FAFAFA]';

      const appContent = state.mode === 'public'
        ? renderPublicShell(mobile)
        : renderAdminShell(mobile);

      if (mobile) {
        stage.className = 'flex-1 flex flex-col items-center justify-center py-5 px-3';
        stage.innerHTML = `
          <!-- REALISTIC IPHONE 15 PRO TITANIUM FRAME (390x844) -->
          <div class="w-[390px] h-[844px] max-w-full max-h-[82vh] rounded-[48px] max-[430px]:rounded-[34px] relative overflow-hidden flex flex-col bg-zinc-950 ring-2 ring-zinc-800 border-[9px] border-[#121215] shadow-[0_0_0_2px_#3F3F46,0_35px_90px_-15px_rgba(0,0,0,0.88),0_0_65px_-10px_rgba(99,102,241,0.24)]">
            <!-- iOS Status Bar & Dynamic Island -->
            <div class="shrink-0 h-11 px-6 pt-2 flex items-center justify-between select-none z-40 transition-colors duration-200 ${statusBarClasses}">
              <span class="text-[12px] font-semibold tracking-tight">9:41</span>
              <div class="w-28 h-6 bg-black rounded-full border border-white/10 flex items-center justify-between px-2.5 shadow-inner">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span class="font-mono text-[9px] text-zinc-400 tracking-tight">SSR · 18ms</span>
                <span class="w-2 h-2 rounded-full bg-zinc-900 border border-zinc-700"></span>
              </div>
              <div class="flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h2v-4H2v4zm5 0h2v-7H7v7zm5 0h2v-10h-2v10zm5 0h2V6h-2v14z"/></svg>
                <div class="w-5 h-2.5 border border-current rounded-[3px] p-[1px] flex items-center opacity-90">
                  <div class="w-full h-full bg-current rounded-[1px]"></div>
                </div>
              </div>
            </div>

            <!-- Mobile Viewport -->
            <div class="flex-1 flex flex-col overflow-hidden relative bg-[#FAFAFA] dark:bg-obsidian-950 bg-[radial-gradient(at_15%_5%,rgba(99,102,241,0.08)_0px,transparent_48%),radial-gradient(at_90%_12%,rgba(16,185,129,0.06)_0px,transparent_42%)] dark:bg-[radial-gradient(at_15%_5%,rgba(99,102,241,0.14)_0px,transparent_48%),radial-gradient(at_90%_12%,rgba(16,185,129,0.09)_0px,transparent_42%)] text-zinc-900 dark:text-zinc-100">
              ${appContent}
            </div>

            <!-- iOS Home Bar -->
            <div class="shrink-0 h-5 flex items-center justify-center z-40 transition-colors duration-200 ${homeBarClasses}">
              <div class="w-32 h-1 rounded-full bg-zinc-400/50 dark:bg-white/30"></div>
            </div>
          </div>
        `;
      } else {
        stage.className = 'flex-1 flex flex-col w-full bg-[#FAFAFA] dark:bg-obsidian-950 bg-[radial-gradient(at_15%_5%,rgba(99,102,241,0.07)_0px,transparent_48%),radial-gradient(at_90%_12%,rgba(16,185,129,0.05)_0px,transparent_42%)] dark:bg-[radial-gradient(at_15%_5%,rgba(99,102,241,0.13)_0px,transparent_48%),radial-gradient(at_90%_12%,rgba(16,185,129,0.08)_0px,transparent_42%)] text-zinc-900 dark:text-zinc-100 transition-colors duration-200';
        stage.innerHTML = appContent;
      }

      if (window.lucide) {
        lucide.createIcons();
      }
    }

    window.addEventListener('resize', () => {
      if (state.viewport === 'auto') {
        syncStudioBar();
        render();
      }
    });

    window.onload = function () {
      syncStudioBar();
      render();
    };
  </script>
</body>
</html>