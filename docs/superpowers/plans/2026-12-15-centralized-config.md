# Centralized Config (`config/`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Centralize global site settings, SEO metadata/JSON-LD builders, and release/download configuration into `config/site.ts`, `config/seo.ts`, and `config/releases.ts` without changing any rendered HTML, links, UI, routes, or SEO output.

**Architecture:** Keep the existing Next.js 14 App Router root `app/` layout intact and introduce a root `config/` directory imported via `@/config/*` (already mapped by `"@/*": ["./*"]` in `tsconfig.json`). `app/data.ts` remains the content data module (projects, skills, certifications, profile narrative/education) and pulls identity constants from `SITE_CONFIG` and KCTracker downloads/versions from `RELEASES`, while routes, sitemap, robots, and shared components consume `config/site.ts` and `config/seo.ts`.

**Tech Stack:** Next.js `14.2.0` (App Router), TypeScript `^5` (`strict: true`), React `^18`, Tailwind CSS `^3.3.0`, ESLint `8.57.0` (`--max-warnings 0`), `pnpm`.

**Spec:** [2026-12-15-centralized-config-design.md](../specs/2026-12-15-centralized-config-design.md)

## Global Constraints

- Do not redesign components, change UI, alter routes, modify existing SEO output, or introduce unnecessary dependencies.
- Keep `tsconfig.json`, `tailwind.config.ts`, `package.json`, and `next.config.js` untouched unless strictly required (none required for Option 1).
- Preserve every rendered `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tag, Twitter tag, JSON-LD payload, `<a href>` link, `sitemap.xml`, and `robots.txt` byte-for-byte / structurally identical to the pre-change baseline.
- Verify with `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, and baseline-vs-post-refactor HTML/SEO/link comparison.

## Review Focus

- `projects/[slug]` Open Graph shape (`type: 'article'` omits `locale`, `firstName`, `lastName`, `username` present on `profile` routes) must not accidentally receive `profile`-only OG properties.
- `AboutPage` JSON-LD includes `mainEntity.image` whereas `Resume` `ProfilePage` JSON-LD omits `mainEntity.image` and `Home` `ProfilePage` JSON-LD includes `description` and `knowsAbout` — builders must preserve each route's exact schema fields.
- `KCTracker` case-study JSON-LD (`SoftwareApplication`) must retain `applicationCategory: 'FinanceApplication'`, `operatingSystem: 'Windows 10/11, Android'`, `softwareVersion: '2.0.0'`, and `downloadUrl` sourced from `RELEASES.kctracker`.
- `Navbar` and `Footer` client/server boundaries must stay clean (`Navbar.tsx` `'use client'` importing `SITE_CONFIG` plain data only, no non-serializable or server-only imports).
- No duplicate hardcoded domain/email/release strings left behind in `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/resume/page.tsx`, `app/projects/[slug]/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/data.ts`, or `app/components/{Navbar,Footer,Hero,Contact}.tsx`.

---

### Task 1: Baseline Snapshot & Config Modules (`config/site.ts`, `config/releases.ts`, `config/seo.ts`)

**Files:**
- Create: `config/site.ts`
- Create: `config/releases.ts`
- Create: `config/seo.ts`

**Interfaces:**
- Produces in `config/site.ts`:
  - `NavLinkItem`, `FooterLinkItem`, `SITE_CONFIG`
- Produces in `config/releases.ts`:
  - `ReleasePlatform`, `ReleaseArtifact`, `RELEASES`, `KCTRACKER_DOWNLOADS`
- Produces in `config/seo.ts`:
  - `OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES`, `buildRootMetadata()`, `buildPageMetadata(routeKey: 'about' | 'resume')`, `buildProjectMetadata(project)`, `buildProfileJsonLd(summary: string, institution: string)`, `buildAboutJsonLd(institution: string)`, `buildResumeJsonLd(institution: string)`, `buildProjectJsonLd(project)`

- [x] **Step 1: Snapshot pre-change production build output into conversation scratch directory**
  - Capture `.next/server/app/*.html`, `sitemap.xml`, and `robots.txt` (via `pnpm build` + script in `<scratch>/baseline/`) so every post-refactor route can be verified against exact baseline metadata, JSON-LD, and links.
- [x] **Step 2: Create `config/site.ts` with `SITE_CONFIG`**
  - Define typed `NavLinkItem`, `FooterLinkItem`, and `SITE_CONFIG` matching every exact existing identity, domain, contact, education constant, navigation link, footer link, and `knowsAbout` array value.
- [x] **Step 3: Create `config/releases.ts` with `RELEASES` and `KCTRACKER_DOWNLOADS`**
  - Define KCTracker Windows `v2.0.0` (`.exe`) and Android `v1.0.0` (`.apk`) downloads, `SoftwareApplication` metadata (`FinanceApplication`, `Windows 10/11, Android`, `2.0.0`), and GeoFence Vision `v3.0.0`.
- [x] **Step 4: Create `config/seo.ts` with `OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES`, and builders**
  - Centralize metadata and JSON-LD builders for `/`, `/about`, `/resume`, and `/projects/[slug]` (`agrichain`, `kctracker`, `chronocare-ai`, `geofence-vision`), consuming `SITE_CONFIG` and `RELEASES`.
- [x] **Step 5: Run `pnpm exec tsc --noEmit` to confirm config modules compile cleanly**
  - Expected: Exit code 0 with zero type errors.

### Task 2: Rewire `app/data.ts`, Routes, and Components to `@/config/*`

**Files:**
- Modify: `app/data.ts`
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`
- Modify: `app/about/page.tsx`
- Modify: `app/resume/page.tsx`
- Modify: `app/projects/[slug]/page.tsx`
- Modify: `app/sitemap.ts`
- Modify: `app/robots.ts`
- Modify: `app/components/Navbar.tsx`
- Modify: `app/components/Footer.tsx`
- Modify: `app/components/Hero.tsx`
- Modify: `app/components/Contact.tsx`

**Interfaces:**
- Consumes: `SITE_CONFIG` (`@/config/site`), `RELEASES` / `KCTRACKER_DOWNLOADS` (`@/config/releases`), `SEO_DEFAULTS` / `SEO_ROUTES` / builders (`@/config/seo`).

- [x] **Step 1: Update `app/data.ts`**
  - Import `SITE_CONFIG` and `RELEASES`/`KCTRACKER_DOWNLOADS`.
  - Keep `ProjectDownload`, `ProjectCaseStudy` (removing `seoTitle` and `seoDescription` which now live in `SEO_ROUTES.projects`), `Project`, `projects`, `getCaseStudyProjects`, `getProjectByCaseStudySlug`, `skillCategories`, `certifications`, and `profileData` (referencing `SITE_CONFIG` for `name`, `handle`, `siteUrl`, `email`, `phone`, `location`, `githubUrl`, `linkedinUrl`, `resumePdfUrl`, `roleLine`, `seoJobTitle`).
  - Wire KCTracker `downloads` and version strings (`v2.0.0`, `v1.0.0`) and GeoFence Vision `v3.0.0` string from `RELEASES`.
- [x] **Step 2: Update `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `app/robots.ts`**
  - Replace inline metadata/JSON-LD/URL constants with `buildRootMetadata()`, `buildProfileJsonLd(...)`, `SITE_CONFIG.url`, and `SEO_DEFAULTS.sitemapLastModified`.
- [x] **Step 3: Update `app/about/page.tsx`, `app/resume/page.tsx`, `app/projects/[slug]/page.tsx`**
  - Replace inline `metadata`, `aboutJsonLd`, `resumeJsonLd`, `structuredData`, and hardcoded domain/handle strings with `buildPageMetadata`, `buildAboutJsonLd`, `buildResumeJsonLd`, `buildProjectMetadata`, `buildProjectJsonLd`, and `SITE_CONFIG`.
- [x] **Step 4: Update `Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, `Contact.tsx`**
  - Replace hardcoded `navLinks`, `ctaLink`, `logoUrl`, `footerQuote`, `footerLinks`, `GITHUB_USERNAME`, `projectCount`, `7.82`, `mailto:...`, and social links/handles with `SITE_CONFIG` values.
- [x] **Step 5: Run verification gates & baseline parity comparison**
  - Run `pnpm exec tsc --noEmit` (expect 0 errors).
  - Run `pnpm lint` (expect 0 warnings, 0 errors).
  - Run `pnpm build` (expect exit 0, 12 routes generated).
  - Run Python/Node baseline-vs-new HTML/SEO/JSON-LD/links/sitemap/robots verification script comparing all 7 routes plus `sitemap.xml` and `robots.txt` against the Task 1 Step 1 snapshot; expect 0 diffs on titles, meta tags, canonicals, OG/Twitter tags, JSON-LD objects, `<a href>` links, `sitemap.xml`, and `robots.txt`.

### Task 3: Documentation Update & Consolidated Word Report

**Files:**
- Modify: `PROJECT_INDEX.md`
- Modify: `docs/context/ARCHITECTURE.md`
- Modify: `docs/context/CURRENT_STATE.md`
- Modify: `docs/decisions/INDEX.md`
- Modify: `docs/planned/ACTIVE_WORK.md`
- Modify: `docs/planned/BACKLOG.md`
- Modify: `docs/history/CHANGELOG.md`
- Modify: `docs/testing/VERIFICATION_LOG.md`
- Create: `docs/implemented/2026-12-15-centralized-config-folder.md`
- Modify: `docs/implemented/INDEX.md`
- Regenerate: `Portfolio Report.docx`

- [x] **Step 1: Update persistent project documentation (`docs/`, `PROJECT_INDEX.md`)**
  - Record `TASK-015` (Centralized `config/` refactor), `ADR-007`, feature record, verification results, and `TASK-DOC-021`.
- [x] **Step 2: Re-generate `Portfolio Report.docx`**
  - Run `python "%USERPROFILE%/.gemini/scripts/generate_project_report.py" "E:\Resume\portfolio"` and verify non-zero file output.
- [x] **Step 3: Final check of `git status` and ensure no leftover temporary files in workspace.**
