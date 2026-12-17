# Current State

**Last Updated**: 2026-12-17

## What Exists and Works

- Multi-route App Router portfolio (`/`, `/about`, `/resume`, and 4 SSG flagship case study routes under `/projects/[slug]`: `/projects/kctracker`, `/projects/geofence-vision`, `/projects/chronocare-ai`, `/projects/agrichain`), sharing `Navbar`, `Footer`, centralized configuration (`config/site.ts`, `config/seo.ts`, `config/releases.ts`), and content data (`app/data.ts`), plus `ProfilePage`/`AboutPage`/`Person`, `BreadcrumbList`, and `SoftwareApplication`/`SoftwareSourceCode` JSON-LD.
- Unified profile, contact, and metadata baseline:
  - Contact email (`sejeeswaran@gmail.com`) and shared `profileData` synchronized across `/`, `/about`, `/resume`, `Contact.tsx`, `Footer.tsx`, and JSON-LD.
  - SEO `<title>`, `openGraph.title`, `twitter.title`, JSON-LD `jobTitle`, and `public/og-portfolio.png` use `Sejeeswaran K | AI & Software Development Engineer` (`jobTitle: "AI & Software Development Engineer"`). Indexable subpages (`/about`, `/resume`, and `/projects/[slug]`) set `title: { absolute: ... }` (`34`–`52` chars) and grounded `128`–`148` char meta descriptions synchronized with `openGraph` and `twitter` metadata.
  - Hero `<h1>` uses `Sejeeswaran K | AI & Software Development Engineer`; Hero bio reads `"Final-year B.E. CSE (Blockchain Technology) student at Sathyabama Institute of Science and Technology (Class of 2027). I build real world systems combining AI/ML, Blockchain, and Cloud Security."`; Hero stat cards render `10+` Projects Built (`app/components/Hero.tsx`) and `46` Technologies (derived from `app/data.ts`) alongside `7.82` CGPA and live GitHub Contributions.
- Bidirectional internal linking across `Navbar.tsx` (`Projects`, `Skills`, `About`, `Resume`, `Contact`), `Footer.tsx` (`About`, `Resume`, `Certifications`, `GitHub`, `LinkedIn`), `Contact.tsx`, `/about`, `/resume` (with `/Sejeeswarank_Resume.pdf` download), and `/projects/[slug]`, all indexed in `app/sitemap.ts` (`7` URLs) and `app/robots.ts`.
- Non-interactive ESLint tooling configured via `.eslintrc.json` (`next/core-web-vitals`), `eslint@8.57.0`, `eslint-config-next@14.2.0`, and `"lint": "next lint --dir app --max-warnings 0"` in `package.json`.

## Recent Changes (2026-12-17 — KCTracker Microsoft Store Badge Replacement, `TASK-017`)

- Replaced the KCTracker `.exe` (`Win`) icon/button with the official Microsoft Store `<ms-store-badge>` web component (`productid="9nlqtds6dqgm"`, `window-mode="full"`, `theme="auto"`, `size="large"`, `language="en-us"`, `animation="on"`) and `https://get.microsoft.com/badge/ms-store-badge.bundled.js` (`next/script` `type="module"` `afterInteractive`) via `config/releases.ts` (`msStoreBadge`) and shared `app/components/DownloadAction.tsx`, propagating into `app/components/Projects.tsx`, `app/projects/[slug]/page.tsx`, and `SoftwareApplication` JSON-LD `downloadUrl` (`config/seo.ts` -> `https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full`).
- Removed the unused `windows` SVG icon from `app/components/Icons.tsx` and updated KCTracker case study copy in `app/data.ts` (`overview`, `verification`, `limitations`) from `.exe` (`KCTracker.Setup.exe`) to Microsoft Store distribution (`Store ID 9nlqtds6dqgm`, Windows 10 version 19041.0 or higher, `~152.2 MB`) while preserving the Android APK link (`https://kctracker.app/downloads/KC.Tracker.apk`).
- Verified locally with `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm exec eslint config --max-warnings 0`, `pnpm build` (`12/12` routes), and `.next/server/app/**/*.html` HTML/JSON-LD inspection (`0` remaining `.exe`, `KCTracker.Setup.exe`, or `Download for Windows` strings). Local changes are uncommitted alongside pre-existing modified `public/Sejeeswarank_Resume.pdf`.

## Recent Changes (2026-12-16 — KCTracker Direct Hosted Installer Download URLs, `TASK-016`)

- Updated `RELEASES.kctracker.windows.url` (`https://kctracker.app/downloads/KCTracker.Setup.exe`) and `RELEASES.kctracker.android.url` (`https://kctracker.app/downloads/KC.Tracker.apk`) in `config/releases.ts` (committed in `fce1f94`; Windows `.exe` link subsequently replaced by the Microsoft Store listing in `TASK-017`).
- Verified locally with `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm exec eslint config --max-warnings 0`, `pnpm build` (`12/12` routes), and `.next/server/app/**/*.html` HTML/JSON-LD inspection (`0` remaining `releases/download` or `KCTracker-Andriod` strings).

## Recent Changes (2026-12-15 — Centralized `config/` Folder Refactor, `TASK-015`)

- Created `config/site.ts` (`SITE_CONFIG`), `config/releases.ts` (`RELEASES`, `KCTRACKER_DOWNLOADS`), and `config/seo.ts` (`OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES`, metadata builders, and JSON-LD builders) while keeping the root `app/` layout intact (`ADR-007`).
- Rewired `app/data.ts`, `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/resume/page.tsx`, `app/projects/[slug]/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, and `Contact.tsx` to read from `@/config/*`.
- Verified locally with `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm exec eslint config --max-warnings 0`, `pnpm build` (`12` routes), and `verify_parity.py` confirming 100% parity across all `9` build artifacts (`robots.txt.body`, `sitemap.xml.body`, and all `7` HTML routes) for DOM, visible text, metadata, links, and JSON-LD.

## Recent Changes (2026-12-11 — Project Count Update to `10+`, `TASK-014`)

- Updated Hero `Projects Built` stat from `8` (`String(projects.length)`) to `'10+'` in `app/components/Hero.tsx` (removing the unused `projects` import).
- Regenerated `public/og-portfolio.png` (`1200x630`, `110,968` bytes) to display `10+ Projects  |  46 Technologies  |  B.E. CSE Class of 2027 (7.82 CGPA)`.
- Updated the `/#projects` CTA label in `app/about/page.tsx` from `Browse All 8 Projects` to `Browse Featured Projects` so `/about` stays aligned with `10+` total projects while accurately describing the `8` showcased projects in `app/data.ts`.
- Verified locally with `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` (`12` routes), `.next/server/app/*.html` inspection, and visual check of `public/og-portfolio.png`; pushed commit `88e5724` to `origin/main` and verified live `HTTP 200` across all `7` routes, `10+` `Projects Built` on `/`, `Browse Featured Projects` on `/about`, and `/og-portfolio.png` (`110,968` bytes) on `https://sejeeswarank.me`.

## Recent Changes (2026-12-10 — Brave Search & Googlebot Crawlability Audit, `TASK-013`)

- Audited live `https://sejeeswarank.me` with Chrome, Googlebot Desktop, and Googlebot Mobile User-Agents (`audit_googlebot_brave.py`); confirmed zero technical crawlability issues (`200 OK` byte-identical HTML on all `7` routes, clean `/robots.txt` & `/sitemap.xml`, zero `noindex`/`X-Robots-Tag`, verified `www` -> apex `308` redirects, `0` missing `/` anchor IDs, and consistent `Sejeeswaran K` / `AI & Software Development Engineer` / `B.E. CSE (Blockchain Technology)` identity). No code modifications needed; see [2026-12-10-googlebot-brave-crawlability-audit.md](../testing/2026-12-10-googlebot-brave-crawlability-audit.md).

## Recent Changes (2026-12-10 — Bing Discoverability Investigation & Fixes, `TASK-012`)

- Audited live `sejeeswarank.me` DNS (`Namecheap -> Vercel`), redirects, Bingbot vs Chrome responses (`200 OK`, identical HTML across all `7` routes), internal links, SSR content, and IndexNow status; documented full evidence in [2026-12-10-bing-discoverability-investigation.md](../testing/2026-12-10-bing-discoverability-investigation.md).
- Implemented evidence-backed fixes (commit `f52f697`): `next.config.js` permanent `www.sejeeswarank.me` -> `https://sejeeswarank.me` redirect (`308`), cleaned `app/robots.ts` (`Host:` removed), added static IndexNow key (`public/26599e9e3c2a4d1a843a031ae51a0cb6.txt`), and sent one `api.indexnow.org` notification (`HTTP 202`) covering the `6` unsubmitted subpages (`/about`, `/resume`, `/projects/*`).

## Recent Changes (2026-12-10 — Professional Title Standardization, `TASK-011`)

- Standardized `profileData.roleLine`, `Hero.tsx` `<h1>`, `Contact.tsx`, `/about` metadata (`56` / `148` chars) & visible subtitle (`AI & Software Development Engineer · Final-Year B.E. CSE (Blockchain Technology, 2027)`), and `/resume` metadata (`57` / `145` chars) & visible subtitle to **`AI & Software Development Engineer`** backed by `profileData.seoJobTitle`.
- Deployed commit `3ae6696` to `origin/main` and verified live production HTML across all `7` routes on `https://sejeeswarank.me`.

## Recent Changes (2026-12-10 — Portfolio `Person` JSON-LD Audit & Schema.org Validation, `TASK-010`)

- Updated `profileData.summary` in `app/data.ts` so `Person.description` explicitly reflects final-year B.E. Computer Science and Engineering (Blockchain Technology) student status at Sathyabama Institute of Science and Technology, graduating in 2027.
- Removed `mailto:` prefix from `Person.email` (`"sejeeswaran@gmail.com"`) in `app/page.tsx`, `app/about/page.tsx`, and `app/resume/page.tsx`.
- Deployed commit `66fe258` and validated live `https://sejeeswarank.me/` on `https://validator.schema.org/`: confirmed `1` `ProfilePage` item with nested `Person`, `0 ERRORS`, and `0 WARNINGS`.

## Recent Changes (2026-12-10 — Homepage Snippet Metadata & Live Deploy Verification, `TASK-009`)

- Updated `siteDescription` (`152` chars) in `app/layout.tsx` (`Final-year B.E. CSE (Blockchain Technology, 2027) student and AI & Software Development Engineer building AI/ML, Blockchain, and Cloud Security systems.`) synced across `<meta name="description">`, `openGraph.description`, and `twitter.description`.
- Updated `profileJsonLd.mainEntity.knowsAbout` in `app/page.tsx` (`'Blockchain Development'` -> `'Blockchain Technology'`).
- Audited all tracked files, `public/Sejeeswarank_Resume.pdf`, and live `https://sejeeswarank.me` HTML (`HTTP 200` across all 7 routes after commit `fdd65eb`): verified `0` remaining `Pre-Final year` or `Blockchain Developer` strings.

## Recent Changes (2026-12-10 — Bing SEO Metadata Optimization Across Portfolio Routes, `TASK-008`)

- Updated root and route metadata across `app/layout.tsx`, `app/about/page.tsx`, `app/resume/page.tsx`, `app/data.ts` (`ProjectCaseStudy.seoTitle` / `seoDescription`), and `app/projects/[slug]/page.tsx` (`generateMetadata()`).
- Eliminated root title-template inflation on subpages via `title: { absolute: ... }` (`34`–`52` chars), tuned meta descriptions (`128`–`148` chars), and synchronized `openGraph` and `twitter` `title`/`description` across all 7 indexable routes (`/`, `/about`, `/resume`, `/projects/kctracker`, `/projects/geofence-vision`, `/projects/chronocare-ai`, `/projects/agrichain`).

## Recent Changes (2026-12-10 — Hash-Free Navbar Smooth Scroll & Logo Link)

- Updated `app/components/Navbar.tsx` so the brand logo points to `/` (instead of `/#hero`) and clicking `Projects`, `Skills`, or `Contact` on `/` smooth-scrolls via `scrollIntoView({ behavior: 'smooth' })` without adding `#` hashes to the address bar, while preserving `/#...` anchor navigation from `/about`, `/resume`, and `/projects/[slug]`.

## Recent Changes (2026-12-10 — Project Card Sizing & Metric Pill Cleanup)

- Removed inline `metrics` pill badges from homepage cards in `app/components/Projects.tsx` (keeping them on `/projects/[slug]` case study pages).
- Tightened homepage project grid card padding (`p-6 md:p-7`), logo size (`50px`), tag pills (`text-xs px-3 py-1`), and spacing for balanced medium card heights.

## Recent Changes (2026-12-10 — SEO Phase 4 Identity Pages & Internal Linking)

- Added `profileData` to `app/data.ts` and built `/about` (`app/about/page.tsx`) and `/resume` (`app/resume/page.tsx`).
- Updated `Navbar.tsx`, `Footer.tsx`, `Contact.tsx`, `app/page.tsx`, `app/projects/[slug]/page.tsx`, and `app/sitemap.ts` with bidirectional cross-links and sitemap URLs.
- Created `docs/context/PROFILE_IDENTITY_KIT.md` with copy-ready GitHub & LinkedIn alignment snippets.

## Known Limitations

- GitHub (`github.com/sejeeswarank`) and LinkedIn (`in/sejeeswarank`) must be updated externally by the user using [PROFILE_IDENTITY_KIT.md](PROFILE_IDENTITY_KIT.md).
- [public/Sejeeswarank_Resume.pdf](../../public/Sejeeswarank_Resume.pdf) is a static PDF and was not edited; replace manually if its embedded email still shows the previous address.
- Phase 5 (`TASK-007` — Google Search Console, Bing Webmaster Tools, CWV, and Vercel Analytics review) awaits search engine confirmation and authenticated dashboard access; Google Search Console Coverage/Inspection, Vercel Firewall/Logs (`vercel logs` / MCP), and Bing Webmaster Tools Crawl reports could not be accessed directly from this workspace.
- `/favicon.ico` returns `404` (`12,494` B HTML) when probed directly without using `<link rel="icon" href="/logos/kctracker.png">`.
- Semrush MCP is not connected in the workspace tooling environment, preventing live Semrush Site Audit runs from this session.
- Legacy `portfolio_thumbnail.png` in the project root is superseded by `public/og-portfolio.png`.
