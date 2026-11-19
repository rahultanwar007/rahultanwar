# Full-Stack Freelance Portfolio — Implementation Plan

## Goal
Turn the current static homepage into a production-grade, SEO-optimized, full-stack portfolio with:
- Public site: Home, Projects, Blog, Services, About, Contact
- **CMS for blogs** (drafts, publish, tags, cover images, SEO fields)
- **Admin dashboard** to manage projects, blog posts, testimonials, services, skills, experience, contact inquiries, media, and site settings
- Postgres + Redis + pluggable media storage (Cloudinary now → S3 later, switched by one env var)
- Everything runnable via **Docker Compose** (dev + prod)

Stack baseline (yours): **Next.js 16 (App Router, Cache Components), PostgreSQL, Redis, shadcn/ui, lucide-react, Cloudinary/S3, Docker.**

---

## User Review Required

> [!IMPORTANT]
> **Next.js 16 specifics we'll follow** (verified in `node_modules/next/dist/docs`):
> - `cacheComponents: true` is already on → data caching uses `'use cache'` + `cacheTag()` + `cacheLife()`, and admin mutations call `revalidateTag()` / `updateTag()`.
> - `middleware.ts` is renamed **`proxy.ts`** in Next 16 — we use it only for an *optimistic* admin redirect; real auth checks live in the Data Access Layer.
> - Session reads can't be in the static shell → admin UI streams behind `<Suspense>`.
> - Redis is wired as a **custom `cacheHandlers.remote`** so `'use cache: remote'` survives restarts and is shared across containers.

> [!WARNING]
> The current `app/page.tsx` is one 1,400-line client component. It will be **split into server components** (data from DB) with small client islands (mobile menu, project filter, contact form). Visual design stays the same.

---

## Suggested Additions to Your Stack

| Need | Recommendation | Why |
|---|---|---|
| ORM / migrations | **Prisma** + Prisma Migrate (`@prisma/adapter-pg`) | Chosen by you; schema-first, Prisma Studio for quick data edits |
| Auth | **Better Auth** | Email + password only, single `ADMIN`, role column ready for growth. Clerk not needed — no RBAC requirement yet and it adds a paid external dependency |
| Validation | **Zod** + **react-hook-form** | Shared schemas for Server Actions + forms |
| Blog editor | **Tiptap** (rich text, stored as JSON + rendered HTML) | Notion-like editing, image upload into the storage layer, code blocks with syntax highlighting (**Shiki**) |
| Email | **Resend** (+ React Email templates) | Contact-form notifications & auto-reply |
| Rate limiting | Redis-based limiter (`rate-limiter-flexible`) | Protect contact form & login from abuse |
| Spam protection | **Cloudflare Turnstile** on contact form | Invisible, free, privacy-friendly |
| Analytics | **Umami** (self-hosted, in Docker) | Privacy-friendly, no cookie banner needed |
| Tables / charts in admin | **TanStack Table** + shadcn **Charts** (Recharts) | Sortable/filterable data tables, dashboard stats |
| Toasts / theme | **sonner** (shadcn) | Admin feedback |
| Testing | **Vitest** (unit) + **Playwright** (e2e) | Confidence for CMS flows |
| Reverse proxy | **Caddy** (auto-HTTPS) in prod compose | Recommended by Next self-hosting docs |
| Logging / errors | **pino** + optional **Sentry** | Production debugging |
| CI | **GitHub Actions** (lint, typecheck, test, build Docker image) | |

---

## Decisions (confirmed)

| Topic | Decision |
|---|---|
| ORM | **Prisma** (Postgres) |
| Blog editor | **Tiptap** with resizable images (drag handles, Google-Docs style), alignment, captions, and code blocks with language picker + syntax highlighting |
| Auth | **Email + password only**, single admin, no OAuth. `role` column kept so more users/roles can be added later without migration pain |
| Email | **Resend + React Email** templates |
| Extras | **All included**: Umami, Turnstile, Sentry, newsletter subscribers, downloadable resume |
| Hosting | **Own VPS** with Docker Compose + Caddy |
| Blog caching | Static post content cached in **Redis**; likes/views rendered as dynamic "holes" read from DB per request |
| Delivery | **Phased**, each phase ends with green build + your review |

| Auth library | **Better Auth** (email + password, Prisma adapter, sign-up disabled, admin seeded). Env: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` |
| Blog interactions | **Likes + views only** in v1; comments added in a later phase |

> [!NOTE]
> No open questions remain — ready to start Phase 0.

---

## Architecture

```mermaid
flowchart LR
  U[Visitor / Admin] --> C[Caddy reverse proxy]
  C --> N["Next.js 16 app (standalone)"]
  N -->|Prisma| P[(PostgreSQL)]
  N -->|"cache handler, rate limit, view counts"| R[(Redis)]
  N -->|StorageProvider interface| S{"STORAGE_PROVIDER"}
  S -->|cloudinary| CL[Cloudinary]
  S -->|s3| S3[AWS S3 / R2 / MinIO]
  N --> E[Resend email]
  C --> UM["Umami analytics (optional)"]
  UM --> P
```

### Request / caching flow
```mermaid
sequenceDiagram
  participant V as Visitor
  participant N as Next.js
  participant R as Redis (use cache: remote)
  participant DB as Postgres
  participant A as Admin
  V->>N: GET /blog/my-post
  N->>R: cache lookup (tag: post:my-post)
  alt hit
    R-->>N: cached RSC payload
  else miss
    N->>DB: select post
    N->>R: store with tags [posts, post:my-post]
  end
  N-->>V: static shell + streamed content
  A->>N: Server Action: updatePost()
  N->>DB: update
  N->>N: revalidateTag("post:my-post"), revalidateTag("posts")
```

---

## Proposed Changes

### Phase 0 — Foundation & Tooling

#### [MODIFY] package.json
Add: `prisma @prisma/client @prisma/adapter-pg better-auth @node-rs/argon2 @react-email/components @marsidev/react-turnstile @sentry/nextjs @tiptap/extension-code-block-lowlight lowlight zod react-hook-form @hookform/resolvers ioredis cloudinary @aws-sdk/client-s3 @aws-sdk/s3-request-presigner @tiptap/react @tiptap/starter-kit shiki resend sonner @tanstack/react-table slugify reading-time server-only pino`
Dev: `vitest @playwright/test tsx`
Scripts: `db:generate`, `db:migrate`, `db:seed`, `db:studio` (Prisma Studio), `test`, `e2e`, `docker:dev`, `docker:prod`.

#### shadcn/ui init
`pnpm dlx shadcn@latest init` (light theme only, slate base) + components: button, card, input, textarea, select, dialog, dropdown-menu, table, tabs, badge, form, sonner, sheet, sidebar, chart, skeleton, switch, alert-dialog.

#### [MODIFY] next.config.ts
```ts
const nextConfig: NextConfig = {
  output: "standalone",               // small Docker image
  cacheComponents: true,
  partialPrefetching: true,
  cacheHandlers: {
    remote: require.resolve("./lib/cache/redis-cache-handler.js"),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "*.amazonaws.com" },
    ],
  },
  turbopack: { /* existing tailwind rule */ },
};
```

#### [NEW] lib/env.ts
Zod-validated env (fails fast at boot): `DATABASE_URL, REDIS_URL, AUTH_SECRET, STORAGE_PROVIDER, CLOUDINARY_*, AWS_*, RESEND_API_KEY, NEXT_PUBLIC_SITE_URL`.

---

### Phase 1 — Database (Postgres + Prisma)

#### [NEW] db/schema.ts — tables
| Table | Key columns |
|---|---|
| `users` | id, name, email, passwordHash, role (`ADMIN`), image |
| `accounts`, `sessions`, `verification_tokens` | Auth.js adapter tables |
| `projects` | id, slug, title, summary, content (JSON/HTML), category, techStack text[], coverMediaId, liveUrl, repoUrl, metrics, featured, status (`draft/published`), order, seoTitle, seoDescription, publishedAt, timestamps |
| `project_images` | projectId, mediaId, order (gallery) |
| `posts` | id, slug, title, excerpt, contentJson, contentHtml, coverMediaId, status, readingTime, views, seoTitle, seoDescription, canonicalUrl, publishedAt, timestamps |
| `tags`, `post_tags` | blog tagging |
| `media` | id, provider (`cloudinary/s3`), key, url, width, height, mimeType, size, alt |
| `services`, `skills`, `experiences`, `testimonials` | editable homepage sections with `order` + `visible` |
| `inquiries` | name, email, projectType, budget, message, status (`new/read/replied/archived`), ip hash, createdAt |
| `site_settings` | singleton: hero text, availability toggle, email, socials, resume mediaId, default SEO |

#### [NEW] lib/prisma.ts, prisma.config.ts, prisma/migrations/*, prisma/seed.ts
Seed creates the admin user (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`) and imports the current homepage sample content.

---

### Phase 2 — Pluggable Storage Layer (Cloudinary ⇄ S3)

```
lib/storage/
  types.ts              # StorageProvider interface
  cloudinary.ts         # CloudinaryProvider
  s3.ts                 # S3Provider (works with AWS S3, Cloudflare R2, MinIO)
  index.ts              # getStorage() picks by STORAGE_PROVIDER
```

```ts
// lib/storage/types.ts
export interface UploadResult { key: string; url: string; width?: number; height?: number; mimeType: string; size: number }
export interface StorageProvider {
  readonly name: "cloudinary" | "s3";
  upload(file: Buffer | Blob, opts: { folder: string; filename?: string; contentType: string }): Promise<UploadResult>;
  delete(key: string): Promise<void>;
  getUrl(key: string, opts?: { width?: number; quality?: number }): string;
  getSignedUploadUrl?(opts: { folder: string; contentType: string }): Promise<{ url: string; fields?: Record<string,string>; key: string }>;
}
```
- The app **only** talks to `getStorage()`; DB stores `provider + key`, so old Cloudinary assets keep working after switching to S3.
- A custom `next/image` loader resolves URLs per provider.
- A future `scripts/migrate-media.ts` can copy assets Cloudinary → S3 and update rows.

---

### Phase 3 — Redis

```
lib/redis.ts                        # ioredis singleton
lib/cache/redis-cache-handler.js    # implements CacheHandler (get/set/refreshTags/getExpiration/updateTags) for 'use cache: remote'
lib/rate-limit.ts                   # contact form: 5/hour/IP, login: 10/15min/IP
lib/views.ts                        # blog view counter (INCR), flushed to Postgres periodically
```

---

### Phase 4 — Authentication & Admin Security

#### [NEW] lib/auth.ts, app/api/auth/[...all]/route.ts
Better Auth (email + password, argon2, Prisma adapter, built-in login rate limit), sign-up disabled — admin created by seed; session includes `role`.

#### [NEW] lib/dal.ts (Data Access Layer)
```ts
import "server-only";
export async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/admin/login");
  return session.user;
}
```
Every admin Server Action and page calls `requireAdmin()` — not just the proxy.

#### [NEW] proxy.ts
Optimistic check: redirect `/admin/*` (except `/admin/login`) to login when there's no session cookie; also adds security headers (CSP, X-Frame-Options, Referrer-Policy).

---

### Blog caching — static shell + dynamic holes ("hole punching")

With `cacheComponents`, Next 16 does this natively: the cached parts become the static shell, and anything inside `<Suspense>` that reads request-time data is a "hole" streamed in per request.

```tsx
// app/(site)/blog/[slug]/page.tsx
export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return (
    <article>
      <PostBody slug={slug} />                 {/* cached in Redis */}
      <Suspense fallback={<StatsSkeleton />}>
        <PostStats slug={slug} />              {/* hole: likes + views from DB */}
      </Suspense>
      {/* Comments: deferred to a later phase, will be another <Suspense> hole */}
    </article>
  );
}

async function PostBody({ slug }: { slug: string }) {
  "use cache: remote";                          // -> Redis cache handler
  cacheTag("posts", `post:${slug}`);
  cacheLife("weeks");
  const post = await prisma.post.findUnique({ where: { slug, status: "PUBLISHED" } });
  return <PostContent post={post} />;
}

async function PostStats({ slug }: { slug: string }) {
  await connection();                           // request-time, never cached
  const stats = await prisma.post.findUnique({ where: { slug }, select: { likes: true, views: true } });
  return <LikeButton initial={stats} slug={slug} />;
}
```
- Editing a post in admin → `revalidateTag("post:<slug>")` clears only that Redis entry.
- Likes: Server Action with optimistic UI (`useOptimistic`), one like per visitor (hashed IP + cookie), rate-limited.

---

### Phase 5 — Public Site (SEO-first)

```
app/(site)/
  layout.tsx                 # Navbar + Footer (server), JSON-LD Person
  page.tsx                   # Home — sections fetched from DB ('use cache' + cacheTag)
  projects/page.tsx          # filterable grid
  projects/[slug]/page.tsx   # case study + gallery
  blog/page.tsx              # list, pagination, tag filter
  blog/[slug]/page.tsx       # article, TOC, reading time, related posts
  blog/tag/[tag]/page.tsx
  services/page.tsx
  about/page.tsx
  contact/page.tsx           # form → Server Action (zod + rate limit + Turnstile + Resend)
components/site/*            # refactored sections from current page.tsx
```

**SEO checklist**
- `generateMetadata` per page (title template, description, canonical, OpenGraph, Twitter).
- `app/sitemap.ts` (dynamic: projects + posts), `app/robots.ts`, `app/manifest.ts`.
- `opengraph-image.tsx` for blog posts & projects (auto-generated OG images with `ImageResponse`).
- JSON-LD: `Person`, `WebSite`, `BlogPosting`, `CreativeWork`, `BreadcrumbList`.
- `app/feed.xml/route.ts` — RSS feed.
- Semantic HTML, `next/image` with alt text, `next/font`, Lighthouse target ≥ 95 across the board.
- `generateStaticParams` for published slugs; tags `posts`, `post:<slug>`, `projects`, `project:<slug>`, `settings` for precise revalidation.

---

### Phase 6 — Admin Dashboard

```
app/admin/
  login/page.tsx
  (dashboard)/layout.tsx         # shadcn Sidebar + Suspense-wrapped user menu
  (dashboard)/page.tsx           # stats: posts, projects, new inquiries, top posts (views), chart
  (dashboard)/projects/          # list (TanStack table), new, [id]/edit
  (dashboard)/posts/             # list, new, [id]/edit (Tiptap editor, SEO panel, preview, schedule)
  (dashboard)/media/             # media library: upload, browse, alt text, delete
  (dashboard)/inquiries/         # inbox, status, reply via mailto
  (dashboard)/content/           # services, skills, experience, testimonials (drag reorder)
  (dashboard)/settings/          # site settings, availability toggle, socials, resume, default SEO, password
lib/actions/*.ts                  # Server Actions: zod-validate → requireAdmin → DB → revalidateTag
```
Features: draft/publish, slug auto-generation, image upload to the active storage provider, live preview link, soft delete, toasts.

**Tiptap editor extensions:** StarterKit, custom **ResizableImage** node view (corner drag handles, width stored as % for responsiveness, left/center/right alignment, caption, alt text), **CodeBlockLowlight** with language dropdown + copy button (rendered with Shiki on the public page), headings, lists, links, tables, YouTube embeds, callouts, slash-command menu, drag-and-drop/paste image upload, autosave drafts.

**Extras:** newsletter subscribers (double opt-in via Resend, CSV export), **resume manager** (upload your CV PDF in admin → public "Download Resume" button always serves the latest version, with download count), Turnstile on contact + newsletter forms, Sentry for errors, Umami analytics.

---

### Phase 7 — Docker

#### [NEW] Dockerfile (multi-stage, pnpm, standalone output)
```dockerfile
FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

#### [NEW] docker-compose.yml (dev)
Services: `postgres:17-alpine` (volume, healthcheck), `redis:7-alpine` (AOF volume), `app` (dev mode, bind mount, hot reload), `migrate` (one-shot `prisma migrate deploy`), optional `minio` (to test S3 locally), optional `umami`.

#### [NEW] docker-compose.prod.yml
`app` (built image), `postgres`, `redis`, `caddy` (HTTPS, gzip/zstd), healthchecks, restart policies, `.env.production`, nightly `pg_dump` backup container.

#### [NEW] .dockerignore, .env.example, Caddyfile

---

### Phase 8 — Quality & CI
- Vitest: storage providers (mocked), zod schemas, slug/reading-time utils, rate limiter.
- Playwright: admin login → create post → publish → visible on `/blog` → appears in sitemap; contact form submission.
- GitHub Actions: `pnpm lint`, `tsc --noEmit`, `vitest`, `next build`, `docker build`.

---

## Final Folder Structure (abridged)
```
app/ (site)/  admin/  api/auth/  sitemap.ts  robots.ts  feed.xml/
components/ ui/ (shadcn)  site/  admin/  editor/
prisma/ schema.prisma  seed.ts  migrations/
lib/ env.ts  dal.ts  redis.ts  rate-limit.ts  seo.ts  storage/  cache/  actions/  validations/
auth.ts  proxy.ts  next.config.ts
Dockerfile  docker-compose.yml  docker-compose.prod.yml  Caddyfile  .env.example
```

## Delivery Order (each phase ends with a green build)
| # | Phase | Outcome |
|---|---|---|
| 0 | Foundation | shadcn, env validation, Docker dev stack up (Postgres + Redis) |
| 1 | Database | Schema, migrations, seed |
| 2 | Storage | Cloudinary working, S3 provider ready behind flag |
| 3 | Redis | Cache handler, rate limit, views |
| 4 | Auth | Admin login + protected routes |
| 5 | Public site | Homepage from DB, projects, blog, SEO files |
| 6 | Admin | Full CRUD dashboard + Tiptap CMS |
| 7 | Docker prod | Standalone image, Caddy, backups |
| 8 | QA / CI | Tests + GitHub Actions |

---

## Verification Plan

### Automated Tests
```bash
pnpm lint && pnpm exec tsc --noEmit
pnpm test                     # vitest
pnpm build                    # Next.js production build
docker compose up -d && pnpm e2e   # Playwright against Docker stack
docker build -t portfolio .   # prod image builds
```

### Manual Verification
1. `docker compose up` → visit `http://localhost:3000`, homepage renders from DB.
2. Log in at `/admin/login` with seeded credentials; create + publish a blog post with a cover image → appears on `/blog` instantly (tag revalidation), and in `/sitemap.xml` and `/feed.xml`.
3. Switch `STORAGE_PROVIDER=s3` (pointing at local MinIO) → new uploads go to S3, old Cloudinary images still render.
4. Submit the contact form 6× quickly → 6th is rate-limited; inquiry appears in admin inbox; email received.
5. Run Lighthouse on Home and a blog post → SEO/Performance/Accessibility ≥ 95.
6. Validate structured data with Google Rich Results Test.
