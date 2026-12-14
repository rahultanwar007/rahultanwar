# Refactor Progress

## Status
| Phase | Name | Status |
|---|---|---|
| 0 | Setup and audit | done |
| 1 | Foundation and price removal | done |
| 2 | Visual system and shared components | done |
| 3 | Home page | done |
| 4 | Services pages | done |
| 5 | Projects and case studies | done |
| 6 | About and Contact | done |
| 7 | Blog | done |
| 8 | Polish, SEO and final QA | done |
| 9 | Optional technical fixes | pending |

## Placeholder answers (from owner, Phase 0)
- `BRAND_NAME` = ClickGrow (temporary test name, will change later, so it MUST live in one place: `lib/brand.ts`)
- `BRAND_TAGLINE` = Websites that bring you customers
- `NEW_DOMAIN` = https://tnwr.in (keep current)
- WhatsApp number: env var `NEXT_PUBLIC_WHATSAPP_NUMBER` (not set yet; owner adds it)

## Project snapshot
- Stack: Next.js 16.4.6 App Router (`cacheComponents: true`, `"use cache"`/`"use cache: remote"` directives, Redis remote cache handler, `output: "standalone"`, `proxy.ts` instead of middleware), React 19.3, TypeScript, Tailwind CSS 4.3 (`app/globals.css`, `bento-card` utility classes, theme CSS vars), shadcn/base-ui primitives in `components/ui`, `cn` package for class merging, Prisma 7.10 + PostgreSQL (adapter-pg), Redis (ioredis) for cache/views/likes/rate-limit, Better Auth (admin), Cloudinary/S3 storage (`lib/storage`), Resend email, Sentry, `@marsidev/react-turnstile` installed but not enforced, Tiptap (blog admin), `lucide-react` ^1.72 (installed), `next-themes` (default dark), Vitest unit tests (hit real DB/Redis), Playwright e2e. Package manager `pnpm`. READ `node_modules/next/dist/docs` before writing Next code (`AGENTS.md`).
- Public routes (`app/(site)/`): `/` `page.tsx`, `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/projects`, `/projects/[slug]`, `/services`. Layout `app/(site)/layout.tsx` renders `Navbar`, `Footer`, `PersonJsonLd`. Root layout `app/layout.tsx` holds global metadata, fonts, `ThemeProvider`.
- Other routes: `app/admin/(dashboard)/{content,inquiries,media,posts,projects,settings,subscribers}`, `app/admin/login`; API: `api/admin/subscribers/export`, `api/auth/[...all]`, `api/cron/refresh-screenshots` (`vercel.json` cron daily), `api/resume`, `api/screenshot`; `app/feed.xml/route.ts`; `app/robots.ts`; `app/sitemap.ts`. Missing: `app/not-found.tsx`, `/privacy`, og image.
- Shared site components (`components/site/`): `navbar` (client; desktop pills + mobile drawer + mobile bottom floating dock `md:hidden fixed bottom-2.5`), `footer` (client; newsletter, explore links, package price links), `json-ld` (`PersonJsonLd`, `ArticleJsonLd` (`BlogPosting`), `ProjectJsonLd` (`CreativeWork`); no `Offer`/`price`), `contact-form` (+`CopyEmailCard`), `faq-accordion`, `project-card` (+`ProjectScreenshotPreview` browser frame using raw `<img>`/`<picture>`), `project-diagram`, `project-architecture-gallery`, `testimonials-carousel`, `blog-explorer`, `like-button`, `reading-progress`, `article-content`, `brand-logo`, `theme-toggle`, `studio-control-bar`, `json-ld-inspector` (`ShareArticleButton`).
- Data: `lib/queries/site.ts` (`getSiteSettings`, `getHomepageData`, `getProjects`, `getProjectBySlug`, `getPosts`, `getPostBySlug`, `getServicesData`, `getAboutData`, `getAllTags`, `getUnreadInquiriesCount`), all Prisma with `cacheTag` + try/catch fallbacks. Models: `Service` (slug, title, description, icon, badge, price, features), `Project` (summary, content HTML, category, techStack, metrics, coverMedia, mobileCoverMedia, images[]→Media, liveUrl), `Post` (excerpt, contentHtml, coverMedia, views, likes), `Testimonial` (clientName, clientRole, company, avatarUrl), `Experience`, `Skill` (level %), `SiteSettings` singleton (heroTitle, heroSubtitle, availability, email, socials, hourlyRate/projectStartingRate/retainerMonthlyRate/advisoryWeeklyRate, budgetOptions, defaultSeo*), `Inquiry` (name, email, projectType, budget, message, ipHash; NO phone field), `Subscriber`. Seed: `prisma/seed.ts` (destructive: deletes all content first; never run it).
- Services today: 4 priced packages from DB (seed: AI & Scale Engine, SEO Growth Pro, Starter Launch, Care & Security Plan). They do not match the new 7-service list, so the new static content file (Phase 2) becomes the public source; the DB `Service` table stays for admin only.
- Brand config: `lib/brand.ts` holds only `BRAND_LOGO_URL` (Cloudinary `tnwr.png`, 2172×724) and its size. Brand/domain strings are hardcoded in: `app/layout.tsx` (`metadataBase` fallback `https://tnwr.in`, title, description, keywords), every page's metadata (`"| Rahul Tanwar"`), `components/site/json-ld.tsx` (`SITE_URL` fallback, Person name/jobTitle/sameAs), `app/sitemap.ts`, `app/robots.ts`, `app/feed.xml/route.ts`, `projects/[slug]` + `blog/[slug]` `baseUrl` fallbacks, `footer` (copyright, bio, aria-label, default email `rahul@tnwr.in`), `navbar` (aria-label/sr-only `"Rahul Tanwar"`), `brand-logo` alt `"TNWR — Rahul Tanwar"`, blog post `"Written by Rahul Tanwar"`. Email comes from `lib/env.ts` `SITE_EMAIL` (`NEXT_EMAIL` / `NEXT_PUBLIC_EMAIL` / `CONTACT_EMAIL` default `rahul@tnwr.in`) or `settings.email`.
- Views/likes: `lib/views.ts` (Redis) + `lib/actions/likes.ts`; blog detail `PostStatsHole` shows views + `LikeButton`; home and blog list cards show views.
- Tests that assert strings changed by later phases (update the assertions, never delete tests): `tests/e2e/public.spec.ts` expects home title `/Rahul Tanwar/`, About h1 `/Rahul Tanwar/`, contact h1 `/Conversation|Contact/`, services h1 `/Services|Capabilities/`, projects h1 `/Projects|Works/`, blog h1 `/Blog|Articles|Writing/`, footer contains `"2026"`. `tests/unit/site.test.ts` expects `feed.xml` to contain `"Rahul Tanwar"`, `settings.email` `"rahul@tnwr.in"`, and calls `submitInquiry` with a `budget` field.

## Context block

### Goal
Turn the personal portfolio into a clean freelance studio website that:
1. Shows **no prices anywhere**. It only lists the services offered; every enquiry goes through WhatsApp.
2. Uses **far less text and far more imagery**, so a visitor understands the site at a glance.
3. Speaks in **client benefits, not technical terms**.

### Placeholders to fill (ask me if still unfilled when needed)
- `BRAND_NAME` = (new studio name)
- `BRAND_TAGLINE` = (one line)
- `NEW_DOMAIN` = (https://...)
- WhatsApp number comes from env var `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code). Never hardcode it.

### Hard rules (never break)
1. Never open, edit, create or delete any `.env*` file, including `.env.example`. If an env var is needed, list it in the progress file for me to add manually.
2. Never modify Docker files or deployment config: `Dockerfile`, `docker-compose*`, `.dockerignore`, `Caddyfile`. List needed changes in the progress file instead.
3. Do not use grep. Explore with the file tree, the editor's file search, or by opening files directly.
4. Font sizes: Tailwind named classes only. Minimum `text-sm`. Never use `text-xs` or custom sizes like `text-[13px]`. Fix existing violations in files you touch.
5. Do not run migrations or seeds against any remote database. If the schema must change, create the migration file only and list the commands for me. Prefer solutions with no schema change.
6. Do not invent facts: no fake testimonials, clients, metrics or awards. Use a clearly marked `TODO(owner): ...` placeholder and log it.
7. Do not delete existing features, routes, tests or admin functionality unless a phase says so. Database price fields and the admin UI stay as they are; they are simply never rendered publicly.
8. Keep the existing code style and folder layout. Reuse existing components before creating new ones.

### Services to present (exact list and order)
1. **Business Websites**: a site that looks great and brings you customers.
2. **Easy-Edit Admin Panel**: change text, photos and pages yourself, no developer needed.
3. **Blog Management**: publish posts as easily as writing an email.
4. **Google Visibility (SEO)**: get found when customers search for you.
5. **Smart AI Assistants**: answer customer questions and capture leads 24/7.
6. **Booking, Order and Customer Systems**: take bookings and orders, and keep every enquiry in one place.
7. **Care and Support**: updates, backups and fixes so your site stays safe and fast.

### Plain-language dictionary (use the right-hand wording on every public page)
| Technical term | Say this instead |
|---|---|
| Next.js, SSR, static generation | Pages open instantly |
| Core Web Vitals, performance optimisation | Loads fast on every phone |
| Responsive, mobile-first | Looks great on any screen |
| SEO, schema, JSON-LD, sitemap, robots.txt | Customers find you on Google |
| FAQ schema | Your answers show up right in Google results |
| CMS | Publish posts and update pages yourself |
| Admin panel, dashboard | One simple place to manage everything |
| CRM | Every customer enquiry organised in one place |
| LLM, AI integration, chatbot | A smart assistant that answers customers 24/7 |
| API integration | Connects with the tools you already use |
| Authentication, rate limiting, security hardening | Protected from spam and hackers |
| Maintenance, uptime monitoring | We keep it updated, backed up and online |
| E-commerce | Sell online and receive orders |

Technical names (Next.js, Laravel, PostgreSQL...) may appear **only** in a small "Built with" strip or a collapsed "Tech details" section on case studies. Never in headlines, service cards or CTAs.

### Text budget (applies to every public page)
- Hero headline: 8 words or fewer. Supporting line: 20 words or fewer.
- Card description: 15 words or fewer. Section intro: 1 sentence.
- No paragraph longer than 3 lines. FAQ answers: 2 sentences. Max 5 FAQs per page.
- Remove duplicated content between pages. Prefer a short line plus a visual over a paragraph.

### Imagery rules
- Every major section has a visual: screenshot, device mockup, photo, illustration, or an icon in a tinted circle. Alternate text-left/image-right layouts so pages feel varied.
- Use **real project screenshots** (existing project image fields, Cloudinary) shown in a reusable browser or phone frame component.
- Where no real image exists, create lightweight on-brand SVG or CSS illustrations (save in `public/images/`), or a labelled placeholder with `TODO(owner)`. **No stock photos.**
- Use `next/image` with width, height, `sizes`, meaningful `alt`, WebP, lazy loading, and `priority` only for the hero image.
- Icons come from lucide-react (install if missing).
- Log every missing real image in the "Assets needed" table in the progress file.

### Public CTA rule
Primary button everywhere: **Chat on WhatsApp**. Secondary: **See our work**. WhatsApp links use prefilled text, for example "Hi, I'm interested in <service name>".

## Decisions log
- Phase 0: Progress file created at project root as instructed. The pre-existing empty `docs/REFACTOR_PROGRESS.md` is left untouched (rule 7).
- Phase 0: `BRAND_NAME` `"ClickGrow"` is temporary, so every brand string must come from `lib/brand.ts` (Phase 1).
- Phase 0: The public services source will be a static content file (Phase 2, `lib/content/services.ts`) because the DB has 4 priced packages, not the 7 required services. The DB `Service` table and admin UI stay unchanged.
- Phase 0: Budget removal will make `budget` optional in the zod schema in `lib/actions/inquiry.ts`. The DB column stays (no migration).
- Phase 0 (recommendation for Phase 6): `Inquiry` has no phone column. To avoid a schema change, add the optional Phone/WhatsApp value to the stored message (e.g. prefix `"Phone/WhatsApp: …"`) and the notification email.
- Phase 0: The schema defaults for rates/budgetOptions in `prisma/schema.prisma` (lines 303-307) stay, because changing them would need a migration. They are never rendered publicly.
- Phase 1: `lib/brand.ts` is kept zero-dependency (no `lib/env.ts` / `zod` import) so it is safe in both Client and Server Components without bundling server env defaults.
- Phase 1: `getWhatsAppUrl()` reads `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER` directly (for Next.js client inlining), returns `"/contact"` with a one-time `console.warn` in development when unset, and exports `isExternalWhatsAppUrl()` so CTAs use `<Link>` for internal fallback and `<a target="_blank" rel="noopener noreferrer">` for `wa.me` URLs.
- Phase 1: `FloatingWhatsApp` is mounted only in `app/(site)/layout.tsx` (automatically absent on `/admin`) and positioned at `bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))]` on mobile to clear the fixed mobile bottom dock (`bottom-2.5`, `z-30`).
- Phase 1: Added `OrganizationJsonLd` alongside `PersonJsonLd` in `app/(site)/layout.tsx`; kept `"Rahul Tanwar"` (`OWNER_NAME`) only for personal/author contexts (About, Person schema, blog author).
- Phase 1: All public prices, rate hints, budget select, and package-tier badges have been removed from public pages, footer, contact form, and `prisma/seed.ts` (seed not run); `budget` is now optional in `lib/actions/inquiry.ts` and omitted from notification emails when empty.
- Phase 2: `lib/content/services.ts` is kept pure TypeScript (zero React/server imports) so it can be shared across Server Components, Client Components, and unit tests; lucide icon mapping lives in `components/site/service-icon.tsx`.
- Phase 2: All 7 SVG illustrations in `public/images/service-*.svg` (`800×600`) use explicit theme hex colors and gradients (no CSS custom properties) because external SVGs rendered via `next/image` (`<img>`) do not inherit document CSS variables.
- Phase 2: `BrowserFrame`, `PhoneFrame`, and `IllustrationCard` accept `priority` and map it internally to Next.js 16's `preload` prop (and omit `loading="lazy"` when `preload` is true) to heed Next.js 16's deprecation of `priority`. `shouldSkipNextImageOptimization()` sets `unoptimized` only for `/api/*` dynamic local endpoints (avoiding Next.js 16 query-string `localPatterns` 400 errors), `.svg` assets, and unconfigured external hosts while keeping full WebP/AVIF optimization for Cloudinary, S3, and static raster images.
- Phase 2: Fixed all remaining font-size violations (`text-xs` and arbitrary `text-[...px]`) across all 9 remaining shared components in `components/site/` and replaced raw `<img>`/`<picture>` in `components/site/project-card.tsx` with `BrowserFrame` (`next/image`).
- Phase 3: Used static studio hero copy on Home (`BRAND_TAGLINE`, plain-language supporting line, `"Taking on new website projects"` while still respecting `settings.availableForWork !== false`) so legacy engineering-portfolio strings in the live DB `SiteSettings` row never leak onto `/`.
- Phase 3: Added plain-language presentation helpers in `app/(site)/page.tsx` for the seeded flagship project (`the-vow-atelier-ecommerce-cms`) and the 3 seeded technical blog posts (with dynamic ≤14-word truncation and Phase 2 SVG fallbacks for new admin items) while omitting tech stack pills, skill % bars, career timeline, engineering stack overview, and post view counts on Home.
- Phase 3: Filtered anonymous role-only testimonials (such as the seeded `"Founder & Creative Director"`) out of Home (`TODO(owner)`) so endorsements only render once a real named client testimonial is added in Admin.
- Phase 3: Kept pure screenshot/domain/image-optimization URL helpers server-side in `app/(site)/page.tsx` (using `optimizeScreenshotUrl` from `lib/screenshot.ts`) because `components/site/device-frames.tsx` is a `"use client"` module whose helper exports cannot be invoked directly from Server Components during Next.js 16 prerendering.
- Phase 4: Rewrote `app/(site)/services/page.tsx` to render all 7 static services from `PUBLIC_SERVICES` in alternating `SplitSection` + `IllustrationCard` cards with `id={service.slug}` + `scroll-mt-24` anchors and quick-jump pills, leaving `getServicesData`, the DB `Service` table, and Admin UI untouched; only the first illustration uses `priority` (mapped to Next.js 16 `preload`). Added 5 plain-language, 2-sentence FAQs (distinct from `/contact` FAQs) via `FaqAccordion` and a closing `CtaStrip` with zero prices or technical jargon.
- Phase 5: Added pure TypeScript `lib/content/projects.ts` (zero React/server imports so it works in Server Components, Client Components, and Vitest) with plain-language presentation mapping for both the seeded project (`the-vow-atelier-ecommerce-cms`) and future Admin projects plus server-safe screenshot/domain helpers. Updated `ProjectCard` to remove `techStack` pills and `repoUrl`, use `priority={false}` by default (only `index === 0` preloads), and show `BrowserFrame` + `PhoneFrame` in `featuredLayout`. Replaced `ProjectArchitectureGallery`'s fake telemetry diagrams (`24ms P99`, `48k evt/s`, `99.99% SLA`) with a real `BrowserFrame` + `PhoneFrame` live-preview switcher (plus uploaded gallery tabs). Rewrote `/projects` (hiding zero-count technical filter pills unless 2+ non-empty plain-language categories exist) and `/projects/[slug]` (alternating `SplitSection` visual story cards, zero raw `<img>`, collapsed `<details>` `"Tech details"` / `"Built with:"` disclosure for `techStack`, and WhatsApp-first CTAs). Updated `prisma/seed.ts` project copy without running the seed.
- Phase 6: Created on-brand `public/images/about-founder.svg` (`800×800`, explicit hex colors, no CSS custom properties) as the temporary founder visual on `/about` with a `TODO(owner)` `OWNER_PHOTO_SRC` swap for a real `~800×800` WebP portrait at `public/images/owner-photo.webp`. Rewrote `/about` in plain client-benefit language (founder `SplitSection`, 3 work principles with `IconBadge`, alternating business-owner `SplitSection`, named-only `TestimonialsCarousel`, and closing `CtaStrip`) while removing `"Technical Stack"` skill % bars, engineering career timeline, and the `"Download CV"` button (keeping `getAboutData()`, `/api/resume`, and Admin UI untouched). Rewrote `/contact` to put WhatsApp first alongside `CopyEmailCard`, 4 plain-language FAQs (≤ 2 sentences each, distinct from `/services`), and the simplified `ContactForm` wired to all 7 `PUBLIC_SERVICES` titles + `"Other"`. Added optional `phone` to `lib/actions/inquiry.ts`, sanitizing newlines and prefixing `"Phone/WhatsApp: ..."` into both the stored `Inquiry.message` and notification email so no DB migration is required.
- Phase 7: Created pure TypeScript `lib/content/blog.ts` (zero React/server imports so it works across Server Components, Client Components, Route Handlers, and Vitest) to map the 3 legacy seeded technical posts and tags into plain client-benefit language with Phase 2 SVG cover fallbacks (`public/images/service-*.svg`) while passing custom Admin Tiptap `contentHtml` and uploaded `coverMedia` through untouched. Reused `formatPublicPost` and `isUnoptimizedBlogImageSrc` on Home (`app/(site)/page.tsx`), `/blog` (`components/site/blog-explorer.tsx`), `/blog/[slug]` (`app/(site)/blog/[slug]/page.tsx`), and `/feed.xml` (`app/feed.xml/route.ts`) so titles, excerpts, tags, and visuals stay consistent everywhere. Removed noisy view/like counts from blog list cards while keeping `PostStatsHole` (`incrementPostView`, `LikeButton`), `ReadingProgress`, `ShareArticleButton`, `ArticleJsonLd`, `OWNER_NAME` attribution, and `next/image` `preload` cover rendering on `/blog/[slug]`. Updated `prisma/seed.ts` blog tags/posts to plain-language copy (keeping the 3 existing slugs) without running the seed.
- Phase 8: Created `app/not-found.tsx` as a pure Server Component (no `"use client"`, per Next.js 16 `not-found` bundling guidance) with plain-language copy, `IllustrationCard`, primary `"Chat on WhatsApp"` CTA, `"See our work"` (`/projects`), and `"Back to Home"` (`/`). Added `app/opengraph-image.tsx` using `next/og` `ImageResponse` (`1200×630` PNG, no `runtime` segment export for Next.js 16 `cacheComponents: true` compatibility) driven by `lib/brand.ts`, updated `ArticleJsonLd` fallback from `${SITE_URL}/og.png` to `${SITE_URL}/opengraph-image`, and added complete `openGraph`, `twitter`, and `alternates` metadata across `app/layout.tsx` and all public routes. Polished footer service links to target `/services#${service.slug}` via `PUBLIC_SERVICES`, replaced the legacy `< / >` mobile dock icon and added `aria-hidden="true"` on decorative icons in `navbar.tsx`/`footer.tsx`, upgraded `FloatingWhatsApp` contrast (`bg-emerald-700`), aligned `FaqAccordion` colors to theme semantic tokens, and replaced remaining legacy default labels (`24ms P99`, `EDGE API`, `CLUSTER`) in `components/site/project-diagram.tsx`.

## Shared components created
- `lib/brand.ts` — centralized `BRAND_NAME`, `BRAND_TAGLINE`, `SITE_URL`, `OWNER_NAME`, `CONTACT_EMAIL`, `BRAND_LOCATION`, `BRAND_SOCIALS`, and logo constants
- `lib/whatsapp.ts` — `getWhatsAppUrl(message?)` and `isExternalWhatsAppUrl(url)`
- `components/site/whatsapp-button.tsx` — reusable `"Chat on WhatsApp"` CTA button (supports prefilled `message`, `variant`, `size`, internal `/contact` fallback)
- `components/site/floating-whatsapp.tsx` — floating WhatsApp button with `env(safe-area-inset-bottom)` and mobile dock clearance
- `components/site/json-ld.tsx` — added `OrganizationJsonLd` alongside updated `PersonJsonLd`, `ArticleJsonLd`, and `ProjectJsonLd`
- `lib/content/services.ts` — static public source of truth for the exact 7 services (`PUBLIC_SERVICES`, `getPublicServiceBySlug`, plain-language benefits, zero prices, icon names, WhatsApp prefilled messages, and SVG illustration paths)
- `components/site/device-frames.tsx` — reusable `next/image` `BrowserFrame` (1440×900) and `PhoneFrame` (390×844) components plus `resolveProjectScreenshotSrc`, `cleanDisplayDomain`, and `shouldSkipNextImageOptimization` helpers
- `components/site/service-icon.tsx` — `ServiceIcon` and tinted-circle `IconBadge` primitives backed by `lucide-react`
- `components/site/section-header.tsx` — reusable `SectionHeader` (`eyebrow`, `h1`/`h2` `title`, 1-sentence `intro`, optional right `action`)
- `components/site/split-section.tsx` — alternating text-and-visual `SplitSection` layout primitive and `IllustrationCard` (`next/image` 800×600 wrapper)
- `components/site/cta-strip.tsx` — reusable WhatsApp-first `CtaStrip` (`"dark"` and `"subtle"` variants with primary `"Chat on WhatsApp"` + optional `"See our work"` secondary CTA)
- `lib/content/projects.ts` — pure TypeScript plain-language project presentation mapper (`formatPublicProject`, `PUBLIC_PROJECT_FILTER_LABELS`) and server-safe screenshot/domain helpers (`cleanProjectDomain`, `resolveProjectImageSrc`)
- `lib/content/blog.ts` — pure TypeScript plain-language blog presentation mapper (`formatPublicPost`, `formatPublicBlogTag`, `formatPublicBlogTags`, `isUnoptimizedBlogImageSrc`, `getBlogPostWhatsAppMessage`) with Phase 2 SVG fallbacks and pass-through support for Admin Tiptap posts and `coverMedia`
- `app/not-found.tsx` — plain-language Server Component 404 page with `SplitSection`, `IllustrationCard`, `"Chat on WhatsApp"` CTA, `"See our work"` (`/projects`), and `"Back to Home"` (`/`)
- `app/opengraph-image.tsx` — statically prerendered `1200×630` PNG default Open Graph / Twitter image generated via `next/og` `ImageResponse` from `lib/brand.ts`

## Assets needed
| File name | Size | Used on | Status |
|---|---|---|---|
| ClickGrow logo wordmark (SVG or PNG, light + dark) | ~2172×724 or SVG | Navbar, footer, JSON-LD | needed (current logo is TNWR) |
| Favicon + app icons for ClickGrow (`icon-light.png`, `icon-dark.png` 64×64, `apple-icon.png` 180×180, `favicon.ico`) | as listed | All pages | needed |
| `public/og.png` | 1200×630 | Default Open Graph, `ArticleJsonLd` fallback | covered in Phase 8 by `app/opengraph-image.tsx` (`/opengraph-image`); optionally replace with a custom final-brand graphic later |
| Owner photo (WebP) | ~800×800 | About | needed (`public/images/about-founder.svg` temporary placeholder added in Phase 6; add `public/images/owner-photo.webp` and swap `OWNER_PHOTO_SRC`) |
| The Vow Atelier desktop screenshot | 1440×900 | Home hero, projects, case study | check admin Media (`coverMedia`); else auto from `/api/screenshot` |
| The Vow Atelier mobile screenshot | 390×844 | Phone frame | check admin Media (`mobileCoverMedia`) |
| Extra case-study gallery screenshots (3–4) | 1440×900 | Project detail | needed |
| Real testimonial avatar + real client name | 160×160 | Home, About | needed |
| Blog cover images (1 per post) | 1200×630 | Blog list/detail | needed (Phase 2 SVG fallbacks active via `lib/content/blog.ts`; upload 1200×630 WebP covers in Admin → Posts) |
| 7 service illustrations (SVG) | ~800×600 | Services, home | done in Phase 2 (`public/images/service-*.svg`) |

## Price inventory (every public price or price hint)
| File | Lines | What |
|---|---|---|
| `app/(site)/services/page.tsx` | 18-20 | metadata title "Packages & Pricing", description lists ₹7,999 / ₹14,999 / ₹24,999 / ₹1,499/mo and "Affordable" |
| `app/(site)/services/page.tsx` | 55-64 | eyebrow "Packages & Pricing", "Fixed-price, no-surprise", "Pick the package" |
| `app/(site)/services/page.tsx` | 67-77 | BYOK callout "less than ₹1 per blog post", "expensive monthly AI subscriptions" |
| `app/(site)/services/page.tsx` | 30-46, 104-129 | price-tier badges (Best Value, Most Popular, Add-On) + renders `s.price` |
| `app/(site)/services/page.tsx` | 170-178 | Domain & hosting "~₹3,000–₹4,000/year, billed at actuals" |
| `app/(site)/services/page.tsx` | 183-197 | "Not sure which package fits?" |
| `app/(site)/page.tsx` | 246-279 | "Packages & Pricing" eyebrow, "Website Services & Packages", "View All Packages", renders `s.price` + badge |
| `components/site/footer.tsx` | 21-26, 182-202 | `PACKAGE_LINKS` with ₹ prices, "Packages" column renders price |
| `components/site/contact-form.tsx` | 12-32, 57-77, 126, 200, 216-236 | package-name project types, `DEFAULT_BUDGET_OPTIONS` with ₹ prices, `matchBudgetForType`, "Estimated Budget" select |
| `app/(site)/contact/page.tsx` | 9-11, 78, 87-99 | metadata names priced packages; passes `settings.budgetOptions` to form |
| `lib/actions/inquiry.ts` | 15, 57-66, 87 | `budget` required in zod; budget saved and emailed |
| `prisma/seed.ts` | 99-108 | `hourlyRate`, `projectStartingRate`, `retainerMonthlyRate`, `advisoryWeeklyRate`, `budgetOptions` with ₹ |
| `prisma/seed.ts` | 125-193 | services with `price`, tier badges, "Optional Monthly Add-On", "Everything in Starter/SEO Growth Pro" |
| `prisma/seed.ts` | 277 | project content mentions "pricing preferences" (the client's customers; low priority, reword in Phase 5) |
| `prisma/schema.prisma` | 303-307 | DB defaults for rates/budget (keep, never render) |
| `app/admin/(dashboard)/settings` + `content` | — | admin editing of rates/prices (keep, rule 7) |
| JSON-LD (`components/site/json-ld.tsx`) | — | no `Offer`/`price` today. Keep it that way |
| Live DB rows | — | DB services/settings may hold prices beyond the seed, so code must simply never render `price`, rate or budget fields |

## Jargon inventory (public wording to translate)
- `app/layout.tsx` 27-29, 54-64: "Executive Portfolio & Headless CMS", "sub-50ms distributed APIs, Next.js products, applied AI systems", tech keywords.
- Home `app/(site)/page.tsx`: metadata 12-14 (tech list); badge fallback 70 "Full-Stack & Backend Projects"; hero fallbacks 78, 83 (tech stack; also DB `heroTitle`/`heroSubtitle` from seed 86-89); KPI strip 111-136 (Next.js 16, Node & Laravel, PostgreSQL, Redis & Docker); "Engineering Stack Overview" card + `ProjectDiagram` 140-198; "Technical Stack" skill % bars 307-355; Experience timeline 357-414 (seed achievements 331-357 heavy jargon); "Technical Notes / Latest Writing" + views 425-484; CTA 496-509 "scope, architecture goals".
- Navbar: availability default "Available for Full-Stack Projects" (also site layout line 22), drawer "Engineering Blog", "Projects & Case Studies", CV/resume buttons, aria "Command Menu".
- Footer: "Engineering & Product Notes", "full-stack architecture, performance, and technical SEO", bio "Full-Stack Software Engineer… custom CMS/CRM systems, SEO-first", "Engineering Blog", "Resume PDF".
- Services: seed package descriptions/features (Static Website, BYOK, Programmatic SEO, robots.txt, schema, WebP, uptime & SSL monitoring, GA4); BYOK callout.
- Projects list: metadata "authentication systems, full-stack architecture breakdowns"; subtitle "architecture breakdowns"; filter pills Full-Stack / Backend & API / AI & ML (usually zero counts); `ProjectCard` tech pills, "Inspect Case Study", fallback "Production Architecture & System Case Study", "Loading preview...".
- Project detail: summary/content from seed (lines of code, Zod, Drizzle, NextAuth, Edge/Node); `ProjectArchitectureGallery` ("System Architecture Topology", invented metrics); sidebar "Key Highlight"/"Architecture"/"Tech Stack"; "Back to Projects Directory"; "Schedule a Discussion".
- About: metadata "engineering philosophy, technical stack"; intro "systems reliability"; pillars Type-Safe End-to-End / Performance First (caching, streaming, indexed queries) / Resilient Systems (RBAC, rate limiting); Technical Stack bars; experience timeline; "Download CV".
- Contact: h1 "Project Inquiry & Contact"; FAQs "architectural scoping call", "GitHub, Linear, and Slack", "repositories, infrastructure configurations"; "Work Email"; "Engagement Type"; placeholder "goals, stack, and target timeline"; "Send Project Inquiry".
- Blog: list metadata/h1 "Engineering Blog & Notes", "systems architecture, Next.js internals, PostgreSQL scalability"; detail "Back to Engineering Blog"; all 3 seed posts are deeply technical (`fault-tolerant-hybrid-commerce…`, `nextjs-edge-compatible-auth…`, `building-production-ready-web-applications…`).
- `feed.xml`: "Engineering Articles & Insights", tech description.
- JSON-LD Person: `jobTitle` "Software Engineer & Freelance Full-Stack Developer", `knowsAbout` tech list.

## Long-text inventory (over the text budget)
- Home hero headline fallback: 14 words (max 8). Hero subtitle: ~27 words (max 20).
- Service card descriptions (seed): AI & Scale Engine ~20, SEO Growth Pro ~19, Care ~21 words (max 15).
- Experience achievements: each bullet 30-45 words (home + about).
- Testimonial (seed 385): ~50 words, more than 3 lines.
- About pillar descriptions: 17-20 words (max 15). About intro is borderline (~35 words).
- Services: BYOK callout ~40 words, hosting disclaimer ~25, CTA paragraph ~25.
- Project detail: summary ~40 words; case-study paragraphs 4-6 lines; bullets 40-60 words.
- Footer: newsletter blurb + bio duplicate content across pages.
- Duplication: experience timeline + skill bars + testimonials appear on both Home and About.

## Image inventory (what exists)
- `public/`: `apple-icon.png`, `favicon.ico`, `icon-dark.png`, `icon-light.png` (TNWR brand icons); `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (create-next-app boilerplate). No `public/images` folder, no photos, no illustrations, no `og.png`.
- Brand logo: Cloudinary `https://res.cloudinary.com/duzsrrztk/image/upload/v1795770233/tnwr.png` (TNWR wordmark).
- Project images: `Project.coverMedia` / `mobileCoverMedia` / `images[]` (Cloudinary Media). The seed creates none; real DB content is unknown. Fallback: `/api/screenshot` live screenshots of `liveUrl` (`thevowatelier.in`), refreshed by the cron. `ProjectCard` and the project-detail gallery use raw `<img>`, not `next/image`.
- `Post.coverMedia` exists but blog list/home cards do not render it.
- `Testimonial.avatarUrl` exists but the carousel does not render it; the seed has none.
- No owner photo field anywhere (`User.image` belongs to the admin account).
- `next.config` `images.remotePatterns`: `res.cloudinary.com`, `*.amazonaws.com`, `api.microlink.io`, `s0.wp.com`; formats `avif`/`webp`; qualities `[75, 90]`.

## Font-size violations (fix in files you touch; rule 4)
`text-xs` and custom sizes (`text-[9.5px]`, `[10px]`, `[10.5px]`, `[11px]`, `[11.5px]`, `[13px]`, `[13.5px]`, `[15px]`, `[25px]`, `[46px]`) appear in: `app/(site)/page.tsx`, `services`, `about`, `contact`, `projects` (list + detail), `blog/[slug]`, `components/site/navbar`, `footer`, `contact-form`, `project-card`, `blog-explorer`, `testimonials-carousel`, `project-architecture-gallery`, `studio-control-bar`. Replace them with named classes ≥ `text-sm` (large custom sizes → `text-2xl`…`text-5xl`).

## Env vars I must add manually
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: digits with country code, e.g. `91XXXXXXXXXX` (needed from Phase 1).
- `NEXT_PUBLIC_SITE_URL=https://tnwr.in`: confirm it is set in production.
- (Phase 9, later) `IP_HASH_SALT` optional; `TURNSTILE_SECRET_KEY` + `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to enforce spam protection; cron secret (reuse whatever the screenshot cron uses).

## Docker/Caddy/deployment changes I must make manually
(none yet)

## Prisma/database commands I must run
(none yet. Seed edits in later phases only take effect if the owner re-runs `pnpm db:seed` locally; WARNING: the seed deletes all existing content first.)

## TODO(owner) items
| File | Line | What is needed |
|---|---|---|
| `prisma/seed.ts` | 381-385 | Testimonial has no real person's name ("Founder & Creative Director"). Provide real name, role, avatar and permission, or it stays hidden/placeholder (filtered out on Home in `app/(site)/page.tsx` and About in `app/(site)/about/page.tsx`) |
| `components/site/testimonials-carousel.tsx` | ~66 ("✓ Verified Client") | Confirm the badge is truthful |
| `components/site/project-architecture-gallery.tsx` | — | Invented metrics ("24ms P99", "48k evt/s", "99.99% SLA") **resolved in Phase 5** (replaced with real `BrowserFrame` + `PhoneFrame` switcher); upload 3–4 extra case-study gallery screenshots (1440×900) in Admin → Projects → Media to add inner-page preview tabs |
| `app/layout.tsx` | 29 | "sub-50ms distributed APIs" unverified claim — **resolved in Phase 1** (replaced with plain-language description) |
| `prisma/seed.ts` | 263 | Code statistics (5,860+ lines, 67 files) **resolved in Phase 5** (replaced with plain-language copy in `seed.ts` and `lib/content/projects.ts`); add verified client outcome metrics or client quote for The Vow Atelier once shared and approved by the client |
| `app/(site)/contact/page.tsx` | 21, 114 | Confirm "reply within 24 hours" and "start within 5–7 business days" match your current schedule |
| `app/(site)/about/page.tsx` | 31 | Add real founder portrait (`~800×800` WebP) at `public/images/owner-photo.webp` and update `OWNER_PHOTO_SRC` |
| `lib/content/blog.ts` | 77 | Upload real `1200×630` WebP cover images per post in Admin → Posts to replace the Phase 2 SVG fallback illustrations |
| `lib/brand.ts` | — | "ClickGrow" is a temporary name. Final brand name, logo and icons needed |
| `prisma/seed.ts` | 43 | Hardcoded default admin password fallback `"tnwr@123!"`. Set `ADMIN_PASSWORD` when seeding (security note) |

## Phase logs
### Phase 0: 2026-12-13
- New files: `REFACTOR_PROGRESS.md`. Changed files: none (read-only audit).
- Baseline checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 50 tests).
  - `pnpm build`: passed (Prisma client generated, Next.js build succeeded, 34/34 pages generated).
- Notes for next phases: see "Next phase" and the pitfalls there.

### Phase 1: 2026-12-13
- New files: `lib/whatsapp.ts`, `components/site/whatsapp-button.tsx`, `components/site/floating-whatsapp.tsx`.
- Changed files: `lib/brand.ts`, `lib/env.ts`, `components/site/brand-logo.tsx`, `components/site/json-ld.tsx`, `components/site/navbar.tsx`, `components/site/footer.tsx`, `components/site/contact-form.tsx`, `app/layout.tsx`, `app/(site)/layout.tsx`, `app/(site)/page.tsx`, `app/(site)/services/page.tsx`, `app/(site)/contact/page.tsx`, `app/(site)/about/page.tsx`, `app/(site)/projects/page.tsx`, `app/(site)/projects/[slug]/page.tsx`, `app/(site)/blog/page.tsx`, `app/(site)/blog/[slug]/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/feed.xml/route.ts`, `lib/actions/inquiry.ts`, `prisma/seed.ts`, `tests/e2e/public.spec.ts`, `tests/unit/site.test.ts`.
- Verification checks:
  - Font-size & price audit across all 24 touched files: passed (0 `text-xs`/`text-[...]` font violations, 0 `₹` price strings).
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 51 tests — added `getWhatsAppUrl` coverage and budgetless inquiry test).
  - `pnpm build`: passed (Prisma client generated, Next.js build succeeded, 34/34 pages generated).

### Phase 2: 2026-12-13
- New files: `lib/content/services.ts`, `public/images/service-business-websites.svg`, `public/images/service-easy-edit-admin.svg`, `public/images/service-blog-management.svg`, `public/images/service-google-visibility.svg`, `public/images/service-smart-ai-assistants.svg`, `public/images/service-booking-orders.svg`, `public/images/service-care-support.svg`, `components/site/device-frames.tsx`, `components/site/service-icon.tsx`, `components/site/section-header.tsx`, `components/site/split-section.tsx`, `components/site/cta-strip.tsx`.
- Changed files: `components/site/project-card.tsx`, `components/site/article-content.tsx`, `components/site/blog-explorer.tsx`, `components/site/faq-accordion.tsx`, `components/site/json-ld-inspector.tsx`, `components/site/like-button.tsx`, `components/site/project-architecture-gallery.tsx`, `components/site/studio-control-bar.tsx`, `components/site/testimonials-carousel.tsx`, `tests/unit/site.test.ts`.
- Verification checks:
  - Shared-component audit across all `components/site/*.tsx` and `public/images/*.svg`: passed (0 raw `<img>` tags, 0 `text-xs`/arbitrary font-size violations, 0 `₹` price strings).
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 52 tests — added `Public Services Content & Visual Assets` unit test covering exact 7 services, word budget, zero prices/jargon, WhatsApp messages, and 800×600 SVG files).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated).

### Phase 3: 2026-12-13
- New files: none.
- Changed files: `app/(site)/page.tsx`, `tests/unit/site.test.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 53 tests — added `Home Page (Phase 3)` unit test verifying shared component usage, zero font-size violations, zero prices/rates, and removal of legacy stack/timeline blocks).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated).

### Phase 4: 2026-12-13
- New files: none.
- Changed files: `app/(site)/services/page.tsx`, `tests/unit/site.test.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 54 tests — added `Services Page (Phase 4)` unit test verifying all 7 static services, shared components, `id={service.slug}` anchors, ≤ 5 FAQs with ≤ 2 sentences each, zero prices/jargon, and zero font-size violations).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated; `/services` statically prerendered).

### Phase 5: 2026-12-13
- New files: `lib/content/projects.ts`.
- Changed files: `components/site/project-card.tsx`, `components/site/project-architecture-gallery.tsx`, `app/(site)/projects/page.tsx`, `app/(site)/projects/[slug]/page.tsx`, `prisma/seed.ts`, `tests/unit/site.test.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 56 tests — added `Projects & Case Studies (Phase 5)` unit tests verifying plain-language translation, text budgets, zero raw `<img>`, zero prices/invented metrics/jargon, no `techStack` on cards, collapsed `<details>` `"Tech details"` disclosure on case studies, and zero font-size violations).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated; `/projects` partial-prerendered and `/projects/the-vow-atelier-ecommerce-cms` statically prerendered).

### Phase 6: 2026-12-13
- New files: `public/images/about-founder.svg`.
- Changed files: `app/(site)/about/page.tsx`, `app/(site)/contact/page.tsx`, `components/site/contact-form.tsx`, `lib/actions/inquiry.ts`, `tests/unit/site.test.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 59 tests — added `About & Contact (Phase 6)` unit tests verifying optional `Phone/WhatsApp:` prefixing in `submitInquiry` + DB cleanup, `about-founder.svg` 800×800 dimensions and zero CSS vars/prices, About page removal of stack/timeline/CV and named-only testimonials, Contact WhatsApp-first hub, `PUBLIC_SERVICES` selector, E2E form selectors, ≤ 5 FAQs with ≤ 2 sentences each, and zero font-size violations).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated; `/about` statically prerendered and `/contact` partial-prerendered).

### Phase 7: 2026-12-14
- New files: `lib/content/blog.ts`.
- Changed files: `app/(site)/page.tsx`, `components/site/blog-explorer.tsx`, `app/(site)/blog/page.tsx`, `app/(site)/blog/[slug]/page.tsx`, `app/feed.xml/route.ts`, `prisma/seed.ts`, `tests/unit/site.test.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 61 tests — added `Blog & RSS Feed (Phase 7)` unit tests verifying plain-language translation, text budgets, custom Admin post pass-through, `next/image` cover rendering, removal of list-card view counts, preservation of `PostStatsHole`/`LikeButton`/`ReadingProgress`/`ShareArticleButton`/`ArticleJsonLd`/`OWNER_NAME`, zero prices/jargon, zero font-size violations, and clean RSS 2.0 XML output).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated; `/blog` and all 3 `/blog/[slug]` routes partial-prerendered and `/feed.xml` dynamic).

### Phase 8: 2026-12-14
- New files: `app/not-found.tsx`, `app/opengraph-image.tsx`.
- Changed files: `app/layout.tsx`, `app/(site)/page.tsx`, `app/(site)/services/page.tsx`, `app/(site)/projects/page.tsx`, `app/(site)/projects/[slug]/page.tsx`, `app/(site)/about/page.tsx`, `app/(site)/contact/page.tsx`, `app/(site)/blog/page.tsx`, `app/(site)/blog/[slug]/page.tsx`, `components/site/json-ld.tsx`, `components/site/footer.tsx`, `components/site/navbar.tsx`, `components/site/floating-whatsapp.tsx`, `components/site/faq-accordion.tsx`, `components/site/project-diagram.tsx`, `tests/unit/site.test.ts`, `tests/e2e/public.spec.ts`, `REFACTOR_PROGRESS.md`.
- Verification checks:
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors/warnings).
  - `pnpm test`: passed (7 test files, 65 tests — added `Polish, SEO & Final Site-Wide QA (Phase 8)` suite verifying `app/not-found.tsx` Server Component & links, live `1200×630` PNG generation from `app/opengraph-image.tsx`, site-wide zero `text-xs`/arbitrary font-size/raw `<img>`/price/invented-metric audit across all public routes and `components/site/**`, `public/images/*.svg` checks, mobile dock + `FloatingWhatsApp` + `Footer` clearance, `robots()`, and all 4 JSON-LD schemas).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 35/35 pages generated; `/_not-found` and `/opengraph-image` statically prerendered under `cacheComponents: true`).
  - Playwright E2E (`pnpm e2e`): skipped locally because Playwright browser binaries (`~/.cache/ms-playwright`) and system Chrome/Chromium are not installed in this environment; `tests/e2e/public.spec.ts` assertions were audited against all routes and extended to verify `/opengraph-image`.

## Next phase
Phase 9, Optional technical fixes. Read this whole file first. Only proceed if requested by the owner. Scope:
1. Optional `IP_HASH_SALT` support for hashing visitor/inquiry IPs (falling back safely when unset; never touch `.env*` files).
2. Optional Cloudflare Turnstile verification on the public contact/newsletter forms when `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are configured (graceful no-op when unset).
3. Verify screenshot refresh cron secret handling (`app/api/cron/refresh-screenshots`) and harden `prisma/seed.ts` default `ADMIN_PASSWORD` fallback (without running the seed).
4. Optional plain-language `/privacy` page (linked from footer if added) respecting all text budget, font-size, and plain-language rules.
5. Add unit tests for any Phase 9 changes, run `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, `pnpm build`, update this file, and stop.
