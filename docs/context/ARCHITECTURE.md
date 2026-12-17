# Architecture

## Directory Structure

- `config/site.ts` — Centralized site configuration (`SITE_CONFIG`: domain, canonical URL, identity, contact details, institution/CGPA/graduation constants, GitHub handle, `navLinks`, `ctaLink`, `footerLinks`, `footerQuote`, and `knowsAbout`).
- `config/releases.ts` — Centralized release artifacts (`RELEASES`, `KCTRACKER_DOWNLOADS`) covering KCTracker Windows Microsoft Store badge/listing (`v2.0.0`, `https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full`) and Android (`v1.0.0` `.apk`, `https://kctracker.app/downloads/KC.Tracker.apk`) builds, `SoftwareApplication` schema attributes, and GeoFence Vision (`v3.0.0`).
- `config/seo.ts` — Centralized SEO constants (`OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES` across `/`, `/about`, `/resume`, and 4 `/projects/[slug]` routes), Next.js `Metadata` builders (`buildRootMetadata`, `buildPageMetadata`, `buildProjectMetadata`), and JSON-LD builders (`buildProfileJsonLd`, `buildAboutJsonLd`, `buildResumeJsonLd`, `buildProjectJsonLd`).
- `app/layout.tsx` — Root layout, Google Fonts (`DM_Sans`, `DM_Serif_Display`), metadata built via `buildRootMetadata()`, and `@vercel/analytics/next` (`<Analytics />`).
- `app/page.tsx` — Main page assembling section components, shared `Footer`, and `ProfilePage`/`Person` JSON-LD built via `buildProfileJsonLd()`.
- `app/about/page.tsx` — Static `/about` professional profile page (`buildPageMetadata('about')`, `buildAboutJsonLd()`, education, technical interests, engineering principles, case studies, credentials).
- `app/resume/page.tsx` — Static `/resume` crawlable HTML resume (`buildPageMetadata('resume')`, `buildResumeJsonLd()`, `/Sejeeswarank_Resume.pdf` download, education, skills, DSA, projects, certifications).
- `app/projects/[slug]/page.tsx` — SSG flagship engineering case study pages (`/projects/kctracker`, `/projects/geofence-vision`, `/projects/chronocare-ai`, `/projects/agrichain`) with `generateStaticParams`, `buildProjectMetadata()`, and `buildProjectJsonLd()` (`BreadcrumbList` + `SoftwareApplication`/`SoftwareSourceCode`).
- `app/sitemap.ts` — Next.js App Router sitemap generator (`/sitemap.xml`) consuming `SITE_CONFIG.url` and `SEO_DEFAULTS.sitemapLastModified` across `/`, `/about`, `/resume`, and flagship `/projects/[slug]` routes.
- `app/robots.ts` — Next.js App Router robots directive generator (`/robots.txt`) consuming `SITE_CONFIG.url`.
- `app/data.ts` — Strongly typed content collections (`projects` with optional `caseStudy` and `metrics`, `skillCategories`, `certifications`, `profileData`) and case-study lookup helpers, reading shared site constants from `SITE_CONFIG` and release artifacts from `RELEASES`/`KCTRACKER_DOWNLOADS`.
- `app/components/` — UI components (`Navbar.tsx` driven by `SITE_CONFIG.navLinks`/`ctaLink`; `Hero.tsx`; `Projects.tsx`; `DownloadAction.tsx`; `Skills.tsx`; `Certifications.tsx`; `Contact.tsx`; `Footer.tsx` driven by `SITE_CONFIG.footerLinks`; `Icons.tsx`; `AnimatedSection.tsx`), using `next/image` for project logos, store badges, navbar emblem, and skill icons.
- `.eslintrc.json` — ESLint configuration extending `next/core-web-vitals` for non-interactive `pnpm lint`.
- `public/` — Static assets including `/logos/*`, `/og-portfolio.png` (`1200x630` social card), and `/Sejeeswarank_Resume.pdf`.

## Data Flow

`config/` (`site.ts`, `seo.ts`, `releases.ts`) serves as the single source of truth for global site identity, navigation, SEO metadata, JSON-LD generation, and binary release versions/URLs, while `app/data.ts` holds portfolio content collections (`projects`, `skillCategories`, `certifications`, and `profileData` narrative/education). Homepage sections, `/about`, `/resume`, `/projects/[slug]`, `sitemap.ts`, and `robots.ts` consume these modules via `@/config/*` and `../data`, keeping JSON-LD, HTML copy, metadata, and navigation links synchronized. `Projects.tsx` splits `projects` into `featured` (`AgriChain`) and remaining grid cards, rendering action links, verified `metrics` chips, and `/projects/[slug]` case-study links.
