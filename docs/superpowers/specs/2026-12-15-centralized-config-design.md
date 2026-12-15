# Centralized Config Folder Design (`config/`)

**Date:** 2026-12-15
**Status:** Approved (2026-12-15)
**Scope:** Small architectural refactor — centralize site, SEO, and release configuration in `E:\Resume\portfolio`

## Intent & Why

Separate global site settings, SEO metadata/JSON-LD builders, and application release links from content data (`app/data.ts`) and route/component files into a dedicated `config/` folder (`site.ts`, `seo.ts`, `releases.ts`), matching the code organization pattern of KCTracker web without altering live portfolio content or search engine output.

## Goals, Non-Goals & Anti-Goals

- **Goals**
  - Create `config/site.ts` (`SITE_CONFIG`) as the single source of truth for domain/URLs, identity, contact details, navigation links (`navLinks`, `ctaLink`, `footerLinks`), Hero/profile constants, and `knowsAbout`.
  - Create `config/releases.ts` (`RELEASES`) for KCTracker Windows (`v2.0.0` `.exe`) and Android (`v1.0.0` `.apk`) downloads, `SoftwareApplication` schema attributes, and GeoFence Vision (`v3.0.0`) version metadata.
  - Create `config/seo.ts` (`OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES`, metadata builders, and JSON-LD builders) for all 7 indexable routes (`/`, `/about`, `/resume`, and 4 `/projects/[slug]` pages), plus `sitemap.ts` and `robots.ts` configuration.
  - Rewire `app/data.ts`, route files, and UI components to read from `@/config/*`.
- **Non-Goals**
  - Changing visible copy, UI design, canonical URLs, `<title>`, meta descriptions, JSON-LD values, or sitemap entries.
  - Moving `app/` into `src/app/` or altering Tailwind, ESLint, or TypeScript compiler behavior.
- **Anti-Goals**
  - Leaving duplicate literal config strings in both `config/` and `app/data.ts` or route components.
  - Breaking static generation, strict TypeScript (`tsc --noEmit`), or `pnpm lint --max-warnings 0`.

## Constraints

- Next.js `14.2.0` App Router with `tsconfig.json` path alias `"@/*": ["./*"]` (supports `@/config/*` out of the box).
- `package.json` runs `next lint --dir app --max-warnings 0`; `tailwind.config.ts` scans `./app/**/*`.
- All rendered metadata, Open Graph/Twitter cards, JSON-LD scripts, `sitemap.xml`, and `robots.txt` must remain equivalent to the current production output.

## Approaches Considered

1. **Option 1 (Selected) — Keep root `app/` and add `config/` (`config/site.ts`, `config/seo.ts`, `config/releases.ts`):** Cleanly separates config from `app/data.ts` via `@/config/*` imports with zero route, ESLint, Tailwind, or tsconfig churn.
2. **Option 2 — Add `src/config/` beside root `app/`:** Matches the literal `src/config/` path, but mixes `src/` with root `app/`, which is unconventional in Next.js.
3. **Option 3 — Full `src/` migration (`src/app`, `src/components`, `src/config`, `src/data`):** Exact 1:1 folder parity with KCTracker web, but moves every source file and forces tooling/docs updates for no functional gain.

## Target Design

- **`config/site.ts`**: Exports `SITE_CONFIG` containing `name`, `handle`, `siteName`, `domain`, `url`, `email`, `phone`, `location`, `roleLine`, `seoJobTitle`, `institution`, `graduationYear`, `cgpa`, `projectCountDisplay`, `githubUsername`, `githubUrl`, `linkedinUrl`, `resumePdfUrl`, `logoUrl`, `footerQuote`, `navLinks`, `ctaLink`, `footerLinks`, and `knowsAbout`.
- **`config/releases.ts`**: Exports `RELEASES` with `kctracker` (`softwareVersion: '2.0.0'`, `applicationCategory: 'FinanceApplication'`, `operatingSystem: 'Windows 10/11, Android'`, `windows`, `android`, `downloads`) and `geofence` (`version: '3.0.0'`).
- **`config/seo.ts`**: Exports `OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES` (metadata entries for `home`, `about`, `resume`, and `projects` keyed by case study slug), and typed helpers (`buildRootMetadata`, `buildPageMetadata`, `buildProjectMetadata`, `buildProfileJsonLd`, `buildAboutJsonLd`, `buildResumeJsonLd`, `buildProjectJsonLd`).
- **`app/data.ts`**: Retains content collections (`projects`, `skillCategories`, `certifications`, and profile narrative/education fields in `profileData`), reads KCTracker downloads/versions from `RELEASES` and shared identity fields from `SITE_CONFIG`, and removes `seoTitle`/`seoDescription` from `ProjectCaseStudy` (moved into `SEO_ROUTES.projects` in `config/seo.ts`).
- **Route & Component Consumers**:
  - `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/resume/page.tsx`, `app/projects/[slug]/page.tsx` consume `config/seo.ts` and `SITE_CONFIG`.
  - `app/sitemap.ts` and `app/robots.ts` consume `SITE_CONFIG.url` and `SEO_DEFAULTS.sitemapLastModified`.
  - `app/components/Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, and `Contact.tsx` consume `SITE_CONFIG`.

## What's Left to Implementation

- Define typed interfaces in `config/site.ts`, `config/releases.ts`, and `config/seo.ts`.
- Refactor all consumers under `app/` cleanly with zero duplicate literals.
- Verify output parity (`pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, and built HTML/SEO/JSON-LD inspection) and update persistent `docs/` + `Portfolio Report.docx`.
