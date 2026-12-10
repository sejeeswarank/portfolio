# SEO Phase 1 — Profile Consistency, Metadata, Crawlability & Structured Data

- **Date**: 2026-12-10
- **Task**: `TASK-003` (Phase 1 of 5-phase SEO roadmap)
- **Status**: Implemented & Verified (TypeScript, Build, and Generated HTML Inspection)

## Purpose and Requirements

Establish the technical SEO and identity foundation for `sejeeswarank.me` while preserving the existing visual layout:
- Align profile facts across all copy and metadata (`Final-year B.E. CSE, Class of 2027`, `CGPA: 7.82`, `Open to internships and 2027 full-time roles`).
- Set the target SEO title (`Sejeeswaran K | AI Software Engineer, Software Development Engineer`), meta description, `metadataBase`, canonical URL, robots directives, Open Graph, and Twitter Card metadata.
- Provide an updated 1200x630 Open Graph / Twitter preview image (`public/og-portfolio.png`) replacing stale copy in `portfolio_thumbnail.png`.
- Add `app/sitemap.ts`, `app/robots.ts`, `ProfilePage`/`Person` JSON-LD, and mount `@vercel/analytics/next`.
- Defer unverified repository metrics until verified against individual repositories (Phase 2/3).

## Files Changed & Created

- [app/layout.tsx](../../app/layout.tsx) — Added `metadataBase` (`https://sejeeswarank.me`), templated SEO title, 158-char meta description, canonical `/`, `robots`, `openGraph` (`type: 'profile'`, `/og-portfolio.png`), `twitter` card, and mounted `<Analytics />` from `@vercel/analytics/next`.
- [app/page.tsx](../../app/page.tsx) — Embedded `ProfilePage` / `Person` JSON-LD (`email`, `alumniOf`, `knowsAbout`, `sameAs`, excluding personal phone per ADR-003) and added `rel="noopener noreferrer"` to the footer GitHub link.
- [app/components/Hero.tsx](../../app/components/Hero.tsx) — Aligned academic timeline (`Final-year`, `Class of 2027`), normalized `AIML` to `AI/ML`, and reflected internship + 2027 full-time availability.
- [app/components/Contact.tsx](../../app/components/Contact.tsx) — Aligned availability copy (`final-year CSE student (Class of 2027) open to AI Software Engineer & SDE internships and 2027 full-time roles`).
- [app/components/Navbar.tsx](../../app/components/Navbar.tsx) — Updated brand image `alt` to `"Sejeeswaran K logo"` and added explicit `width={36} height={36}` attributes.
- [app/sitemap.ts](../../app/sitemap.ts) — Added static Next.js App Router sitemap (`https://sejeeswarank.me`).
- [app/robots.ts](../../app/robots.ts) — Added static `robots.txt` allowing `/` and pointing to `https://sejeeswarank.me/sitemap.xml`.
- [public/og-portfolio.png](../../public/og-portfolio.png) — Generated 1200x630 static PNG Open Graph / Twitter image (`8+ Projects | 25+ Technologies | B.E. CSE Class of 2027 (7.82 CGPA)`).

## Verification & Results

- `pnpm exec tsc --noEmit`: **PASSED** (exit code 0).
- `pnpm build`: **PASSED** (exit code 0) after resolving `ERR-20261210-001`; generated static `/`, `/_not-found`, `/robots.txt`, and `/sitemap.xml`.
- Inspected `.next/server/app/index.html`, `robots.txt.body`, and `sitemap.xml.body`: confirmed title, canonical, Open Graph/Twitter tags, valid `ProfilePage`/`Person` JSON-LD, updated Hero/Contact/Navbar attributes, and Analytics chunk presence.
- `pnpm lint`: **SKIPPED** (ESLint is not installed/configured; tracked as `TASK-002`).

## Known Limitations & Follow-Up

- Phase 2 (`TASK-004`): Make all 6 `Skills` categories crawlable in initial SSR HTML, render project `tagline` + repo-verified metrics, upgrade `H1`/`H2`/`H3` semantics, and refine project copy.
- Phase 3 (`TASK-005`): Build deep `/projects/[slug]` case-study routes after verifying repo benchmarks.
- Phase 4 (`TASK-006`): Add `/about` and `/resume` HTML routes.
- Phase 5 (`TASK-007`): Verify Google Search Console, Bing Webmaster Tools, and Core Web Vitals post-deploy.
- Root [portfolio_thumbnail.png](../../portfolio_thumbnail.png) remains preserved on disk as an unreferenced legacy asset; `public/og-portfolio.png` is the active OG/Twitter preview image.

## Related Records

- [ERR-20261210-001](../errors/ERR-20261210-001-opengraph-image-windows-url.md)
- [ADR-002 / ADR-003 / ADR-004](../decisions/INDEX.md)
- [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md)
