# 2026-12-15 — Centralized Config Folder (`config/`, `TASK-015`)

## Overview

- **Task ID**: `TASK-015`
- **Date**: 2026-12-15
- **Status**: `VERIFIED` (`tsc --noEmit`, `pnpm lint`, `eslint config`, `pnpm build`, and baseline-vs-post-refactor HTML/SEO/JSON-LD/link parity check across all `9` build artifacts)
- **Design Spec**: [2026-12-15-centralized-config-design.md](../superpowers/specs/2026-12-15-centralized-config-design.md)
- **Implementation Plan**: [2026-12-15-centralized-config.md](../superpowers/plans/2026-12-15-centralized-config.md)

## Purpose and Requirements

Centralize global site identity, navigation/footer links, SEO metadata and JSON-LD builders, and application release metadata into a dedicated root `config/` directory (`config/site.ts`, `config/releases.ts`, `config/seo.ts`) to separate configuration from portfolio content (`app/data.ts`), while keeping all UI, routes, rendered HTML, links, `sitemap.xml`, `robots.txt`, and JSON-LD output unchanged.

## Files Created and Modified

- [config/site.ts](../../config/site.ts) — Created `SITE_CONFIG`, `NavLinkItem`, and `FooterLinkItem` centralizing site identity, domain/URL, contact info, institution/CGPA/graduation constants, GitHub username, `navLinks`, `ctaLink`, `footerLinks`, `footerQuote`, and `knowsAbout`.
- [config/releases.ts](../../config/releases.ts) — Created `RELEASES` and `KCTRACKER_DOWNLOADS` centralizing KCTracker Windows (`v2.0.0`, `.exe`) and Android (`v1.0.0`, `.apk`) download metadata, `SoftwareApplication` schema attributes (`FinanceApplication`, `Windows 10/11, Android`, `2.0.0`), and GeoFence Vision (`v3.0.0`).
- [config/seo.ts](../../config/seo.ts) — Created `OG_IMAGE`, `SEO_DEFAULTS`, `SEO_ROUTES` (covering `/`, `/about`, `/resume`, and 4 `/projects/[slug]` routes), metadata builders (`buildRootMetadata`, `buildPageMetadata`, `buildProjectMetadata`), and JSON-LD builders (`buildProfileJsonLd`, `buildAboutJsonLd`, `buildResumeJsonLd`, `buildProjectJsonLd`).
- [app/data.ts](../../app/data.ts) — Consumes `SITE_CONFIG` for `profileData` identity/education fields and `KCTRACKER_DOWNLOADS` / `RELEASES` for download URLs and version strings; removed per-project `seoTitle`/`seoDescription` fields now centralized in `SEO_ROUTES.projects`.
- [app/layout.tsx](../../app/layout.tsx) — Replaced inline metadata object with `buildRootMetadata()`.
- [app/page.tsx](../../app/page.tsx) — Replaced inline JSON-LD object with `buildProfileJsonLd(...)`.
- [app/about/page.tsx](../../app/about/page.tsx) — Replaced inline metadata/JSON-LD/graduation constants with `buildPageMetadata('about')`, `buildAboutJsonLd(...)`, and `SITE_CONFIG`.
- [app/resume/page.tsx](../../app/resume/page.tsx) — Replaced inline metadata/JSON-LD/domain/handle constants with `buildPageMetadata('resume')`, `buildResumeJsonLd(...)`, and `SITE_CONFIG`.
- [app/projects/[slug]/page.tsx](../../app/projects/[slug]/page.tsx) — Replaced inline metadata, `SoftwareApplication`/`SoftwareSourceCode` JSON-LD, hardcoded `'2.0.0'`, and graduation year with `buildProjectMetadata`, `buildProjectJsonLd`, and `SITE_CONFIG`.
- [app/sitemap.ts](../../app/sitemap.ts) & [app/robots.ts](../../app/robots.ts) — Consumes `SITE_CONFIG.url` and `SEO_DEFAULTS.sitemapLastModified`.
- [app/components/Navbar.tsx](../../app/components/Navbar.tsx), [app/components/Footer.tsx](../../app/components/Footer.tsx), [app/components/Hero.tsx](../../app/components/Hero.tsx), & [app/components/Contact.tsx](../../app/components/Contact.tsx) — Wired navigation, footer links/quote, GitHub username, stats constants, contact links, and resume URL to `SITE_CONFIG`.

## Dependencies and Integration Points

- Uses the existing `"@/*": ["./*"]` path alias in `tsconfig.json` without adding dependencies or altering `package.json`, `tailwind.config.ts`, or `next.config.js`.
- Preserves the root `app/` App Router structure (`ADR-007`) while matching KCTracker web's `site.ts` / `seo.ts` / `releases.ts` separation of concerns.

## Tests and Verification

- `pnpm exec tsc --noEmit`: **PASSED** (exit code `0`).
- `pnpm lint` (`next lint --dir app --max-warnings 0`): **PASSED** (exit code `0`, `✔ No ESLint warnings or errors`).
- `pnpm exec eslint config --max-warnings 0`: **PASSED** (exit code `0`).
- `pnpm build` (`next build`): **PASSED** (exit code `0`, `12` static/SSG routes compiled).
- Baseline parity verification (`verify_parity.py` comparing pre-change vs post-change `.next/server/app/` build artifacts): **PASSED** across all `9` artifacts (`robots.txt.body`, `sitemap.xml.body`, `index.html`, `about.html`, `resume.html`, and all `4` `/projects/*` pages) with identical `<title>`, `<meta>` tags, `<link>` canonical/icons, `<a href>` anchors, `<img>` attributes, headings, visible text, DOM structure, and JSON-LD payloads.

## Known Limitations and Follow-Up

- `package.json` `lint` script targets `--dir app`; linting `config/` additionally requires `pnpm exec eslint config --max-warnings 0` (unless `lint` script is later expanded).
- Related records: [ADR-007](../decisions/INDEX.md), [ARCHITECTURE.md](../context/ARCHITECTURE.md), [CURRENT_STATE.md](../context/CURRENT_STATE.md), [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md).
