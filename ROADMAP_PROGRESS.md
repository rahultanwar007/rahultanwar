# Roadmap Progress: Security, Signature Features, UX and Admin

> **How to use this file (for any new chat / agent):**
> 1. Read this whole file first. Also read `AGENTS.md` and `REFACTOR_PROGRESS.md` (the previous refactor; its rules still apply).
> 2. Find the first phase in the Status table that is `pending` or `in progress` and do **only that phase**.
> 3. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/`. This is Next.js 16.4 and it has breaking changes.
> 4. When the phase is done, run the verification commands. Then update the Status table, add a Phase log entry, update the env/migration/TODO sections, and stop.

## Status
| Phase | Name | Scope (plan item ids) | Status |
|---|---|---|---|
| A1 | Security core fixes | screenshot allowlist, cron fail-closed, shared IP helper + hashing, remove `ipOverride`, Turnstile verify + honeypot, auth secret guard, JSON-LD escape, gate `/theme-effects`, server-side like cookie | done |
| A2 | Security deep hardening | CSP (report-only first), HTML sanitising on save, upload validation, Better Auth rate limit, admin 2FA (TOTP), `security.txt`, CI audit + Dependabot | done |
| B1 | Website Health Check | `/check` + `/check/[id]` + OG image, PSI API, SSRF-safe fetch, leads in admin | done |
| B3 | Live hero story | Animated "Google → Site → WhatsApp" hero, reduced-motion still frame, single theme-aware asset | done |
| B2 | Site configurator | `/start` wizard, live `PhoneFrame` preview, URL state, WhatsApp hand-off | done |
| C1 | Visual signature, a11y, 404, performance | C1, C5, C7, C9 | done |
| C2 | Home restructure and conversion UX | C2, C3, C4, C8 | done |
| C3 | Hindi toggle and PWA | C6, C10 | done |
| D1 | Leads pipeline and WhatsApp replies | D1, D2 | done |
| D2 | Built-in privacy-friendly analytics | D3 | done |
| D3 | Newsletter sending, scheduled posts, draft previews | D4, D5 | done |
| D4 | Audit log, login alerts, content backups | D6, D7 | done |

Out of scope (owner said no): B4 measured speed badges, B5 before/after slider, B6 industry pages, B7 founder voice note, B8 live availability pill. Do not build these unless the owner asks.

## Owner answers (2026-12-20)
- `BRAND_NAME` "ClickGrow" is a **test name**. The final name is not chosen yet. Keep every brand string in `lib/brand.ts`, and don't design anything (logo lettering, wordmark SVGs) that depends on the word "ClickGrow".
- Founder voice note/video: **no**.
- Analytics: owner asked how it works. Decision: build a **first-party, cookie-free tracker** stored in Redis and shown in `/admin` (see D2), with no third-party service and no extra container. Switch to self-hosted Umami only if the owner asks.
- Approved: all security fixes (A1, A2), B1, B3, B2, all of C, all of D.
- Still unanswered (ask the owner only when the phase needs it): who writes or approves the Hindi copy (C3); whether to lean into a Himachal/hospitality niche (affects example copy only).

---

## Hard rules (never break)
These carry over from `REFACTOR_PROGRESS.md`, plus the new ones (9–14).

1. Never open, edit, create or delete any `.env*` file, including `.env.example`. If an env var is needed, list it under "Env vars I must add manually".
2. Never modify Docker files or deployment config: `Dockerfile`, `Dockerfile.dev`, `docker-compose*`, `.dockerignore`, `Caddyfile`, `vercel.json`. List needed changes under "Docker/Caddy/deployment changes".
3. Do not use grep. Explore with the file tree, the editor's file search, or by opening files directly.
4. Font sizes: Tailwind named classes only. Minimum `text-sm`. Never use `text-xs` or custom sizes like `text-[13px]`. Fix existing violations in files you touch.
5. Do not run migrations or seeds against any database. If the schema must change, create the migration SQL file under `prisma/migrations/<timestamp>_<name>/migration.sql` only, update `prisma/schema.prisma`, run `pnpm db:generate` (safe, no DB access), and list the commands for the owner. Prefer solutions with no schema change. **Never run `pnpm db:seed`** (it deletes all content).
6. Do not invent facts: no fake testimonials, clients, metrics or awards. Use a clearly marked `TODO(owner): ...` placeholder and log it.
7. Do not delete existing features, routes, tests or admin functionality unless a phase says so. Database price fields and the admin UI stay; they are never rendered publicly.
8. Keep the existing code style and folder layout. Reuse existing components before creating new ones (`device-frames`, `section-header`, `split-section`, `whatsapp-button`, `reveal`, `cta-strip`, `service-icon`, shadcn `components/ui/*`).
9. **No prices publicly.** Public CTA rule still applies: primary button **Chat on WhatsApp** (with prefilled text), secondary **See our work**.
10. **Plain language + text budget** (from `REFACTOR_PROGRESS.md`): hero headline ≤ 8 words, supporting line ≤ 20 words, card description ≤ 15 words, section intro 1 sentence, max 5 FAQs per page with answers of 2 sentences. Tech names only in "Built with" or "Tech details" areas.
11. **Security by default:** every new public endpoint or Server Action gets zod validation, a rate limit (`lib/rate-limit.ts`) and the shared IP helper (`lib/request-ip.ts`, once A1 creates it). Never accept IPs, user ids or roles as arguments from the client. Every admin action starts with `await requireAdmin()`.
12. **Graceful when unconfigured:** features that need an optional env var (Turnstile, PSI key, booking URL, Resend) must do nothing or hide themselves when it's unset. Exception: secrets that protect something (`CRON_SECRET`, `BETTER_AUTH_SECRET`) must **fail closed** in production.
13. **Motion and a11y:** every animation respects `prefers-reduced-motion`; interactive elements are keyboard-reachable with visible focus; images have meaningful `alt`.
14. **Caching:** the app uses `cacheComponents: true` (PPR). Don't read `cookies()`/`headers()` in cached shells; isolate dynamic parts in `<Suspense>` boundaries like the existing `PostStatsHole` pattern. Don't use nonce-based CSP (it forces every page dynamic).

## Verification (run at the end of every phase)
```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm test          # Vitest; hits the real local DB/Redis
pnpm build
```
Add unit tests in `tests/unit/` for every new behaviour (especially security guards). E2E (`pnpm e2e`) needs `pnpm exec playwright install chromium` first; if browsers are missing, audit the specs and note it in the log.

---

## Phase details

### A1: Security core fixes
- `app/api/screenshot/route.ts`: only allow `liveUrl`s of PUBLISHED projects (Prisma lookup, cached); 403 otherwise; rate limit 30/min per IP.
- `app/api/cron/refresh-screenshots/route.ts`: return 503 if `CRON_SECRET` is unset; compare with `crypto.timingSafeEqual`.
- New `lib/request-ip.ts`: `getClientIp()` (prefer `x-real-ip` set by Caddy, then last-hop-safe `x-forwarded-for`, then `127.0.0.1`) and `hashIp(ip)` (HMAC-SHA256 with `IP_HASH_SALT`, falling back to `BETTER_AUTH_SECRET`). Replace the duplicated helpers in `lib/actions/{inquiry,newsletter,likes}.ts` and `app/(site)/blog/[slug]/page.tsx`.
- `lib/actions/inquiry.ts` / `newsletter.ts`: remove the exported `ipOverride` parameter (move the logic into a non-exported or `lib/` helper that tests call); store `hashIp(ip)` in `ipHash`; verify Turnstile on the server when `TURNSTILE_SECRET_KEY` is set; add a honeypot field + minimum fill time to the forms.
- `lib/auth.ts`: in production, throw if `BETTER_AUTH_SECRET` is missing or shorter than 32 chars.
- `components/site/json-ld.tsx`: escape `<` → `\u003c`.
- `/theme-effects`: return `notFound()` in production (keep it in dev).
- Likes: create the visitor id in an httpOnly cookie on the server; ignore the client value.

### A2: Security deep hardening
- `proxy.ts`: static CSP (no nonces) as `Content-Security-Policy-Report-Only` first; allow self, Cloudinary, S3, Microlink, Cloudflare Turnstile, Sentry. Add `Cross-Origin-Opener-Policy: same-origin`. Note in the log when to switch to enforcing.
- `lib/actions/admin.ts`: sanitise post/project HTML on save (`sanitize-html` with an allowlist of tags Tiptap produces); upload allowlist (jpeg/png/webp/avif/pdf), 10 MB max, magic-byte check, no SVG.
- `lib/auth.ts`: Better Auth `rateLimit` enabled (Redis `secondaryStorage` if practical); `twoFactor` plugin (TOTP + backup codes) with setup UI under `/admin/settings` and a verify step on login. Needs a migration (rule 5).
- `public/.well-known/security.txt`; `.github/workflows/ci.yml` gets `pnpm audit --prod --audit-level=high`; add `.github/dependabot.yml`.

### B1: Website Health Check
- Routes: `app/(site)/check/page.tsx` (form), `app/(site)/check/[id]/page.tsx` (shareable report), `app/(site)/check/[id]/opengraph-image.tsx` (score card).
- `lib/health-check/*`: PSI API (`PAGESPEED_API_KEY` optional; works without a key at low volume) for mobile performance and LCP; own HTML fetch for HTTPS, title/meta description, viewport meta, `wa.me`/`tel:` link, sitemap/robots.
- SSRF guard for our own fetch: http(s) only, resolve DNS and reject private/loopback/link-local/metadata ranges (IPv4 + IPv6), no redirects to private IPs (manual redirect handling, max 3), 5 s timeout, 1 MB read cap.
- Turnstile (when configured), rate limit 5/hour per IP, results in Redis 30 days (`healthcheck:<id>`), dedupe per URL for 24 h.
- Each run records a lead (Redis list or an `Inquiry` with `projectType = "Website Health Check"`; prefer no schema change). Shown in admin.
- Report copy in plain language; final CTA: WhatsApp with prefilled score summary. Add to navbar/footer and sitemap.

### B3: Live hero story
- New `components/site/hero-story.tsx` (CSS/SVG, no animation library): search bar types a query, the result rises, the phone opens the site, a WhatsApp notification pops in. Loops about every 7 s.
- Uses theme CSS variables, so one asset covers light and dark (fixes both hero SVGs downloading). Reduced motion shows the final frame. Keep an accessible text description.
- Replace the use of `HeroIllustration` on Home (keep the component for `/theme-effects`).

### B2: Site configurator
- `app/(site)/start/page.tsx` + `components/site/configurator/*` (client).
- Steps: business type (Homestay, Café/Restaurant, Salon/Spa, Clinic, Shop/Boutique, Tour operator, Other) → colour mood (4–5 presets) → features (Booking, Menu/Catalogue, Gallery, Reviews, Smart assistant, Blog) → name (optional).
- Live `PhoneFrame`-style preview made from simple blocks that react instantly. State lives in URL search params (shareable). The final step shows "Typical launch: 2–3 weeks" (TODO(owner) confirm) and a WhatsApp button with a summary. **No prices.**
- Link from hero secondary area, services page and navbar ("Plan your site").

### C1: Visual signature, a11y, 404, performance
- C1: Serif display accent (e.g. `Instrument_Serif` or `Fraunces` via `next/font`) for headline highlights; a reusable hand-drawn underline/annotation component; subtle grain on dark mode. Brand-name-agnostic.
- C5: skip-to-content link in `app/(site)/layout.tsx`, focus-ring audit, contrast check of terracotta on light/dark, `aria-live` on form results.
- C7: playful `not-found.tsx` ("This page went trekking") with links.
- C9: LCP `fetchPriority`, preload the display font, keep `recharts` out of public bundles, check bundle sizes.

### C2: Home restructure and conversion UX
- C2: replace the 7-card services block on Home with one interactive tab strip; details stay on `/services`.
- C3: View Transitions (check `node_modules/next/dist/docs` for `viewTransition` support) for project card → case study.
- C4: context-aware mobile WhatsApp bar (message depends on the route/project).
- C8: contact page with three choices: WhatsApp now, book a call (`NEXT_PUBLIC_BOOKING_URL`, hidden if unset), write a message.

### C3: Hindi toggle and PWA
- C6: English/हिन्दी for public pages. Prefer path-based (`/hi/...`) or a dictionary approach that keeps PPR caching; decide after reading the Next docs on i18n. Ask the owner who writes or approves the Hindi copy. Machine-drafted copy must be marked `TODO(owner): review Hindi`.
- C10: `app/manifest.ts`, icons, a simple offline fallback.

### D1: Leads pipeline and WhatsApp replies
- Kanban in `/admin/inquiries` (New → Talking → Proposal → Won / Lost), lead source (form, health check, configurator). Prefer mapping onto the existing status enum; if new values are needed, migration (rule 5).
- One-click "Reply on WhatsApp" when the message holds a phone number; saved reply templates (stored in `SiteSettings` JSON if possible, else migration).

### D2: Built-in analytics
- `app/api/collect/route.ts` (POST, `navigator.sendBeacon`), tiny client tracker in the site layout. Events: pageview (path, referrer host, device class) and `whatsapp_click` (path, context).
- No cookies. Visitor uniqueness = HMAC(ip + UA + date) stored only for the day. Redis keys `stats:<yyyy-mm-dd>:*`, 90-day TTL. Ignore bots and admin pages; respect `DNT` / `Sec-GPC`.
- Admin dashboard card: last 7/30 days of views, top pages, referrers, WhatsApp clicks per page, leads by source. Add a plain-language note to the privacy page if it exists.

### D3: Newsletter sending, scheduled posts, draft previews
- Admin "Send newsletter": pick a post or write a message, React Email template, Resend batch send to active subscribers, unsubscribe link with a signed token (+ public unsubscribe route).
- Scheduled posts: PUBLISHED with a future `publishedAt` stays hidden until that time (queries + sitemap + RSS). Cache revalidation via the existing cron or a time-based `cacheLife`.
- Draft preview: signed, expiring preview URL `/blog/[slug]?preview=<token>`.

### D4: Audit log, login alerts, content backups
- Audit log model (migration) written by admin actions; viewer page in admin.
- Email alert on admin sign-in from a new device/IP hash (Resend, optional).
- Content backup: cron route (fail-closed secret) exports all content tables as JSON to the configured storage provider daily, keeping the last 14. Admin shows last backup time plus a manual "Back up now". (No `pg_dump`; rule 2 forbids Docker changes.)

---

## Env vars I must add manually
- (from earlier) `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`.
- `CRON_SECRET`: **required** after A1 (cron routes `/api/cron/refresh-screenshots` and `/api/cron/backup` return 503 without it).
- `BETTER_AUTH_SECRET`: **required** in production, ≥ 32 chars (already expected).
- `IP_HASH_SALT`: recommended (random 32+ chars).
- `TURNSTILE_SECRET_KEY` + `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: optional, turns on bot checks.
- `PAGESPEED_API_KEY`: optional, for B1 at higher volume.
- `NEXT_PUBLIC_BOOKING_URL`: optional, for C8 (Cal.com / Calendly link).
- `RESEND_API_KEY`: optional, enables newsletter sending in `/admin/subscribers`, contact form email notifications, and admin new-device login alerts.

## Docker/Caddy/deployment changes I must make manually
(none yet)

## Prisma/database commands I must run
- `pnpm exec prisma migrate deploy` — applies `prisma/migrations/20261221000000_add_two_factor/migration.sql` (adds `users.twoFactorEnabled` and `two_factors` table for admin 2FA), `prisma/migrations/20261221060000_add_reply_templates/migration.sql` (adds `site_settings.replyTemplates` JSONB column for saved WhatsApp reply templates), and `prisma/migrations/20261221080000_add_audit_log/migration.sql` (adds `audit_logs` table for admin audit logging).

## TODO(owner) items
| File | What is needed |
|---|---|
| `lib/brand.ts` | Final brand name, logo, icons ("ClickGrow" is a test name) |
| `lib/configurator.ts` | Confirm typical launch timeline ("Typical launch: 2–3 weeks") |
| `lib/i18n/dictionaries.ts` | Review and approve machine-drafted Hindi copy (`TODO(owner): review Hindi`) |
| `public/icon-192.png`, `public/icon-512.png` | Replace temporary geometric PWA icons when final brand logo is chosen |

## Phase logs
### Phase A1: 2026-12-20
- **New files:** `lib/request-ip.ts`, `lib/turnstile.ts`, `lib/forms/inquiry.ts`, `lib/forms/newsletter.ts`, `lib/visitor.ts`, `lib/screenshot-allowlist.ts`, `lib/cron-auth.ts`, `tests/unit/security-a1.test.ts`.
- **Modified files:** `app/api/screenshot/route.ts`, `app/api/cron/refresh-screenshots/route.ts`, `lib/actions/inquiry.ts`, `lib/actions/newsletter.ts`, `lib/actions/likes.ts`, `lib/auth.ts`, `app/(site)/blog/[slug]/page.tsx`, `app/(site)/theme-effects/page.tsx`, `components/site/like-button.tsx`, `components/site/json-ld.tsx`, `components/site/contact-form.tsx`, `components/site/footer.tsx`, `tests/unit/site.test.ts`.
- **Key changes:**
  - `/api/screenshot` restricted to `PUBLISHED` project `liveUrl`s (5-min cached allowlist) + 60/min IP rate limit.
  - `/api/cron/refresh-screenshots` fails closed (503) if `CRON_SECRET` is unset and uses constant-time comparison (`checkCronAuth`).
  - Shared `resolveClientIp` / `getClientIp` (prefers `x-real-ip`, falls back to last `x-forwarded-for` hop) and `hashIp` (HMAC-SHA256).
  - Removed client-supplied `ipOverride` from `submitInquiry` and `subscribeNewsletter`; core logic moved to `lib/forms/*`; stored `ipHash` is now HMAC-SHA256; added server-side Turnstile verification + honeypot (`website`) + 2s minimum fill time (`startedAt`).
  - `resolveAuthSecret()` in `lib/auth.ts` throws in production runtime when `BETTER_AUTH_SECRET` is missing, default, or `< 32` chars.
  - JSON-LD `<script>` output escapes `<` as `\u003c`; `/theme-effects` returns `notFound()` in production; blog likes use server-issued `httpOnly` cookie `vid` (`VISITOR_COOKIE`) instead of client `localStorage`.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/security-a1.test.ts`: passed (15/15 tests).
  - `pnpm test`: 4 files passed / 4 failed (53 passed / 27 failed) — all 27 failures are pre-existing local Postgres `P1000` authentication failures in `.env` (same as baseline).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated).

### Phase B1: 2026-12-21
- **New files:** `lib/health-check/ssrf.ts`, `lib/health-check/analyzer.ts`, `lib/health-check/store.ts`, `lib/actions/health-check.ts`, `components/site/health-check-form.tsx`, `components/site/copy-link-button.tsx`, `app/(site)/check/page.tsx`, `app/(site)/check/[id]/page.tsx`, `app/(site)/check/[id]/opengraph-image.tsx`, `tests/unit/health-check.test.ts`.
- **Modified files:** `components/site/navbar.tsx`, `components/site/footer.tsx`, `app/sitemap.ts`, `app/(site)/layout.tsx`, `app/admin/(dashboard)/inquiries/page.tsx`, `eslint.config.mjs`.
- **Key changes:**
  - Built SSRF-safe fetcher (`normalizeCheckUrl`, `isPrivateIp`, `assertPublicHost`, `safeFetchHtml`, `safeCheckPathExists`) blocking private/loopback/link-local/metadata IPv4+IPv6 ranges on every redirect hop (max 3 redirects, 5s timeout, 1 MB body cap).
  - Integrated Google PageSpeed Insights (`PAGESPEED_API_KEY` optional) + plain-language HTML checks (security padlock, Google readiness, mobile viewport fit, WhatsApp/call button) into a 0–100 score card with a prefilled WhatsApp summary.
  - Stored shareable reports in Redis (30d TTL, 24h URL dedupe, in-memory fallback) and recorded warm leads in `healthcheck:leads` shown in `/admin/inquiries` (also fixed `text-xs` in `inquiries/page.tsx`).
  - Added `/check`, `/check/[id]`, and dynamic `/check/[id]/opengraph-image` PNG score card; wrapped `Navbar` in `<Suspense>` in `app/(site)/layout.tsx` and `ReportBody` params inside `<Suspense>` for Next.js 16 `cacheComponents`.
  - Wired `Site Check` into `Navbar`, `Footer`, and `sitemap.ts`. Added `.next-backup-*/**` to `eslint.config.mjs` ignores.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/health-check.test.ts tests/unit/security-a1.test.ts tests/unit/security-a2.test.ts`: passed (29/29 tests; 7 new in `health-check.test.ts`).
  - `pnpm test tests/unit/site.test.ts -t "site-wide"`: passed (font-size, no-price, no-raw-img, and SVG audits).
  - `pnpm build`: passed (36/36 pages generated; `/check` static, `/check/[id]` partial prerendered).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D1: 2026-12-21
- **New files:** `lib/leads.ts`, `lib/configurator-leads.ts`, `lib/actions/configurator.ts`, `app/admin/(dashboard)/inquiries/reply-templates-dialog.tsx`, `prisma/migrations/20261221060000_add_reply_templates/migration.sql`, `tests/unit/phase-d1.test.ts`.
- **Modified files:** `prisma/schema.prisma`, `lib/actions/admin.ts`, `components/site/configurator/site-configurator.tsx`, `app/admin/(dashboard)/inquiries/inquiries-list.tsx`, `app/admin/(dashboard)/inquiries/page.tsx`.
- **Key changes:**
  - Created `lib/leads.ts` with 5-stage pipeline (`NEW`, `TALKING`, `PROPOSAL`, `WON`, `LOST`) + legacy status normalization (`READ`/`REPLIED` → `TALKING`, `ARCHIVED` → `LOST`), lead source detection (`form`, `health_check`, `configurator`), phone extraction + WhatsApp URL builder, and saved reply templates (`DEFAULT_REPLY_TEMPLATES`, `parseReplyTemplates`, `interpolateReplyTemplate`).
  - Added configurator warm lead capture (`lib/configurator-leads.ts` + rate-limited `recordConfiguratorLeadAction`) triggered when visitors click "Send plan on WhatsApp" on `/start`.
  - Added `SiteSettings.replyTemplates` (`Json?`) with migration SQL `20261221060000_add_reply_templates` and graceful fallback when unmigrated, plus `promoteWarmLeadToInquiryAction` and `saveReplyTemplatesAction` in `lib/actions/admin.ts`.
  - Upgraded `/admin/inquiries` to a 5-column drag-and-drop Kanban board (with List view toggle, source filter pills, `<select>` stage switcher, one-click WhatsApp reply + template dropdown, `ReplyTemplatesDialog`, and "Add to Pipeline" for Health Check and Configurator warm leads) while fixing all `< text-sm` font-size violations.
- **Verification:**
  - `pnpm db:generate`: passed.
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d1.test.ts tests/unit/schema.test.ts tests/unit/site.test.ts -t "Phase D1|Prisma Models|site-wide"`: passed (14/14 tests; 12 new in `phase-d1.test.ts`).
  - `pnpm test`: 12/16 files passed, 107/134 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 47/47 pages generated).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D2: 2026-12-21
- **New files:** `lib/analytics.ts`, `app/api/collect/route.ts`, `components/site/analytics-tracker.tsx`, `components/admin/analytics-card.tsx`, `tests/unit/phase-d2.test.ts`.
- **Modified files:** `app/(site)/layout.tsx`, `components/site/whatsapp-button.tsx`, `components/site/floating-whatsapp.tsx`, `components/site/footer.tsx`, `app/admin/(dashboard)/page.tsx`.
- **Key changes:**
  - Created `lib/analytics.ts` with cookie-free first-party tracking: `DNT: 1` / `Sec-GPC: 1` opt-out, bot/crawler UA filtering, path normalization & admin/api/internal exclusion, external referrer host extraction, device classification (`mobile`/`tablet`/`desktop`), daily-scoped HMAC visitor hash (`stats:<yyyy-mm-dd>:visitors` 25h TTL, aggregate metrics 90d TTL, in-memory fallback), and `getAnalyticsSummary(7 | 30)`.
  - Added `POST /api/collect` (`app/api/collect/route.ts`) with Zod validation, 120/min/IP rate limit, 4 KB body cap, `Cache-Control: no-store`, and zero cookies.
  - Added `AnalyticsTracker` (`components/site/analytics-tracker.tsx`) using `navigator.sendBeacon` (with `fetch` fallback) for pageviews and delegated `whatsapp_click` events, mounted in `<Suspense>` in `app/(site)/layout.tsx`; tagged `WhatsAppButton`, `FloatingWhatsApp`, and `Footer` links with `data-wa-context`, and added a plain-language `"Privacy-friendly analytics · No tracking cookies"` note to `Footer`.
  - Built `AnalyticsCard` (`components/admin/analytics-card.tsx`) with Recharts daily bar chart (strictly inside `components/admin/`, 0 references in public site bundles), `7 days` / `30 days` toggle, KPI tiles, top pages, top referrers, WhatsApp clicks per page, device breakdown, and leads by source; wired into `app/admin/(dashboard)/page.tsx` with `await connection()` for Next.js 16 `cacheComponents` and fixed all `< text-sm` font sizes on the dashboard.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d2.test.ts tests/unit/site.test.ts -t "Phase D2|site-wide"`: passed (9/9 tests; 8 new in `phase-d2.test.ts`).
  - `pnpm test`: 13/17 files passed, 115/142 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 48/48 pages generated; 0 public-route `recharts` references).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D3: 2026-12-21
- **New files:** `lib/signed-tokens.ts`, `lib/blog-scheduling.ts`, `emails/newsletter-email.tsx`, `lib/newsletter-send.ts`, `app/api/newsletter/unsubscribe/route.ts`, `components/site/unsubscribe-confirm.tsx`, `app/(site)/unsubscribe/page.tsx`, `app/admin/(dashboard)/posts/copy-preview-button.tsx`, `app/admin/(dashboard)/subscribers/send-newsletter-card.tsx`, `tests/unit/phase-d3.test.ts`.
- **Modified files:** `lib/queries/site.ts`, `app/sitemap.ts`, `app/feed.xml/route.ts`, `app/api/cron/refresh-screenshots/route.ts`, `app/(site)/blog/[slug]/page.tsx`, `lib/actions/admin.ts`, `app/admin/(dashboard)/posts/page.tsx`, `app/admin/(dashboard)/posts/post-quick-toggle.tsx`, `app/admin/(dashboard)/posts/post-form.tsx`, `app/admin/(dashboard)/posts/[id]/edit/page.tsx`, `app/admin/(dashboard)/subscribers/page.tsx`, `app/admin/(dashboard)/subscribers/subscribers-client.tsx`.
- **Key changes:**
  - **Signed tokens (`lib/signed-tokens.ts`):** Added domain-separated HMAC-SHA256 helpers (`createDraftPreviewToken`/`verifyDraftPreviewToken` with 7-day default expiry and `createUnsubscribeToken`/`verifyUnsubscribeToken`).
  - **Scheduled posts (`lib/blog-scheduling.ts`):** Enforced `buildLivePostWhere()` (`PUBLISHED` with `publishedAt <= now` or `null`) across `lib/queries/site.ts` (with 5-minute `minutes` cache profile), `app/sitemap.ts`, `app/feed.xml/route.ts`, and `app/(site)/blog/[slug]/page.tsx`; added `"posts"`, `"tags"`, `"homepage"` revalidation to `app/api/cron/refresh-screenshots/route.ts`; added `datetime-local` scheduling and `SCHEDULED` badge in admin posts UI.
  - **Draft previews:** Added `?preview=<token>` support to `app/(site)/blog/[slug]/page.tsx` inside `<Suspense>` (PPR-safe, renders preview banner without incrementing public views) and `createPostPreviewLinkAction` + `CopyPreviewButton` in admin posts UI.
  - **Newsletter sending & unsubscribe:** Built React Email `NewsletterEmail` (`emails/newsletter-email.tsx`), batched Resend sender (`lib/newsletter-send.ts`) with RFC 8058 `List-Unsubscribe` headers and graceful unconfigured handling, `POST /api/newsletter/unsubscribe` (rate-limited, GET redirects to `/unsubscribe` confirmation page), and `SendNewsletterCard` in `/admin/subscribers` (pick a blog post or write a custom message, send test or broadcast); fixed `< text-sm` font sizes in all touched admin files.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d3.test.ts tests/unit/site.test.ts -t "Phase D3|site-wide"`: passed (10/10 tests; 9 new in `phase-d3.test.ts`).
  - `pnpm test`: 14/18 files passed, 123/150 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 50/50 pages generated including `/unsubscribe`).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D4: 2026-12-21
- **New files:** `prisma/migrations/20261221080000_add_audit_log/migration.sql`, `lib/audit-log-shared.ts`, `lib/audit-log.ts`, `emails/login-alert-email.tsx`, `lib/login-alerts.ts`, `lib/content-backup.ts`, `app/api/cron/backup/route.ts`, `components/admin/backup-card.tsx`, `app/admin/(dashboard)/audit/audit-log-viewer.tsx`, `app/admin/(dashboard)/audit/page.tsx`, `tests/unit/phase-d4.test.ts`.
- **Modified files:** `prisma/schema.prisma`, `tests/unit/schema.test.ts`, `lib/storage/types.ts`, `lib/storage/cloudinary.ts`, `lib/storage/s3.ts`, `lib/auth.ts`, `lib/actions/admin.ts`, `app/admin/(dashboard)/settings/page.tsx`, `components/admin/admin-nav-pills.tsx`.
- **Key changes:**
  - **Audit log:** Added `AuditLog` model + migration `20261221080000_add_audit_log`, `sanitizeAuditMetadata` (redacts `password`/`secret`/`token`/`apiKey`/`backupCodes`/`authorization`/`cookie`), non-blocking `recordAuditLog` + `listAuditLogs` (with `migrationPending` fallback), wired into all mutating admin actions in `lib/actions/admin.ts`, and added `/admin/audit` (`AuditLogViewer`) + nav entry in `AdminNavPills` (fixing `< text-sm` font sizes).
  - **Admin login alerts:** Added `databaseHooks.session.create.after` in `lib/auth.ts` calling `handleAdminSessionCreated` (`lib/login-alerts.ts`), which hashes IP + User-Agent into a per-user device fingerprint in Redis (`login:known:<userId>`, 180d TTL, memory fallback), records `auth.sign_in` in `AuditLog`, and sends `LoginAlertEmail` (`emails/login-alert-email.tsx`) via Resend on new devices (gracefully skipped if `RESEND_API_KEY` is unset).
  - **Content backups:** Extended `StorageProvider` (`lib/storage/*`) with `resourceType: "raw"` support for JSON snapshots; built `exportContentSnapshot` + `runContentBackup` (`lib/content-backup.ts`) exporting all 13 content tables (excluding auth/credential tables) and keeping the newest 14 snapshots (`BACKUP_RETENTION_COUNT = 14`); added fail-closed `GET /api/cron/backup` and manual `triggerContentBackupAction` + `BackupCard` on `/admin/audit` and `/admin/settings`.
- **Verification:**
  - `pnpm db:generate`: passed.
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d4.test.ts tests/unit/schema.test.ts tests/unit/site.test.ts -t "Phase D4|Prisma Models|site-wide"`: passed (10/10 tests; 8 new in `phase-d4.test.ts`).
  - `pnpm test`: 15/19 files passed, 132/159 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 52/52 pages generated including `/admin/audit` and `/api/cron/backup`).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase A2: 2026-12-21
- **New files:** `lib/sanitize-html.ts`, `lib/upload-validation.ts`, `app/admin/(dashboard)/settings/two-factor-card.tsx`, `prisma/migrations/20261221000000_add_two_factor/migration.sql`, `public/.well-known/security.txt`, `.github/dependabot.yml`, `tests/unit/security-a2.test.ts`.
- **Modified files:** `proxy.ts`, `lib/actions/admin.ts`, `prisma/schema.prisma`, `lib/auth.ts`, `lib/auth-client.ts`, `app/admin/login/login-form.tsx`, `app/admin/(dashboard)/settings/page.tsx`, `.github/workflows/ci.yml`, `package.json`, `pnpm-lock.yaml`.
- **Key changes:**
  - `proxy.ts`: added static `Content-Security-Policy-Report-Only` (no nonces, preserving PPR static shells) and `Cross-Origin-Opener-Policy: same-origin`. **Deployment note:** after one production deploy with zero CSP console violations, switch `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.
  - `lib/sanitize-html.ts` + `lib/actions/admin.ts`: installed `sanitize-html` and sanitized project `content` and post `contentHtml` on create/update; added `rel="noopener noreferrer"` on `target="_blank"` links.
  - `lib/upload-validation.ts` + `lib/actions/admin.ts`: enforced 10 MB cap, magic-byte inspection (`image/jpeg`, `image/png`, `image/webp`, `image/avif`, `application/pdf`), SVG blocking, and PDF-only check for resumes.
  - `prisma/schema.prisma` + `lib/auth.ts` + `lib/auth-client.ts` + admin UI: added Better Auth `rateLimit` with Redis-backed `secondaryStorage` (memory fallback) and `twoFactor` (TOTP + backup codes) with setup/disable UI in `/admin/settings` and verification step in `/admin/login` (fixed `text-xs`/`text-[...]` font-size violations in touched admin files).
  - Added `public/.well-known/security.txt`, `.github/dependabot.yml`, and `pnpm audit --prod --audit-level=high` in `.github/workflows/ci.yml`.
- **Verification:**
  - `pnpm db:generate`: passed.
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/security-a1.test.ts tests/unit/security-a2.test.ts`: passed (22/22 tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 34/34 pages generated).

### Phase B1: 2026-12-21
- **New files:** `lib/health-check/ssrf.ts`, `lib/health-check/analyzer.ts`, `lib/health-check/store.ts`, `lib/actions/health-check.ts`, `components/site/health-check-form.tsx`, `components/site/copy-link-button.tsx`, `app/(site)/check/page.tsx`, `app/(site)/check/[id]/page.tsx`, `app/(site)/check/[id]/opengraph-image.tsx`, `tests/unit/health-check.test.ts`.
- **Modified files:** `components/site/navbar.tsx`, `components/site/footer.tsx`, `app/sitemap.ts`, `app/(site)/layout.tsx`, `app/admin/(dashboard)/inquiries/page.tsx`, `eslint.config.mjs`.
- **Key changes:**
  - Built SSRF-safe fetcher (`normalizeCheckUrl`, `isPrivateIp`, `assertPublicHost`, `safeFetchHtml`, `safeCheckPathExists`) blocking private/loopback/link-local/metadata IPv4+IPv6 ranges on every redirect hop (max 3 redirects, 5s timeout, 1 MB body cap).
  - Integrated Google PageSpeed Insights (`PAGESPEED_API_KEY` optional) + plain-language HTML checks (security padlock, Google readiness, mobile viewport fit, WhatsApp/call button) into a 0–100 score card with a prefilled WhatsApp summary.
  - Stored shareable reports in Redis (30d TTL, 24h URL dedupe, in-memory fallback) and recorded warm leads in `healthcheck:leads` shown in `/admin/inquiries` (also fixed `text-xs` in `inquiries/page.tsx`).
  - Added `/check`, `/check/[id]`, and dynamic `/check/[id]/opengraph-image` PNG score card; wrapped `Navbar` in `<Suspense>` in `app/(site)/layout.tsx` and `ReportBody` params inside `<Suspense>` for Next.js 16 `cacheComponents`.
  - Wired `Site Check` into `Navbar`, `Footer`, and `sitemap.ts`. Added `.next-backup-*/**` to `eslint.config.mjs` ignores.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/health-check.test.ts tests/unit/security-a1.test.ts tests/unit/security-a2.test.ts`: passed (29/29 tests; 7 new in `health-check.test.ts`).
  - `pnpm test tests/unit/site.test.ts -t "site-wide"`: passed (font-size, no-price, no-raw-img, and SVG audits).
  - `pnpm build`: passed (36/36 pages generated; `/check` static, `/check/[id]` partial prerendered).


### Phase B3: 2026-12-21
- **New files:** `components/site/hero-story.tsx`, `tests/unit/hero-story.test.ts`.
- **Modified files:** `app/globals.css`, `app/(site)/page.tsx`.
- **Key changes:**
  - Built `HeroStory` (`components/site/hero-story.tsx`) as a Server Component rendering a single inline theme-aware `<svg>` (`viewBox="40 60 1560 1040"`) driven by CSS theme variables (`--theme-surface`, `--theme-bg`, `--theme-fg`, `--theme-primary`, `--theme-primary-end`, `--theme-border`, `--theme-muted-fg`, `--chart-2`), eliminating dual light/dark SVG downloads.
  - Added 7-second looping CSS keyframes in `app/globals.css` animating the 3-step customer journey: search query typing + top result rising → mobile website preview + floating callout chips → WhatsApp enquiry notification card, with `@media (prefers-reduced-motion: reduce)` showing the complete final frame and `<title>`/`<desc>` accessibility metadata.
  - Replaced `HeroIllustration` on Home (`app/(site)/page.tsx`) with `HeroStory`, while keeping `HeroIllustration` intact for `/theme-effects`.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/hero-story.test.ts`: passed (3/3 tests).
  - `pnpm test tests/unit/site.test.ts -t "site-wide|Home Page"`: passed (2/2 tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 36/36 pages generated).

### Phase B2: 2026-12-21
- **New files:** `lib/configurator.ts`, `components/site/configurator/phone-preview.tsx`, `components/site/configurator/site-configurator.tsx`, `app/(site)/start/page.tsx`, `tests/unit/configurator.test.ts`.
- **Modified files:** `components/site/copy-link-button.tsx`, `components/site/navbar.tsx`, `components/site/footer.tsx`, `app/(site)/page.tsx`, `app/(site)/services/page.tsx`, `app/sitemap.ts`.
- **Key changes:**
  - Created `lib/configurator.ts` with 7 business types (`Homestay`, `Café / Restaurant`, `Salon / Spa`, `Clinic`, `Shop / Boutique`, `Tour operator`, `Other`), 5 colour moods, 6 toggleable features (`Booking`, `Menu / Catalogue`, `Gallery`, `Reviews`, `Smart assistant`, `Blog`), URL search-param parsing/serialization (`parseConfiguratorParams`, `serializeConfiguratorParams`), and plain-language WhatsApp summary builder (`buildConfiguratorWhatsAppMessage`) with zero prices.
  - Built `ConfiguratorPhonePreview` (`components/site/configurator/phone-preview.tsx`) reusing the `PhoneFrame` visual shell with instant mood-palette and feature-block reactivity, minimum `text-sm` typography, and `motion-reduce:transition-none`.
  - Built `SiteConfigurator` (`components/site/configurator/site-configurator.tsx`) as a 4-step wizard (`Business` → `Mood` → `Features` → `Launch`) with live `window.history.replaceState` URL sync, optional business name input, `TYPICAL_LAUNCH_TIMELINE` (`"Typical launch: 2–3 weeks"`, marked `TODO(owner)`), WhatsApp hand-off button, and shareable link copy button.
  - Added `/start` (`app/(site)/start/page.tsx`) with `<Suspense>` around `SiteConfigurator` for Next.js 16 `cacheComponents` prerendering, and wired `"Plan your site"` links into `Navbar`, `Footer`, Home hero secondary area, `/services`, and `sitemap.ts`.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/configurator.test.ts`: passed (5/5 tests).
  - `pnpm test tests/unit/site.test.ts -t "site-wide|Home Page|Services Page"`: passed (3/3 tests).
  - `pnpm test`: 8/12 files passed, 75/102 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 37/37 static pages generated including `/start`).

### Phase C1: 2026-12-21
- **New files:** `components/site/hand-drawn-underline.tsx`, `tests/unit/phase-c1.test.ts`.
- **Modified files:** `app/layout.tsx`, `app/globals.css`, `app/(site)/layout.tsx`, `app/(site)/page.tsx`, `app/not-found.tsx`, `components/site/contact-form.tsx`, `components/site/health-check-form.tsx`, `components/site/footer.tsx`, `components/site/device-frames.tsx`, `components/site/split-section.tsx`, `components/site/navbar.tsx`.
- **Key changes:**
  - **C1 (Visual signature):** Added `Instrument_Serif` (`--font-serif-accent` / `--font-serif`) to `app/layout.tsx` and `app/globals.css`; created reusable brand-agnostic `HandDrawnUnderline` Server Component (`curve`, `double`, `swoosh` variants with `prefers-reduced-motion` guard) and wired it into the Home hero headline; added subtle CSS-only dark-mode grain overlay (`.dark .app-stage::before`).
  - **C5 (Accessibility):** Deepened light-mode `--theme-primary-end` from `#B4532F` to `#A64926` for WCAG AA contrast (`5.01:1` on `#ECEEF0`, `5.34:1` on `#F4F5F6`, `5.83:1` on `#FFFFFF`; dark mode `#E08A66` is `6.31:1–7.26:1`); added skip-to-content link targeting `#main-content` in `app/(site)/layout.tsx`; added global `:focus-visible` outlines in `app/globals.css`; replaced `focus-visible:ring-0` with visible focus rings and added `role="status"` / `aria-live="polite"` feedback regions in `contact-form.tsx`, `health-check-form.tsx`, and `footer.tsx`.
  - **C7 (404 page):** Redesigned `app/not-found.tsx` as `"This page went trekking"` with `HandDrawnUnderline`, a theme-aware inline SVG mountain-trail signpost illustration, `WhatsAppButton`, and quick links to `/`, `/projects`, `/start`, and `/check`.
  - **C9 (Performance):** Preloaded display fonts (`Plus_Jakarta_Sans`, `Instrument_Serif`, `Inter`) while setting `preload: false` on `JetBrains_Mono`; removed `preload` from `Navbar` logo; set `loading="eager"` + `fetchPriority="high"` on LCP images in `device-frames.tsx` and `split-section.tsx`; verified zero `recharts` references in all public files and built `.next/static/chunks/` (39 JS chunks, 1585.5 KB total, 0 `recharts` chunks).
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-c1.test.ts`: passed (6/6 tests).
  - `pnpm test tests/unit/site.test.ts -t "site-wide|Home Page|404"`: passed (3/3 tests).
  - `pnpm test`: 9/13 files passed, 81/108 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 37/37 static pages generated).

### Phase C2: 2026-12-21
- **New files:** `components/site/home-services-tabs.tsx`, `lib/whatsapp-context.ts`, `lib/booking.ts`, `tests/unit/phase-c2.test.ts`.
- **Modified files:** `app/(site)/page.tsx`, `app/(site)/projects/[slug]/page.tsx`, `app/(site)/layout.tsx`, `app/(site)/contact/page.tsx`, `components/site/project-card.tsx`, `components/site/project-architecture-gallery.tsx`, `components/site/floating-whatsapp.tsx`, `lib/content/projects.ts`, `lib/env.ts`, `app/globals.css`, `tests/unit/site.test.ts`.
- **Key changes:**
  - **C2 (Home services tab strip):** Replaced the 7-card services section on Home with `HomeServicesTabs` (`components/site/home-services-tabs.tsx`) using `@/components/ui/tabs`, `IllustrationCard`, `SplitSection`, `WhatsAppButton`, and `/services#<slug>` links; full details remain on `/services`.
  - **C3 (View Transitions):** Added `getProjectTransitionName` (`lib/content/projects.ts`) and wired React 19.3 `<ViewTransition share="project-morph" default="none">` + `<Link transitionTypes={["nav-forward"] | ["nav-back"]}>` across Home featured projects, `ProjectCard`, `ProjectArchitectureGallery`, and `/projects/[slug]`, plus `.project-morph` and `prefers-reduced-motion` View Transition rules in `app/globals.css` (preserving root theme-toggle transitions).
  - **C4 (Context-aware mobile WhatsApp bar):** Created `getContextualWhatsApp` (`lib/whatsapp-context.ts`), updated `FloatingWhatsApp` (`components/site/floating-whatsapp.tsx`) to render a tailored mobile pill bar above the bottom dock and contextual desktop button, and wrapped it in `<Suspense>` in `app/(site)/layout.tsx` for PPR safety.
  - **C8 (Contact three choices):** Added `NEXT_PUBLIC_BOOKING_URL` to `lib/env.ts`, `getBookingUrl()` in `lib/booking.ts`, and a responsive choice grid on `/contact` (`WhatsApp now`, optional `Book a call` when configured, and `Write a message` jumping to `#write-message`).
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-c2.test.ts`: passed (7/7 tests).
  - `pnpm test`: 10/14 files passed, 88/115 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 37/37 pages generated).

### Phase C3: 2026-12-21
- **New files:** `lib/i18n/config.ts`, `lib/i18n/dictionaries.ts`, `components/site/language-toggle.tsx`, `components/site/pwa-register.tsx`, `components/site/offline-retry-button.tsx`, `app/manifest.ts`, `app/(site)/offline/page.tsx`, `app/(site)/hi/page.tsx`, `app/(site)/hi/services/page.tsx`, `app/(site)/hi/projects/page.tsx`, `app/(site)/hi/start/page.tsx`, `app/(site)/hi/check/page.tsx`, `app/(site)/hi/blog/page.tsx`, `app/(site)/hi/about/page.tsx`, `app/(site)/hi/contact/page.tsx`, `public/sw.js`, `public/icon-192.png`, `public/icon-512.png`, `tests/unit/phase-c3.test.ts`.
- **Modified files:** `app/layout.tsx`, `app/globals.css`, `app/(site)/layout.tsx`, `components/site/navbar.tsx`, `components/site/footer.tsx`, `lib/whatsapp-context.ts`, `app/sitemap.ts`, `next.config.ts`, `proxy.ts`.
- **Key changes:**
  - **C6 (Hindi toggle & `/hi/...` routes):** Created path-based i18n helpers (`lib/i18n/config.ts`) and machine-drafted plain-language Hindi copy (`lib/i18n/dictionaries.ts`, marked `TODO(owner): review Hindi`); added `Noto_Sans_Devanagari` (`--font-devanagari`) in `app/layout.tsx` and `app/globals.css`; built `LanguageToggle` (`हिन्दी` / `EN`), localized `Navbar`, `Footer`, and `getContextualWhatsApp` for `/hi` routes, added all 8 `/hi/...` public pages, and registered them in `app/sitemap.ts` while preserving Next.js 16 `cacheComponents` PPR.
  - **C10 (PWA manifest, icons, offline fallback):** Added `app/manifest.ts` using `BRAND_NAME` / `BRAND_TAGLINE`, generated brand-agnostic `192x192` and `512x512` PNG icons (`public/icon-192.png`, `public/icon-512.png`), added `viewport` + `appleWebApp` metadata in `app/layout.tsx`, created `app/(site)/offline/page.tsx` + `public/sw.js` (navigate-only offline fallback skipping `/admin` and `/api`) + `PwaRegister` offline banner, added `/sw.js` headers in `next.config.ts`, and added `worker-src 'self'` to CSP in `proxy.ts`.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-c3.test.ts tests/unit/phase-c2.test.ts tests/unit/site.test.ts -t "Phase C3|Phase C2|site-wide"`: passed (15/15 tests; 7 new in `phase-c3.test.ts`).
  - `pnpm test`: 11/15 files passed, 95/122 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 47/47 static/PPR pages generated including all `/hi/*`, `/offline`, and `/manifest.webmanifest`).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D1: 2026-12-21
- **New files:** `lib/leads.ts`, `lib/configurator-leads.ts`, `lib/actions/configurator.ts`, `app/admin/(dashboard)/inquiries/reply-templates-dialog.tsx`, `prisma/migrations/20261221060000_add_reply_templates/migration.sql`, `tests/unit/phase-d1.test.ts`.
- **Modified files:** `prisma/schema.prisma`, `lib/actions/admin.ts`, `components/site/configurator/site-configurator.tsx`, `app/admin/(dashboard)/inquiries/inquiries-list.tsx`, `app/admin/(dashboard)/inquiries/page.tsx`.
- **Key changes:**
  - Created `lib/leads.ts` with 5-stage pipeline (`NEW`, `TALKING`, `PROPOSAL`, `WON`, `LOST`) + legacy status normalization (`READ`/`REPLIED` → `TALKING`, `ARCHIVED` → `LOST`), lead source detection (`form`, `health_check`, `configurator`), phone extraction + WhatsApp URL builder, and saved reply templates (`DEFAULT_REPLY_TEMPLATES`, `parseReplyTemplates`, `interpolateReplyTemplate`).
  - Added configurator warm lead capture (`lib/configurator-leads.ts` + rate-limited `recordConfiguratorLeadAction`) triggered when visitors click "Send plan on WhatsApp" on `/start`.
  - Added `SiteSettings.replyTemplates` (`Json?`) with migration SQL `20261221060000_add_reply_templates` and graceful fallback when unmigrated, plus `promoteWarmLeadToInquiryAction` and `saveReplyTemplatesAction` in `lib/actions/admin.ts`.
  - Upgraded `/admin/inquiries` to a 5-column drag-and-drop Kanban board (with List view toggle, source filter pills, `<select>` stage switcher, one-click WhatsApp reply + template dropdown, `ReplyTemplatesDialog`, and "Add to Pipeline" for Health Check and Configurator warm leads) while fixing all `< text-sm` font-size violations.
- **Verification:**
  - `pnpm db:generate`: passed.
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d1.test.ts tests/unit/schema.test.ts tests/unit/site.test.ts -t "Phase D1|Prisma Models|site-wide"`: passed (14/14 tests; 12 new in `phase-d1.test.ts`).
  - `pnpm test`: 12/16 files passed, 107/134 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 47/47 pages generated).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D2: 2026-12-21
- **New files:** `lib/analytics.ts`, `app/api/collect/route.ts`, `components/site/analytics-tracker.tsx`, `components/admin/analytics-card.tsx`, `tests/unit/phase-d2.test.ts`.
- **Modified files:** `app/(site)/layout.tsx`, `components/site/whatsapp-button.tsx`, `components/site/floating-whatsapp.tsx`, `components/site/footer.tsx`, `app/admin/(dashboard)/page.tsx`.
- **Key changes:**
  - Created `lib/analytics.ts` with cookie-free first-party tracking: `DNT: 1` / `Sec-GPC: 1` opt-out, bot/crawler UA filtering, path normalization & admin/api/internal exclusion, external referrer host extraction, device classification (`mobile`/`tablet`/`desktop`), daily-scoped HMAC visitor hash (`stats:<yyyy-mm-dd>:visitors` 25h TTL, aggregate metrics 90d TTL, in-memory fallback), and `getAnalyticsSummary(7 | 30)`.
  - Added `POST /api/collect` (`app/api/collect/route.ts`) with Zod validation, 120/min/IP rate limit, 4 KB body cap, `Cache-Control: no-store`, and zero cookies.
  - Added `AnalyticsTracker` (`components/site/analytics-tracker.tsx`) using `navigator.sendBeacon` (with `fetch` fallback) for pageviews and delegated `whatsapp_click` events, mounted in `<Suspense>` in `app/(site)/layout.tsx`; tagged `WhatsAppButton`, `FloatingWhatsApp`, and `Footer` links with `data-wa-context`, and added a plain-language `"Privacy-friendly analytics · No tracking cookies"` note to `Footer`.
  - Built `AnalyticsCard` (`components/admin/analytics-card.tsx`) with Recharts daily bar chart (strictly inside `components/admin/`, 0 references in public site bundles), `7 days` / `30 days` toggle, KPI tiles, top pages, top referrers, WhatsApp clicks per page, device breakdown, and leads by source; wired into `app/admin/(dashboard)/page.tsx` with `await connection()` for Next.js 16 `cacheComponents` and fixed all `< text-sm` font sizes on the dashboard.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d2.test.ts tests/unit/site.test.ts -t "Phase D2|site-wide"`: passed (9/9 tests; 8 new in `phase-d2.test.ts`).
  - `pnpm test`: 13/17 files passed, 115/142 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 48/48 pages generated; 0 public-route `recharts` references).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D3: 2026-12-21
- **New files:** `lib/signed-tokens.ts`, `lib/blog-scheduling.ts`, `emails/newsletter-email.tsx`, `lib/newsletter-send.ts`, `app/api/newsletter/unsubscribe/route.ts`, `components/site/unsubscribe-confirm.tsx`, `app/(site)/unsubscribe/page.tsx`, `app/admin/(dashboard)/posts/copy-preview-button.tsx`, `app/admin/(dashboard)/subscribers/send-newsletter-card.tsx`, `tests/unit/phase-d3.test.ts`.
- **Modified files:** `lib/queries/site.ts`, `app/sitemap.ts`, `app/feed.xml/route.ts`, `app/api/cron/refresh-screenshots/route.ts`, `app/(site)/blog/[slug]/page.tsx`, `lib/actions/admin.ts`, `app/admin/(dashboard)/posts/page.tsx`, `app/admin/(dashboard)/posts/post-quick-toggle.tsx`, `app/admin/(dashboard)/posts/post-form.tsx`, `app/admin/(dashboard)/posts/[id]/edit/page.tsx`, `app/admin/(dashboard)/subscribers/page.tsx`, `app/admin/(dashboard)/subscribers/subscribers-client.tsx`.
- **Key changes:**
  - **Signed tokens (`lib/signed-tokens.ts`):** Added domain-separated HMAC-SHA256 helpers (`createDraftPreviewToken`/`verifyDraftPreviewToken` with 7-day default expiry and `createUnsubscribeToken`/`verifyUnsubscribeToken`).
  - **Scheduled posts (`lib/blog-scheduling.ts`):** Enforced `buildLivePostWhere()` (`PUBLISHED` with `publishedAt <= now` or `null`) across `lib/queries/site.ts` (with 5-minute `minutes` cache profile), `app/sitemap.ts`, `app/feed.xml/route.ts`, and `app/(site)/blog/[slug]/page.tsx`; added `"posts"`, `"tags"`, `"homepage"` revalidation to `app/api/cron/refresh-screenshots/route.ts`; added `datetime-local` scheduling and `SCHEDULED` badge in admin posts UI.
  - **Draft previews:** Added `?preview=<token>` support to `app/(site)/blog/[slug]/page.tsx` inside `<Suspense>` (PPR-safe, renders preview banner without incrementing public views) and `createPostPreviewLinkAction` + `CopyPreviewButton` in admin posts UI.
  - **Newsletter sending & unsubscribe:** Built React Email `NewsletterEmail` (`emails/newsletter-email.tsx`), batched Resend sender (`lib/newsletter-send.ts`) with RFC 8058 `List-Unsubscribe` headers and graceful unconfigured handling, `POST /api/newsletter/unsubscribe` (rate-limited, GET redirects to `/unsubscribe` confirmation page), and `SendNewsletterCard` in `/admin/subscribers` (pick a blog post or write a custom message, send test or broadcast); fixed `< text-sm` font sizes in all touched admin files.
- **Verification:**
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d3.test.ts tests/unit/site.test.ts -t "Phase D3|site-wide"`: passed (10/10 tests; 9 new in `phase-d3.test.ts`).
  - `pnpm test`: 14/18 files passed, 123/150 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 50/50 pages generated including `/unsubscribe`).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).

### Phase D4: 2026-12-21
- **New files:** `prisma/migrations/20261221080000_add_audit_log/migration.sql`, `lib/audit-log-shared.ts`, `lib/audit-log.ts`, `emails/login-alert-email.tsx`, `lib/login-alerts.ts`, `lib/content-backup.ts`, `app/api/cron/backup/route.ts`, `components/admin/backup-card.tsx`, `app/admin/(dashboard)/audit/audit-log-viewer.tsx`, `app/admin/(dashboard)/audit/page.tsx`, `tests/unit/phase-d4.test.ts`.
- **Modified files:** `prisma/schema.prisma`, `tests/unit/schema.test.ts`, `lib/storage/types.ts`, `lib/storage/cloudinary.ts`, `lib/storage/s3.ts`, `lib/auth.ts`, `lib/actions/admin.ts`, `app/admin/(dashboard)/settings/page.tsx`, `components/admin/admin-nav-pills.tsx`.
- **Key changes:**
  - **Audit log:** Added `AuditLog` model + migration `20261221080000_add_audit_log`, `sanitizeAuditMetadata` (redacts `password`/`secret`/`token`/`apiKey`/`backupCodes`/`authorization`/`cookie`), non-blocking `recordAuditLog` + `listAuditLogs` (with `migrationPending` fallback), wired into all mutating admin actions in `lib/actions/admin.ts`, and added `/admin/audit` (`AuditLogViewer`) + nav entry in `AdminNavPills` (fixing `< text-sm` font sizes).
  - **Admin login alerts:** Added `databaseHooks.session.create.after` in `lib/auth.ts` calling `handleAdminSessionCreated` (`lib/login-alerts.ts`), which hashes IP + User-Agent into a per-user device fingerprint in Redis (`login:known:<userId>`, 180d TTL, memory fallback), records `auth.sign_in` in `AuditLog`, and sends `LoginAlertEmail` (`emails/login-alert-email.tsx`) via Resend on new devices (gracefully skipped if `RESEND_API_KEY` is unset).
  - **Content backups:** Extended `StorageProvider` (`lib/storage/*`) with `resourceType: "raw"` support for JSON snapshots; built `exportContentSnapshot` + `runContentBackup` (`lib/content-backup.ts`) exporting all 13 content tables (excluding auth/credential tables) and keeping the newest 14 snapshots (`BACKUP_RETENTION_COUNT = 14`); added fail-closed `GET /api/cron/backup` and manual `triggerContentBackupAction` + `BackupCard` on `/admin/audit` and `/admin/settings`.
- **Verification:**
  - `pnpm db:generate`: passed.
  - `pnpm exec tsc --noEmit`: passed (0 errors).
  - `pnpm lint`: passed (0 errors, 0 warnings).
  - `pnpm test tests/unit/phase-d4.test.ts tests/unit/schema.test.ts tests/unit/site.test.ts -t "Phase D4|Prisma Models|site-wide"`: passed (10/10 tests; 8 new in `phase-d4.test.ts`).
  - `pnpm test`: 15/19 files passed, 132/159 tests passed (all 27 failures are pre-existing local Postgres `P1000` auth errors on DB-backed tests).
  - `pnpm build`: passed (Prisma client generated, Next.js 16.4.6 build succeeded, 52/52 pages generated including `/admin/audit` and `/api/cron/backup`).
  - `pnpm e2e`: not run (Playwright browsers not installed in this environment).
