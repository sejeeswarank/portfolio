# 2026-12-10 — Bing SEO Metadata Alignment Across Portfolio Routes (`TASK-008`)

## Overview

- **Task ID**: `TASK-008`
- **Date**: 2026-12-10
- **Status**: `IMPLEMENTED` (local lint, TypeScript, production build, and static HTML audit passed; live Bing Webmaster Tools re-inspection pending Vercel deploy under `TASK-007`)

## Purpose & Requirements

Bing Webmaster Tools flagged title-length and meta-description-length warnings across `/`, `/about`, and the four case study routes (`/projects/kctracker`, `/projects/geofence-vision`, `/projects/chronocare-ai`, `/projects/agrichain`), alongside short/long metadata on `/resume` and mismatches between `<meta name="description">`, `openGraph`, and `twitter` metadata.

Targets applied without altering visual design, layout, styling, or project functionality:

- Page `<title>` between 30 and 60 characters (`34`–`52` chars achieved).
- Meta `<meta name="description">` between 120 and 160 characters (`128`–`148` chars achieved).
- Unique title and description per indexable route; no `<meta name="keywords">`; no `noindex`, `noarchive`, `nosnippet`, or `nocache` directives.
- Canonical `<link rel="canonical">` and Open Graph `og:url` pointing cleanly to exact HTTPS URLs under `https://sejeeswarank.me`.
- Matching `title` / `openGraph.title` / `twitter:title` and `description` / `openGraph.description` / `twitter:description` on every route.
- Professional role identity kept strictly as **AI & Software Development Engineer** / **Software Development Engineer** (never `Software Engineer` or `Blockchain Developer`; blockchain referenced only for academic specialization or AgriChain smart-contract technology).
- Descriptions grounded strictly in verified repository capabilities (`KCTracker` offline ledger & parsers, `GeoFence Vision` FastAPI/OpenCV/YOLOv8/Shapely geo-fencing, `ChronoCare AI` prototype framing, `AgriChain` Solidity + ECDSA Open-Meteo oracle).

## Files Changed

- `app/layout.tsx`: Extracted shared `siteTitle` (`Sejeeswaran K | AI & Software Development Engineer`) and `siteDescription` (`140` chars) so root `title.default`, `description`, `openGraph`, and `twitter` stay identical; preserved `%s | Sejeeswaran K` fallback template.
- `app/about/page.tsx`: Set `title: { absolute: aboutTitle }` (`About Sejeeswaran K | Software Development Engineer`, `51` chars) and `aboutDescription` (`128` chars), synced cleanly to `openGraph` and `twitter`.
- `app/resume/page.tsx`: Set `title: { absolute: resumeTitle }` (`Sejeeswaran K Resume | Software Development Engineer`, `52` chars) and `resumeDescription` (`140` chars), synced cleanly to `openGraph` and `twitter`.
- `app/data.ts`: Added `seoTitle: string` and `seoDescription: string` to `ProjectCaseStudy` and all four flagship project entries (`agrichain`, `kctracker`, `chronocare-ai`, `geofence-vision`).
- `app/projects/[slug]/page.tsx`: Updated `generateMetadata()` to output `title: { absolute: seoTitle }`, `description: seoDescription`, matching `openGraph` (`title`, `description`, `url`, `images[0].alt`) and `twitter` (`title`, `description`), and canonical `/projects/${slug}`.

## Verification Summary

1. `pnpm lint`: Exit code `0` (`✔ No ESLint warnings or errors`).
2. `pnpm exec tsc --noEmit`: Exit code `0`.
3. `pnpm build`: Exit code `0` (after two retries for transient Windows sandbox `EPERM` on `mkdir`), generating 12 static/SSG routes including `sitemap.xml` (`7` canonical URLs) and `robots.txt`.
4. Built HTML Inspection (`.next/server/app/*.html` via Python `HTMLParser`): Verified single `<title>`, single `<meta name="description">`, single canonical URL, zero `<meta name="keywords">`, valid JSON-LD, identical OG/Twitter title & description, zero inherited homepage titles on nested routes, and `34`–`52` / `128`–`148` char counts across all 7 indexable routes.

## Tooling & External Audit Limitations

- **Semrush MCP**: Not connected/available in the current workspace session (no `semrush` MCP server configured), so live Semrush Site Audit crawling could not be executed.
- **Bing Webmaster Tools & IndexNow**: Live Bing warnings remain unverified in Bing Webmaster Tools until this update is deployed to `https://sejeeswarank.me` and re-crawled/submitted via Bing Webmaster Tools (`TASK-007`). IndexNow key-file automation is a recommended Phase 5 enhancement for faster crawl freshness.
