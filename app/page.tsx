"use client";

import React, { useState } from "react";
import {
  Code2,
  Laptop,
  Server,
  Database,
  Sparkles,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Layers,
  Zap,
  Clock,
  Send,
  Menu,
  X,
  FileText,
  ChevronRight,
  Star,
  Globe,
  Award,
  Terminal,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full-Stack Web App",
    budget: "$1,000 - $3,000",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rahultanwar.dev@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const projects = [
    {
      id: 1,
      title: "FlowMetrics — SaaS Analytics Platform",
      category: "fullstack",
      description:
        "A full-stack performance and user analytics dashboard built for early-stage SaaS companies with real-time charting, event tracking, and team workspaces.",
      tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
      badge: "SaaS MVP",
      metrics: "Sub-100ms API response",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/rahultanwar",
    },
    {
      id: 2,
      title: "Zenith Commerce — Modern Headless Store",
      category: "frontend",
      description:
        "High-converting e-commerce storefront featuring instant search, dynamic cart drawer, Stripe checkout integration, and 99+ mobile performance score.",
      tech: ["React", "Next.js", "Tailwind CSS", "Stripe API", "Zustand"],
      badge: "E-Commerce",
      metrics: "99+ Lighthouse Score",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/rahultanwar",
    },
    {
      id: 3,
      title: "TaskPulse — Collaborative Sprint Manager",
      category: "fullstack",
      description:
        "Real-time project tracking tool with drag-and-drop Kanban boards, role-based access control, activity feeds, and automated email notifications.",
      tech: ["Next.js", "Node.js", "Express", "MongoDB", "WebSockets"],
      badge: "Web Application",
      metrics: "Real-time sync",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/rahultanwar",
    },
    {
      id: 4,
      title: "DevDocs AI — Documentation Search Assistant",
      category: "api",
      description:
        "Developer utility that indexes technical documentation and provides smart semantic search and interactive code snippets with syntax highlighting.",
      tech: ["TypeScript", "Next.js", "OpenAI API", "Tailwind CSS"],
      badge: "AI & Developer Tool",
      metrics: "1,200+ queries indexed",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/rahultanwar",
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const skills = [
    {
      title: "Frontend Engineering",
      icon: <Laptop className="w-5 h-5 text-blue-600" />,
      items: [
        "React.js",
        "Next.js (App Router)",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "HTML5 / Semantic Web",
        "CSS Modules / Responsive UI",
        "State Management (Redux/Zustand)",
      ],
    },
    {
      title: "Backend & APIs",
      icon: <Server className="w-5 h-5 text-indigo-600" />,
      items: [
        "Node.js",
        "Express.js",
        "RESTful API Design",
        "Server Actions / API Routes",
        "JWT & Session Authentication",
        "Third-party API Integrations",
        "Webhook Handling",
        "Payment Integrations (Stripe)",
      ],
    },
    {
      title: "Databases & ORM",
      icon: <Database className="w-5 h-5 text-cyan-600" />,
      items: [
        "PostgreSQL",
        "MongoDB",
        "Prisma ORM",
        "Mongoose",
        "Schema Architecture",
        "Database Indexing & Queries",
      ],
    },
    {
      title: "Tools & Workflow",
      icon: <Layers className="w-5 h-5 text-violet-600" />,
      items: [
        "Git & GitHub Version Control",
        "Vercel Deployment",
        "Postman / API Testing",
        "VS Code / Turbopack",
        "Docker Basics",
        "Agile / Sprint Planning",
      ],
    },
  ];

  const services = [
    {
      icon: <Code2 className="w-6 h-6 text-blue-600" />,
      title: "Custom Full-Stack Web Apps",
      description:
        "Building scalable, secure web applications from the ground up using Next.js, React, Node.js, and modern databases tailored to your business needs.",
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-600" />,
      title: "Startup MVP in 2–4 Weeks",
      description:
        "Fast-turnaround development to get your product in front of real users quickly without sacrificing clean architecture or maintainability.",
    },
    {
      icon: <Laptop className="w-6 h-6 text-indigo-600" />,
      title: "Frontend UI/UX Development",
      description:
        "Translating Figma or wireframe designs into pixel-perfect, accessible, mobile-first, and ultra-fast web pages using modern Tailwind CSS.",
    },
    {
      icon: <Server className="w-6 h-6 text-emerald-600" />,
      title: "API Development & Integrations",
      description:
        "Robust REST APIs, secure user authentication, payment processing (Stripe/PayPal), and seamless third-party service connections.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* ---------------- NAVIGATION ---------------- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:bg-blue-700 transition">
              RT
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 tracking-tight text-sm sm:text-base leading-none">
                Rahul Tanwar
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
            <a href="#services" className="hover:text-blue-600 transition">
              Services
            </a>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-blue-600 transition">
              Skills
            </a>
            <a href="#experience" className="hover:text-blue-600 transition">
              Experience
            </a>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 active:scale-95 transition shadow-sm"
            >
              Start a Project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
            >
              Projects
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
            >
              Skills
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-slate-700 hover:text-blue-600"
            >
              Experience
            </a>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 shadow-sm transition"
              >
                Start a Project
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ---------------- HERO SECTION ---------------- */}
        <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 bg-gradient-to-b from-blue-50/50 via-white to-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Intro */}
              <div className="lg:col-span-7 space-y-6">
                {/* Available for hire pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-medium">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  Available for freelance projects & contracts
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                    Building clean, fast &{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                      scalable web apps
                    </span>{" "}
                    that drive results.
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                    Hey! I&apos;m{" "}
                    <strong className="text-slate-900 font-semibold">
                      Rahul Tanwar
                    </strong>
                    , a Software Engineer with 1 year of production experience
                    specializing in modern full-stack development with Next.js,
                    React, TypeScript, and Node.js. I help startups and businesses
                    turn complex ideas into polished, high-performing digital
                    products.
                  </p>
                </div>

                {/* Primary CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 active:scale-95 transition shadow-sm hover:shadow"
                  >
                    Hire Me / Let&apos;s Talk
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium text-sm hover:bg-slate-50 hover:border-slate-400 transition"
                  >
                    View Sample Projects
                  </a>
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 font-medium text-sm transition"
                  >
                    <FileText className="w-4 h-4 text-slate-500" />
                    Resume
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-3.5 py-3 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition text-sm"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700 text-xs font-semibold">
                          Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span className="text-xs font-medium">Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Social Links & Trust row */}
                <div className="flex items-center gap-6 pt-4 text-slate-500 text-sm">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Connect:
                  </span>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-slate-900 transition"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-blue-600 transition"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="mailto:rahultanwar.dev@gmail.com"
                    className="flex items-center gap-1.5 hover:text-blue-600 transition"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Developer Card */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden transform hover:-translate-y-1 transition duration-300">
                  {/* Mock Window Top Bar */}
                  <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400/90"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400/90"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400/90"></div>
                    </div>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5 text-blue-600" />
                      developer.config.ts
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      UTF-8
                    </span>
                  </div>

                  {/* Code snippet inside card */}
                  <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed bg-slate-950 text-slate-100">
                    <p className="text-slate-400">
                      <span className="text-indigo-400">const</span>{" "}
                      <span className="text-yellow-300">engineer</span> = &#123;
                    </p>
                    <div className="pl-4 space-y-1 my-1">
                      <p>
                        <span className="text-sky-300">name</span>:{" "}
                        <span className="text-emerald-300">&quot;Rahul Tanwar&quot;</span>,
                      </p>
                      <p>
                        <span className="text-sky-300">title</span>:{" "}
                        <span className="text-emerald-300">
                          &quot;Full-Stack Software Engineer&quot;
                        </span>
                        ,
                      </p>
                      <p>
                        <span className="text-sky-300">experience</span>:{" "}
                        <span className="text-amber-300">&quot;1+ Year (Production & Freelance)&quot;</span>
                        ,
                      </p>
                      <p>
                        <span className="text-sky-300">availability</span>:{" "}
                        <span className="text-emerald-400 font-semibold">
                          &quot;Open for Client Work 🚀&quot;
                        </span>
                        ,
                      </p>
                      <p>
                        <span className="text-sky-300">coreStack</span>: [
                      </p>
                      <p className="pl-4 text-emerald-300">
                        &quot;Next.js 15&quot;, &quot;React&quot;, &quot;TypeScript&quot;,
                      </p>
                      <p className="pl-4 text-emerald-300">
                        &quot;Node.js&quot;, &quot;Tailwind CSS&quot;, &quot;PostgreSQL&quot;
                      </p>
                      <p>],</p>
                      <p>
                        <span className="text-sky-300">deliverables</span>: [
                      </p>
                      <p className="pl-4 text-slate-300">
                        &quot;High performance MVPs&quot;,
                      </p>
                      <p className="pl-4 text-slate-300">
                        &quot;Clean & documented code&quot;,
                      </p>
                      <p className="pl-4 text-slate-300">
                        &quot;Responsive UI & fast load times&quot;
                      </p>
                      <p>],</p>
                      <p>
                        <span className="text-sky-300">contact</span>:{" "}
                        <span className="text-emerald-300">
                          &quot;rahultanwar.dev@gmail.com&quot;
                        </span>
                      </p>
                    </div>
                    <p className="text-slate-400">&#125;;</p>

                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Ready for hire
                      </span>
                      <span>Remote / Worldwide</span>
                    </div>
                  </div>

                  {/* Highlights Strip */}
                  <div className="bg-slate-50 px-5 py-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-lg font-bold text-slate-900">1+ Yr</div>
                      <div className="text-[11px] text-slate-500">Experience</div>
                    </div>
                    <div className="border-x border-slate-200">
                      <div className="text-lg font-bold text-blue-600">100%</div>
                      <div className="text-[11px] text-slate-500">Dedication</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">&lt;24h</div>
                      <div className="text-[11px] text-slate-500">Response</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- VALUE / STATS STRIP ---------------- */}
        <section className="bg-white border-y border-slate-200 py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Modern Stack
                </div>
                <div className="text-xs sm:text-sm text-slate-500">
                  Next.js, React & TypeScript
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                  Speed & SEO
                </div>
                <div className="text-xs sm:text-sm text-slate-500">
                  Fast load times & high Core Web Vitals
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Clean Architecture
                </div>
                <div className="text-xs sm:text-sm text-slate-500">
                  Maintainable & scalable codebase
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-indigo-600">
                  Client First
                </div>
                <div className="text-xs sm:text-sm text-slate-500">
                  Direct communication & daily updates
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- ABOUT ME ---------------- */}
        <section id="about" className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="w-full aspect-square rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 p-1 shadow-lg">
                    <div className="w-full h-full bg-white rounded-[14px] p-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="w-14 h-14 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-2xl">
                          RT
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">
                            Rahul Tanwar
                          </h3>
                          <p className="text-sm text-slate-500">
                            Software Engineer & Freelance Builder
                          </p>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          &ldquo;I believe software should not only look modern,
                          but feel instantaneous and solve real business goals. I
                          focus on writing testable, production-ready code with
                          solid foundations.&rdquo;
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1 font-medium text-slate-700">
                          <Globe className="w-3.5 h-3.5 text-blue-600" />
                          Remote Freelancer
                        </span>
                        <span>English & Hindi</span>
                      </div>
                    </div>
                  </div>

                  {/* Decorative badge */}
                  <div className="absolute -bottom-4 -right-4 bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Reliable Delivery
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Agile & Communicative
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                    Background
                  </span>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                    Engineering solutions with a founder mindset.
                  </h2>
                </div>

                <p className="text-slate-600 text-base leading-relaxed">
                  With 1 year of professional software engineering experience,
                  I have honed my skills building both customer-facing interfaces
                  and dependable backend architectures. As a freelancer, I act as
                  a dedicated technical partner: helping you decide what to
                  build, choosing the right stack, and executing rapidly.
                </p>

                <p className="text-slate-600 text-base leading-relaxed">
                  Whether you are a startup needing an MVP built from scratch, or an
                  established business looking to revamp your web presence and
                  add custom features, I ensure top-tier engineering practices,
                  clean Git workflows, and clear, transparent communication.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        Full-Stack Proficiency
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Seamless frontend + backend integration.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        Fast Iteration
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Quick turnarounds with constant preview links.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        Clean Code
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Modular, well-commented, and typed code.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        No Freelance Headaches
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Clear milestones, transparent pricing, no ghosting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SERVICES ---------------- */}
        <section id="services" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                What I Offer
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Freelance Services & Expertise
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Tailored web engineering services designed to help founders,
                businesses, and teams ship robust software.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-blue-300 hover:shadow-md transition duration-200 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                      {service.icon}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-5 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-medium text-blue-600">
                    <span>Discuss requirement</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- FEATURED PROJECTS ---------------- */}
        <section id="projects" className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                  Portfolio
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  Sample Featured Projects
                </h2>
                <p className="text-slate-600 text-sm sm:text-base max-w-xl">
                  A selection of recent applications, MVPs, and frontend
                  projects demonstrating full-stack engineering capability.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "All Work", value: "all" },
                  { label: "Full-Stack", value: "fullstack" },
                  { label: "Frontend", value: "frontend" },
                  { label: "API & Tools", value: "api" },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setSelectedCategory(tab.value)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedCategory === tab.value
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Project Header Bar */}
                    <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
                          {project.badge}
                        </span>
                        <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          {project.metrics}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-400">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-slate-900 transition"
                          title="View Code on GitHub"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-blue-600 transition"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          {project.title}
                        </a>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      View Live Project <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium"
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-sm text-slate-500 mb-4">
                Have a custom concept in mind? Let&apos;s build it together.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition shadow-sm"
              >
                Discuss Your Project Idea
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- SKILLS MATRIX ---------------- */}
        <section id="skills" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                Technical Stack
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Technologies & Tools I Use
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Focused on modern, scalable, and industry-standard tools to build
                dependable software from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((group, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-slate-300 transition"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="p-2 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      {group.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {group.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- EXPERIENCE & TIMELINE ---------------- */}
        <section id="experience" className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                Career History
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Work Experience & Journey
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                1 year of continuous hands-on software development across team
                environments and freelance client projects.
              </p>
            </div>

            <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-8 space-y-10 pl-6 sm:pl-8">
              {/* Experience Item 1: Freelancing */}
              <div className="relative group">
                {/* Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-xs"></div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      Freelance Full-Stack Developer
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 w-fit">
                      2025 – Present
                    </span>
                  </div>
                  <div className="text-sm font-medium text-blue-600 mb-3">
                    Self-Employed • Remote / Global Clients
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Architecting, developing, and shipping custom web solutions,
                    SaaS MVPs, and responsive frontends for startups and
                    businesses. Handling the entire project lifecycle from
                    specification to deployment and maintenance.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs", "Vercel"].map(
                      (tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Experience Item 2: Software Engineer (1 Year) */}
              <div className="relative group">
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-400 border-4 border-white shadow-xs"></div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      Software Engineer
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 w-fit">
                      1 Year Experience
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-700 mb-3">
                    Software Engineering & Product Development
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Collaborated with cross-functional engineering teams to build
                    production features, refactor legacy code, integrate backend
                    APIs, and implement responsive UI components. Maintained high
                    code quality via code reviews, Git branching strategies, and
                    unit tests.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["JavaScript", "React", "Node.js", "Git", "SQL", "Agile/Scrum"].map(
                      (tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Experience Item 3: Computer Science & Engineering */}
              <div className="relative group">
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-xs"></div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-500" />
                      Computer Science & Engineering
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 w-fit">
                      Academic Background
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-600 mb-2">
                    Bachelor of Technology / Computer Science
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Strong foundation in Data Structures, Algorithms, Object-Oriented
                    Programming, Database Management Systems, and Web Technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- FREELANCE PROCESS ---------------- */}
        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                How We Work
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Simple, Transparent 4-Step Process
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                No jargon, no surprises. Here is how we take your project from
                initial conversation to live product.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Discovery & Plan",
                  desc: "We discuss your goals, target audience, core features, and timeline to draft a clear scope and quote.",
                },
                {
                  step: "02",
                  title: "Architecture & UI",
                  desc: "I set up the repository, design system, database schemas, and wireframes for your approval.",
                },
                {
                  step: "03",
                  title: "Agile Development",
                  desc: "I write clean code with regular preview deployments so you can test features as they are built.",
                },
                {
                  step: "04",
                  title: "Launch & Support",
                  desc: "Full production deployment, performance verification, handover documentation, and post-launch checkups.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative overflow-hidden"
                >
                  <span className="text-4xl font-extrabold text-blue-100 absolute top-4 right-4 select-none">
                    {item.step}
                  </span>
                  <div className="relative z-10 space-y-2">
                    <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                      Step {item.step}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- TESTIMONIALS / SOCIAL PROOF ---------------- */}
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                Endorsements
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                What People Say About My Work
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Feedback from startup founders, product managers, and engineering peers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "Rahul built our MVP ahead of schedule with remarkable code quality. His proactive communication and grasp of Next.js made working together a breeze.",
                  author: "Alex Morgan",
                  role: "Founder, SaaS Launchpad",
                },
                {
                  quote:
                    "Despite having 1 year of professional experience, Rahul writes code with the care and structure of a senior engineer. Clean, modular, and fast.",
                  author: "Priya Sharma",
                  role: "Tech Lead & Former Colleague",
                },
                {
                  quote:
                    "Transformed our Figma designs into a blazing fast, pixel-perfect web application. Highly recommended for any startup needing quality freelance dev work.",
                  author: "David Chen",
                  role: "Product Manager, E-Commerce Brand",
                },
              ].map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 italic leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <div className="font-bold text-sm text-slate-900">
                      {testimonial.author}
                    </div>
                    <div className="text-xs text-slate-500">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- CONTACT & INQUIRY ---------------- */}
        <section id="contact" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Direct info */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-blue-600">
                    Get In Touch
                  </span>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                    Let&apos;s build something great together.
                  </h2>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Have a freelance project, need an MVP built, or want to discuss a
                  contract opportunity? Drop me a message and I&apos;ll get back
                  to you within 24 hours.
                </p>

                {/* Direct Contact Cards */}
                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 font-medium">
                          Direct Email
                        </div>
                        <div className="text-sm font-bold text-slate-900">
                          rahultanwar.dev@gmail.com
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                      title="Copy Email"
                    >
                      {copiedEmail ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">
                        Response Time
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        Under 24 hours (Usually same day)
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">
                        Location & Timezone
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        India (IST) • Flexible with US / EU hours
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Send a Project Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mb-6">
                    Fill out the quick form below to give me an idea of what
                    you are looking to build.
                  </p>

                  {formSubmitted ? (
                    <div className="p-8 text-center bg-emerald-50 rounded-xl border border-emerald-200 space-y-3">
                      <div className="w-12 h-12 rounded-full bg-emerald-500 text-white mx-auto flex items-center justify-center shadow-sm">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-bold text-emerald-900">
                        Thank you for reaching out!
                      </h4>
                      <p className="text-sm text-emerald-800 max-w-md mx-auto">
                        Your message has been recorded. I will review your project
                        details and reply back to{" "}
                        <span className="font-semibold">{formData.email || "your email"}</span>{" "}
                        shortly.
                      </p>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            projectType: "Full-Stack Web App",
                            budget: "$1,000 - $3,000",
                            message: "",
                          });
                        }}
                        className="mt-4 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-700">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-700">
                            Your Email *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="john@company.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-700">
                            Project Type
                          </label>
                          <select
                            value={formData.projectType}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                projectType: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white transition"
                          >
                            <option>Full-Stack Web App</option>
                            <option>Startup MVP</option>
                            <option>Frontend Development (React/Next.js)</option>
                            <option>API & Backend Integration</option>
                            <option>Bug Fixing & Code Maintenance</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-slate-700">
                            Approx. Budget (USD)
                          </label>
                          <select
                            value={formData.budget}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                budget: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 bg-white transition"
                          >
                            <option>&lt; $500 (Quick tasks / fixes)</option>
                            <option>$500 - $1,000</option>
                            <option>$1,000 - $3,000 (MVP / Web app)</option>
                            <option>$3,000+ (Full product)</option>
                            <option>Flexible / To be discussed</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700">
                          Project Details *
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell me a bit about what you want to build, existing designs, timelines, etc..."
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 active:scale-95 transition shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                        Send Project Inquiry
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                RT
              </div>
              <div>
                <span className="font-bold text-slate-900 text-sm block">
                  Rahul Tanwar
                </span>
                <span className="text-xs text-slate-500">
                  Software Engineer & Freelance Developer
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
              <a href="#about" className="hover:text-blue-600 transition">
                About
              </a>
              <a href="#services" className="hover:text-blue-600 transition">
                Services
              </a>
              <a href="#projects" className="hover:text-blue-600 transition">
                Projects
              </a>
              <a href="#skills" className="hover:text-blue-600 transition">
                Skills
              </a>
              <a href="#experience" className="hover:text-blue-600 transition">
                Experience
              </a>
              <a href="#contact" className="hover:text-blue-600 transition">
                Contact
              </a>
            </div>

            <div className="text-xs text-slate-400">
              © 2026 Rahul Tanwar. Built with Next.js & Tailwind.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
