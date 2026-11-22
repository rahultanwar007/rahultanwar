# Project Features & Pages

---

## Pages

### Public Pages

- **`/` — Home**
  - Hero section with customizable headline, subtitle, role badge, primary CTAs, and quick stats strip.
  - Featured projects grid displaying category badges, highlight metrics, tech stack tags, repository/live demo links, and case study links.
  - Services overview section with numbered cards and feature badges.
  - Technical skills section grouped by category.
  - Career experience timeline with roles, companies, periods, descriptions, and achievement lists.
  - Client testimonials section with star ratings, quotes, client roles, and companies.
  - Latest blog posts preview with reading time, excerpts, and tag pills.
  - Embedded contact section with the project inquiry form.
- **`/projects` — Projects Directory**
  - Category filter pills (`All Projects`, `Full-Stack`, `Backend & API`, `AI & ML`) backed by URL search parameters.
  - Portfolio grid showing project categories, metrics, summaries, tech stacks, repository links, live demo links, and links to case studies.
- **`/projects/[slug]` — Project Case Study**
  - Detailed project header with category badge, impact metrics, summary, live application link, and source code link.
  - Technologies used list, rich HTML/Markdown case study body, project image gallery, and a consultation CTA footer.
  - Dynamic SEO metadata and `CreativeWork` JSON-LD structured data.
- **`/blog` — Blog Directory**
  - Published articles list with reading time, formatted publication dates, excerpts, and tag pills.
  - Interactive tag filter bar with article counts per tag.
- **`/blog/[slug]` — Blog Article**
  - Cached article body with tag badges, reading time, publication date, excerpt, and styled HTML content.
  - Dynamic request-time stats bar displaying deduplicated view counts and an interactive optimistic like button.
  - Dynamic SEO metadata and `BlogPosting` JSON-LD structured data.
- **`/services` — Services**
  - Core capabilities grid sourced from the database.
  - Collaboration engagement models (`Startup MVP Sprint`, `Full-Stack Feature Development`, `Technical Advisory & Code Audit`) with durations and deliverables, plus a project kickoff CTA.
- **`/about` — About**
  - Professional background overview and engineering philosophy pillars.
  - Work experience timeline, categorized skills & tools, client endorsements, and contact CTA.
- **`/contact` — Contact**
  - Direct contact channels (email, < 24h response guarantee, timezone/location) and frequently asked questions.
  - Interactive inquiry form with fields for name, email, project type, estimated budget, and project details.

### Admin CMS Pages

- **`/admin/login` — Admin Login**
  - Email and password sign-in form for administrator access, redirecting already authenticated admins to `/admin`.
- **`/admin` — Dashboard Overview**
  - KPI summary cards for total projects, articles, total blog views, inquiries (with unread count badge), and active newsletter subscribers.
  - Quick-action links to create projects or posts, a recent inquiries stream with direct `mailto:` reply links, and top articles ranked by views.
- **`/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]/edit` — Projects Management**
  - Projects table showing featured status, URL slug, category, publish status, tech stack tags, live preview link, edit action, and delete confirmation.
  - Project editor form supporting title, auto-generated or custom slug, summary, case study content, live/repo URLs, impact metrics, category, featured toggle, publish status (`PUBLISHED` / `DRAFT`), and tech stack tags.
- **`/admin/posts`, `/admin/posts/new`, `/admin/posts/[id]/edit` — Blog CMS**
  - Articles table with publish status, view counts, reading time, tag badges, live link (for published posts), edit action, and delete confirmation.
  - Article editor featuring the Tiptap rich-text editor, title, slug, excerpt, publish status (`PUBLISHED` / `DRAFT`), comma-separated tags, and custom SEO title/description overrides.
- **`/admin/content` — Homepage Content Manager**
  - Tabbed interface to add and remove Services, Technical Skills (with category and proficiency level), Career Experiences (role, company, location, period, achievements, skills), and Client Testimonials (client info, rating, quote).
- **`/admin/media` — Media Library**
  - File upload form for images and PDFs with alt text/description.
  - Uploaded asset grid with MIME metadata, one-click URL copy to clipboard, and asset deletion.
- **`/admin/inquiries` — Inquiries Inbox**
  - Status filter tabs (`ALL`, `NEW`, `READ`, `REPLIED`, `ARCHIVED`) with per-status counts.
  - Inquiry cards displaying sender contact details, project type, budget, message body, inline status selector, `mailto:` reply launcher, and delete action.
- **`/admin/subscribers` — Newsletter Subscribers**
  - Searchable subscriber list with subscription status toggles (`Subscribed` / `Unsubscribed`), subscriber removal, and one-click CSV export.
- **`/admin/settings` — Site Settings & Resume**
  - Configuration for availability badge toggle and text, homepage hero headline and subtitle, public contact email, GitHub/LinkedIn URLs, and default SEO title/description.
  - Curriculum Vitae (Resume) PDF uploader displaying the active file, total download count, and a test link to `/api/resume`.

### System & Utility Endpoints

- **`/api/resume`** — Serves/redirects to the latest uploaded resume PDF and increments the download counter.
- **`/api/admin/subscribers/export`** — Admin-protected endpoint that exports all newsletter subscribers as `subscribers.csv`.
- **`/api/auth/[...all]`** — Authentication endpoints for admin login, session management, and sign-out.
- **`/sitemap.xml`** — Dynamically generated XML sitemap covering static routes, published projects, and published blog posts.
- **`/robots.txt`** — Crawler directives allowing public pages while disallowing `/admin/` and `/api/`, linked to the sitemap.
- **`/feed.xml`** — RSS 2.0 feed of the latest 20 published blog posts.

---

## Features

- **Database-Driven Portfolio & Case Studies**
  - Dynamic homepage and portfolio pages populated from stored projects, services, skills, experiences, testimonials, and site settings.
  - Category-based project filtering, featured project pinning, impact metrics badges, and project image galleries.
- **Rich-Text Blog CMS & Reader Engagement**
  - Tiptap WYSIWYG editor with formatting controls (bold, italic, strikethrough, inline code, H2/H3 headings, bullet & numbered lists, blockquotes, code blocks, links, images, undo/redo).
  - Automatic slug generation, automatic reading-time calculation, tag categorization, and draft/published workflows.
  - Real-time blog view tracking with 1-hour visitor deduplication and interactive optimistic post likes.
- **No-Code Content & Settings Management**
  - Manage homepage hero text, work availability status pill, contact details, social links, services, skills, work history, and testimonials directly from the admin dashboard.
  - Instant cache invalidation via cache tags whenever admin content is created, updated, or deleted.
- **Pluggable Media & Resume Management**
  - Unified media library supporting Cloudinary and S3-compatible object storage providers behind a single `StorageProvider` interface.
  - Dedicated CV/Resume PDF upload in admin settings paired with a tracked public download endpoint (`/api/resume`).
- **Lead Capture & Subscriber Management**
  - Validated contact inquiry form with sliding-window IP rate limiting, database persistence, optional Resend email notifications, and inbox triage statuses.
  - Newsletter subscription server action (`subscribeNewsletter`) with rate limiting and admin management/CSV export.
- **SEO, Feeds & Discoverability**
  - Per-page metadata and OpenGraph tags, custom SEO overrides on posts/projects, JSON-LD structured data (`Person`, `BlogPosting`, `CreativeWork`), dynamic `sitemap.xml`, `robots.txt`, and RSS 2.0 `feed.xml`.
- **Authentication & Request Security**
  - Email-and-password admin authentication with public sign-up disabled and server-side `requireAdmin()` guards across admin pages, API routes, and Server Actions.
  - Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and optimistic admin route redirects in `proxy.ts`, plus rate limiting on login, contact form, newsletter signup, and post likes.
