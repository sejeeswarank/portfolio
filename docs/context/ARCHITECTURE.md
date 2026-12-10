# Architecture

## Directory Structure

- `app/layout.tsx` — Root layout, Google Fonts (`DM_Sans`, `DM_Serif_Display`), SEO metadata (`metadataBase`, canonical, Open Graph, Twitter Card), favicon, and `@vercel/analytics/next` (`<Analytics />`).
- `app/page.tsx` — Main page assembling section components, shared `Footer`, and `ProfilePage`/`Person` JSON-LD sourced from `profileData`.
- `app/about/page.tsx` — Static `/about` professional profile page (`BreadcrumbList` + `AboutPage` JSON-LD, education, technical interests, engineering principles, case studies, credentials).
- `app/resume/page.tsx` — Static `/resume` crawlable HTML resume (`BreadcrumbList` + `ProfilePage` JSON-LD, `/Sejeeswarank_Resume.pdf` download, education, skills, DSA, projects, certifications).
- `app/projects/[slug]/page.tsx` — SSG flagship engineering case study pages (`/projects/kctracker`, `/projects/geofence-vision`, `/projects/chronocare-ai`, `/projects/agrichain`) with `generateStaticParams`, `generateMetadata`, `BreadcrumbList`, and `SoftwareApplication`/`SoftwareSourceCode` JSON-LD.
- `app/sitemap.ts` — Next.js App Router sitemap generator (`/sitemap.xml`) covering `/`, `/about`, `/resume`, and flagship `/projects/[slug]` routes.
- `app/robots.ts` — Next.js App Router robots directive generator (`/robots.txt`).
- `app/data.ts` — Strongly typed data collections (`projects` with optional `caseStudy` and `metrics`, `skillCategories`, `certifications`, `profileData`) and case-study lookup helpers.
- `app/components/` — UI components (`Navbar.tsx` with `Projects`, `Skills`, `About`, `Resume`, `Contact`; `Hero.tsx`; `Projects.tsx`; `Skills.tsx`; `Certifications.tsx`; `Contact.tsx`; `Footer.tsx`; `Icons.tsx`; `AnimatedSection.tsx`), using `next/image` for project logos, navbar emblem, and skill icons.
- `.eslintrc.json` — ESLint configuration extending `next/core-web-vitals` for non-interactive `pnpm lint`.
- `public/` — Static assets including `/logos/*`, `/og-portfolio.png` (`1200x630` social card), and `/Sejeeswarank_Resume.pdf`.

## Data Flow

`app/data.ts` serves as the single source of truth for projects, skills, certifications, and `profileData`. Homepage sections, `/about`, `/resume`, and `/projects/[slug]` all consume this module directly, keeping JSON-LD, HTML copy, and navigation links synchronized. `Projects.tsx` splits `projects` into `featured` (`AgriChain`) and remaining grid cards, rendering action links, verified `metrics` chips, and `/projects/[slug]` case-study links.
