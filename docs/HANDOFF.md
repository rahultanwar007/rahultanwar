# Project Handoff — Rahul Tanwar Freelance Portfolio

> Context file so any new AI/agent conversation can continue exactly where we left off.
> Full technical plan: [docs/PLAN.md](./PLAN.md)

## Current status (2026-11-12)
- ✅ Sample homepage built in `app/page.tsx` (single client component, light theme, sections: hero, stats, about, services, filterable projects, skills, experience timeline, process, testimonials, contact form, footer).
- ✅ `app/globals.css` — dark mode removed, light only, shadcn theme tokens integrated.
- ✅ `app/layout.tsx` — SEO metadata for Rahul Tanwar, Sonner Toaster.
- ✅ `lucide-react` installed (note: v1.x has **no brand icons** — GitHub/LinkedIn are inline SVG components in `page.tsx`).
- ✅ Project running in WSL: `/home/tanwar/projects/rahultanwar` (Node 22, pnpm 10).
- ✅ **Phase 0 completed**:
  - Full dependency stack installed (Prisma 7.10.1, Better Auth, Tiptap, Shiki, Resend, Cloudinary, AWS S3 SDK, Zod, TanStack Table, Sonner, Pino, etc.).
  - shadcn/ui configured with `base-nova` preset and 19 components installed (`components/ui/*`).
  - Next.js 16 configured with `output: "standalone"`, `cacheComponents: true`, `partialPrefetching: true`, and custom `cacheHandlers.remote`.
  - Redis cache handler implemented (`lib/cache/redis-cache-handler.js`) with defensive in-memory fallback.
  - Zod-based environment validation implemented (`lib/env.ts`), `.env.example` created, `.env.local` updated with Better Auth secrets.
  - Docker Compose dev stack configured (`docker-compose.yml`) with PostgreSQL 17, Redis 7, MinIO, healthchecks, and `.dockerignore`. Local system Postgres separation preserved per user note.
  - Vitest + Playwright configured, unit test passing, `tsc --noEmit` + `eslint` + `next build` all 100% green.
- ✅ **Phase 1 completed**:
  - Prisma schema created (`prisma/schema.prisma`) with PostgreSQL provider and full data models:
    - Better Auth: `User` (with `role`), `Session`, `Account`, `Verification`.
    - Pluggable media: `Media`.
    - Content: `Project`, `ProjectImage`, `Post`, `Tag`, `PostTag`, `Service`, `Skill`, `Experience`, `Testimonial`, `Inquiry`, `SiteSettings`, `Subscriber`.
  - Prisma 7 configuration file (`prisma.config.ts`) loading both `.env` and `.env.local`.
  - Prisma client generated and singleton instantiated with `@prisma/adapter-pg` pool in `lib/prisma.ts`.
  - Initial SQL migration created (`prisma/migrations/20261112000000_init/migration.sql`) and deployed to PostgreSQL in Docker.
  - Comprehensive seed script implemented (`prisma/seed.ts`) and executed: admin user, site settings, services, skills, projects, experiences, testimonials, blog post.
  - Unit tests added (`tests/unit/schema.test.ts`), `tsc`, `eslint`, `vitest`, and `next build` all 100% passing.
- ✅ **Phase 2 completed**:
  - Defined `StorageProvider` interface and types in [lib/storage/types.ts](file:///home/tanwar/projects/rahultanwar/lib/storage/types.ts).
  - Implemented `CloudinaryProvider` in [lib/storage/cloudinary.ts](file:///home/tanwar/projects/rahultanwar/lib/storage/cloudinary.ts) with buffer stream upload, asset deletion, dynamic URL transformation (width, quality, format), and signed upload URLs.
  - Implemented `S3Provider` in [lib/storage/s3.ts](file:///home/tanwar/projects/rahultanwar/lib/storage/s3.ts) supporting AWS S3, MinIO, and Cloudflare R2 with presigned URLs and custom endpoint path styling.
  - Created storage orchestrator in [lib/storage/index.ts](file:///home/tanwar/projects/rahultanwar/lib/storage/index.ts) with `getStorage()` and provider-agnostic `resolveMediaUrl()`.
  - Implemented Next.js image loader in [lib/storage/image-loader.ts](file:///home/tanwar/projects/rahultanwar/lib/storage/image-loader.ts).
  - Added comprehensive storage unit tests in [tests/unit/storage.test.ts](file:///home/tanwar/projects/rahultanwar/tests/unit/storage.test.ts).
  - Verified `tsc`, `eslint`, `vitest` (10/10 tests pass), and `next build` all 100% green.
- ✅ **Phase 3 completed**:
  - Implemented Redis client singleton with reconnection strategy, offline queue management, and health checking (`lib/redis.ts`).
  - Created Next.js 16 remote cache handler (`lib/cache/redis-cache-handler.js`) supporting tag invalidation, TTL management, and in-memory fallback.
  - Implemented atomic Redis sliding-window rate limiter (`lib/rate-limit.ts`) with custom windowing and in-memory fallback for contact form, login, likes, and newsletter.
  - Implemented high-performance view and like counters (`lib/views.ts`) with 1-hour visitor deduplication, Redis Sets, atomic INCR/DECR, and scheduled database flushing (`flushMetricsToDatabase`).
  - Added comprehensive unit tests in [tests/unit/redis.test.ts](file:///home/tanwar/projects/rahultanwar/tests/unit/redis.test.ts) (9 tests).
  - Verified `tsc`, `eslint`, `vitest` (19/19 tests passing across all suites), and `next build` all 100% green.
- ✅ **Phase 4 completed**:
  - Better Auth configured with Prisma adapter (`lib/auth.ts`): email + password authentication, public sign-up permanently disabled (`disableSignUp: true`), admin role schema mapping, 7-day session lifetimes.
  - Client auth provider created (`lib/auth-client.ts`) exporting `signIn`, `signOut`, `useSession`.
  - Next.js catch-all route handler configured (`app/api/auth/[...all]/route.ts`) using `toNextJsHandler(auth.handler)`.
  - Server-only Data Access Layer created (`lib/dal.ts`) with `getCurrentUser()`, `getSession()`, `requireUser()`, and strict role-based guard `requireAdmin()`.
  - Next.js 16 Proxy implemented (`proxy.ts`): optimistic redirect from `/admin/*` to `/admin/login`, preserving return path (`from`), and attaching enterprise security headers (CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy).
  - Built polished Admin Login page (`app/admin/login/page.tsx` + `login-form.tsx`) and Dashboard shell (`app/admin/page.tsx` + `sign-out-button.tsx`) using shadcn/ui components with Suspense streaming boundaries for Next 16 Partial Prefetching.
  - Added comprehensive unit tests in [tests/unit/auth.test.ts](file:///home/tanwar/projects/rahultanwar/tests/unit/auth.test.ts) (8 tests).
  - Verified `tsc`, `eslint`, `vitest` (27/27 tests passing across 5 suites), and `next build` (Partial Prerendering on `/admin` and `/admin/login`) all 100% green.
- ✅ **Phase 5 completed**:
  - Deconstructed monolithic client homepage into modular, database-driven React Server Components (`app/(site)/page.tsx`) with Next.js 16 `'use cache'` (`cacheTag("homepage")`, `cacheLife({ revalidate: 3600, expire: 86400 })`).
  - Created public layout (`app/(site)/layout.tsx`) with responsive `Navbar`, hardcoded year `Footer`, and `PersonJsonLd`.
  - Built full public route catalog:
    - `/projects` — filterable grid by category with Suspense-wrapped `searchParams`.
    - `/projects/[slug]` — full case study with `generateStaticParams`, dynamic metadata, tech stack pills, gallery, and `ProjectJsonLd`.
    - `/blog` — engineering notes directory with tag filtering.
    - `/blog/[slug]` — Next 16 **Hole Punching**: remote Redis-cached static article shell (`'use cache: remote'`, `cacheTag("post:<slug>")`) + streaming `<Suspense>` hole (`PostStatsHole`) calling `await connection()` with real-time views and interactive optimistic `<LikeButton />`.
    - `/services` — capability breakdown and collaboration models from database.
    - `/about` — professional background, engineering philosophy, experience timeline, and testimonials.
    - `/contact` — direct channels, FAQs, and `<ContactForm />`.
  - Implemented Server Actions: `submitInquiry` (Zod + sliding-window rate limit + PostgreSQL + optional Resend), `subscribeNewsletter` (Zod + rate limit + PostgreSQL), and `toggleLikeAction`.
  - Built SEO infrastructure: dynamic `app/sitemap.ts`, `app/robots.ts`, `app/feed.xml/route.ts` (RSS 2.0 feed), and JSON-LD structured data (`Person`, `BlogPosting`, `CreativeWork`).
  - Added comprehensive unit tests in [tests/unit/site.test.ts](file:///home/tanwar/projects/rahultanwar/tests/unit/site.test.ts) (10 tests).
  - Verified `tsc`, `eslint`, `vitest` (37/37 tests passing across all 6 test suites), and `next build` (all 21 static and partially prerendered pages green) 100% clean.
- ✅ **Phase 6 completed**:
  - Full Admin CMS Dashboard built under `app/admin/(dashboard)/`:
    - **Overview** (`/admin`): KPI cards (projects, posts, total views, inquiries, subscribers), recent inquiries stream, top articles ranked by views.
    - **Projects CMS** (`/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]/edit`): data table, slug auto-generation, multi-tech tag inputs, metrics, external URLs, featured toggle, status switcher, delete confirmation dialog.
    - **Blog CMS** (`/admin/posts`, `/admin/posts/new`, `/admin/posts/[id]/edit`): Tiptap rich-text editor with headings, bold, italic, lists, quote, code blocks, links, and image embedding; computed reading time; tag multi-connect; SEO panel; views counter; live preview link.
    - **Content Manager** (`/admin/content`): tabbed management for Services (title, summary, features), Technical Skills (by category with proficiency), Career Experience timeline, and Client Testimonials.
    - **Media Library** (`/admin/media`): drag/drop file upload to active pluggable storage provider (Cloudinary/S3), asset grid with mime badges, one-click URL copy, and deletion.
    - **Inquiries Inbox** (`/admin/inquiries`): filter by status tabs (`ALL`, `NEW`, `READ`, `REPLIED`, `ARCHIVED`), status dropdown updater, mailto response launcher, deletion.
    - **Subscribers Management** (`/admin/subscribers`): subscriber search, active/unsubscribed toggle, deletion, and one-click CSV export via `/api/admin/subscribers/export`.
    - **Site Settings & Resume** (`/admin/settings`): hero headlines, availability badge toggle & text, contact email, socials, default SEO meta, and Curriculum Vitae (Resume) PDF upload linked to `/api/resume` tracking downloads.
  - Added comprehensive unit tests in [tests/unit/admin.test.ts](file:///home/tanwar/projects/rahultanwar/tests/unit/admin.test.ts) (13 tests).
  - Verified `tsc`, `eslint`, `vitest` (50/50 tests passing across all 7 test suites), and `next build` (all 36 static and partially prerendered routes green) 100% clean.
- ✅ **Phase 7 completed**:
  - Multi-stage production `Dockerfile` created and built (`rahultanwar-app:production`):
    - Node 22 on Alpine Linux (`node:22-alpine`)
    - Non-root `nextjs` execution user (UID/GID 1001)
    - Standalone Next.js 16 output (`.next/standalone`, `.next/static`, `public`, `prisma`)
    - Image footprint reduced to just **91.4 MB**
    - Instant cold start (`✓ Ready in 0ms`)
  - Production Docker Compose stack (`docker-compose.prod.yml`):
    - `postgres`: PostgreSQL 17-alpine with persistent volume `postgres_data` and healthcheck
    - `redis`: Redis 7-alpine with append-only persistence (AOF) volume `redis_data` and healthcheck
    - `migrate`: automated one-shot migration runner (`npx prisma migrate deploy`) executing before app start
    - `app`: standalone Next.js production container (`rahultanwar-app:production`) with healthcheck
    - `caddy`: Caddy 2 reverse proxy with automated HTTPS/TLS, HTTP/3 (QUIC), zstd/gzip compression, immutable static asset caching, and enterprise security headers
    - `backup`: automated daily PostgreSQL `pg_dump` daemon with gzip compression and 14-day retention rotation
  - Production `Caddyfile` configured with reverse proxy to `app:3000`, HSTS, CSP, and static caching.
  - Production `.env.example` template documented with all deployment variables.
  - Verified `docker compose -f docker-compose.prod.yml config` validates cleanly with 0 syntax errors.
  - Verified `tsc`, `eslint`, and `vitest` (50/50 tests passing across all 7 test suites) all 100% green.
- ✅ **Phase 8 completed & verified**:
  - Unit tests: **50/50 passing** across 7 test suites in Vitest (`pnpm test` finishes in ~9s).
  - TypeScript type checking: **0 errors** (`pnpm exec tsc --noEmit`).
  - ESLint: **0 errors, 0 warnings** (`pnpm lint`).
  - Next.js 16 standalone production build: **36/36 routes generated** cleanly in ~1.5 minutes (`pnpm build`).
  - Standalone server running at `http://localhost:3000` consuming only ~240 MB RAM.
  - Playwright E2E test suite: **6/6 tests passing (100% green)**:
    - `public.spec.ts`:
      - `✓ loads the homepage with hero and key sections`
      - `✓ navigates through public pages (/projects, /blog, /services, /about, /contact)`
      - `✓ submits contact inquiry successfully (creates inquiry in PostgreSQL & shows confirmation)`
      - `✓ verifies SEO and feed endpoints return valid output (robots.txt, sitemap.xml, feed.xml)`
    - `admin.spec.ts`:
      - `✓ redirects unauthenticated users from /admin to /admin/login`
      - `✓ signs in successfully with seeded credentials, verifies Better Auth session, and navigates across CMS modules (/admin, /admin/posts, /admin/projects, /admin/content, /admin/settings)`
  - GitHub Actions CI workflow implemented in `.github/workflows/ci.yml`.
  - Memory optimization for 8 GB RAM machines:
    - Next.js 16 worker throttling configured in `next.config.ts` (`experimental: { cpus: 2 }`) preventing CPU and memory thrashing.
    - PostgreSQL connection pool configured with `max: 3` connections in `lib/prisma.ts`.
    - WSL 2 memory configured in `/mnt/c/Users/Acer/.wslconfig` (`memory=4.5GB`, `swap=4GB`).
- 🟢 **Project Status: 100% Complete & Production Ready**. All 8 phases are fully implemented, verified, and passing.

## Important framework notes
- Next.js **16.4.6**, React 19.3, Tailwind v4, pnpm 10.
- Read `node_modules/next/dist/docs/` before writing code (see `AGENTS.md`).
- `cacheComponents: true` + `partialPrefetching: true` are enabled → use `'use cache'`, `'use cache: remote'`, `cacheTag`, `cacheLife`, `revalidateTag`; request-time reads must be inside `<Suspense>`.
- `new Date()` in a component breaks prerender under Cache Components (footer year is hardcoded).
- `middleware.ts` is now **`proxy.ts`** in Next 16.

## Confirmed decisions
| Topic | Decision |
|---|---|
| Framework | Next.js 16 App Router, shadcn/ui, lucide-react |
| DB / ORM | PostgreSQL + **Prisma** |
| Cache | **Redis** — custom `cacheHandlers.remote` for `'use cache: remote'`, rate limiting, counters |
| Storage | Cloudinary now, S3 later — `StorageProvider` interface, switch via `STORAGE_PROVIDER` env; DB stores `provider + key` |
| Auth | **Better Auth** — email + password only, single admin, sign-up disabled (admin created by seed), no OAuth, no Clerk; `role` column kept for future growth. Replace NextAuth vars in `.env.local` with `BETTER_AUTH_SECRET` / `BETTER_AUTH_URL` |
| Blog interactions | **Likes + views only** in v1. Comments deferred to a later phase |
| Blog editor | **Tiptap** — resizable images (drag handles like Google Docs, width %, alignment, captions), code blocks with language picker + Shiki highlighting |
| Blog caching | Hole punching: post body cached in Redis (`'use cache: remote'` + `cacheTag("post:<slug>")`); likes/views/comments are dynamic `<Suspense>` holes read from DB |
| Email | **Resend + React Email** |
| Extras | Umami analytics, Cloudflare Turnstile, Sentry, newsletter subscribers, downloadable resume (PDF uploaded in admin → "Download Resume" button) |
| Hosting | Own **VPS**, Docker Compose + Caddy (HTTPS), `output: "standalone"` |
| Delivery | **Phased** — each phase ends with green lint/typecheck/build + user review |

## Open questions
None. All 8 phases complete and passing.

## WSL environment setup (one-time)
Node is not installed inside WSL (the `pnpm` found was the Windows shim at `/mnt/c/...`). Install Node 22 LTS via nvm, then pnpm via corepack:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.bashrc
nvm install 22
corepack enable
corepack prepare pnpm@10.27.0 --activate
cd ~/projects/rahultanwar && rm -rf node_modules .next && pnpm install
```
Optional: stop Windows PATH leaking into WSL by adding to `/etc/wsl.conf`:
```
[interop]
appendWindowsPath = false
```
then `wsl --shutdown` from PowerShell.

## Phases
- [x] **0. Foundation** — shadcn init, env validation (zod), Next 16 cacheHandler, Docker dev stack (Postgres + Redis)
- [x] **1. Database** — Prisma schema, migrations, seed (admin user + current homepage content)
- [x] **2. Storage** — Cloudinary provider + S3 provider behind flag
- [x] **3. Redis** — cache handler, rate limiter, view counters
- [x] **4. Auth** — admin login, DAL `requireAdmin()`, `proxy.ts` optimistic redirect
- [x] **5. Public site** — homepage from DB, projects, blog (hole punching; likes + views only), SEO (sitemap, robots, RSS, OG images, JSON-LD)
- [x] **6. Admin dashboard** — CRUD for projects/posts/media/inquiries/content/settings, Tiptap CMS, newsletter, resume
- [x] **7. Docker prod** — multi-stage Dockerfile, compose prod, Caddy, backups
- [x] **8. QA / CI** — Vitest (50/50 tests), Playwright E2E (6/6 tests), GitHub Actions, Memory Optimization for 8 GB RAM

## How to resume in a new conversation
Say: *"Read `docs/HANDOFF.md` and `docs/PLAN.md`, then continue."*

