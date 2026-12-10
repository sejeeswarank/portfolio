# SEO Phase 2 — Homepage Semantics, Full-DOM Skills & Project Taglines

- **Date**: 2026-12-10
- **Task**: `TASK-004` (Phase 2 of 5-phase SEO roadmap)
- **Status**: Implemented & Verified (TypeScript, Build, and Rendered HTML Inspection)

## Purpose and Requirements

Upgrade homepage semantic HTML, SSR crawlability, copy clarity, and accessibility while preserving the existing visual layout and withholding unverified repository metrics until verified against individual repositories:
- Unify `<h1>` with name + role subhead (`Hero.tsx`) and eliminate mid-word `<em>`.
- Render all 6 `Skills` categories (`<h3>` + all skills) in initial SSR HTML while preserving the interactive tab/dropdown switcher (`Skills.tsx`).
- Add missing stack items actually used in existing `projects` (`FastAPI`, `Vite`, `Supabase`, `XGBoost`, `OpenCV`, `YOLOv8`).
- Render project `tagline`s, clean project copy grammar, add section/card `id` anchors, descriptive image `alt` text, `<h4>` pipeline subheading, and `metrics` chip rendering support (`Projects.tsx`, `data.ts`).
- Fix `Projects.tsx` mobile horizontal padding (`px-5 md:px-10`), add `aria-hidden="true"` to decorative icons (`Icons.tsx`), convert certification titles to `<h3>` (`Certifications.tsx`), and add `prefers-reduced-motion` safety (`AnimatedSection.tsx`, `globals.css`).

## Files Changed

- [app/components/Hero.tsx](../../app/components/Hero.tsx) — Replaced mid-word `<em>` with `<span>`, unified `<h1>` with role subtitle + `sr-only` separator, updated primary CTA to `Explore Projects`, and added descriptive `aria-label` attributes.
- [app/components/Skills.tsx](../../app/components/Skills.tsx) — Rendered all 6 `skillCategories` in SSR HTML (`role="tablist"` / `role="tabpanel"` / `hidden={!isActive}`), added `<h3>` headings, explicit `width={20} height={20}`, `loading="lazy"`, and descriptive icon `alt` text.
- [app/components/Projects.tsx](../../app/components/Projects.tsx) — Fixed mobile padding (`px-5 md:px-10`), upgraded `<h2>` and intro copy, rendered `tagline` visually + inside `<h3>`, changed `"How It Works"` to `<h4>`, added card `id={p.id}` anchors, descriptive `alt` text, `metrics` chip support, and `aria-label` attributes.
- [app/data.ts](../../app/data.ts) — Refined project `tagline` and `desc` copy without introducing unverified metrics; added `heading` and missing verified stack tags (`FastAPI`, `Vite`, `Supabase`, `XGBoost`, `OpenCV`, `YOLOv8`) with inline SVG data URIs.
- [app/components/Certifications.tsx](../../app/components/Certifications.tsx) — Upgraded `<h2>` (`Verified Certifications`), converted cert titles from `<div>` to `<h3>`, and added `aria-label`s.
- [app/components/Contact.tsx](../../app/components/Contact.tsx) — Upgraded `<h2>` (`Connect for SDE & AI Roles`).
- [app/components/Icons.tsx](../../app/components/Icons.tsx) — Added `aria-hidden: true` via `cloneElement` on all rendered SVG icons.
- [app/components/AnimatedSection.tsx](../../app/components/AnimatedSection.tsx) & [app/globals.css](../../app/globals.css) — Added `id?: string` prop and `prefers-reduced-motion` / missing `IntersectionObserver` visibility fallback.

## Verification & Results

- `pnpm exec tsc --noEmit`: **PASSED** (exit code 0).
- `pnpm build` (`next build`): **PASSED** (exit code 0). Generated `/` (`13.5 kB`, First Load JS `100 kB`), `/_not-found` (`869 B`), `/robots.txt`, and `/sitemap.xml`.
- Inspected `.next/server/app/index.html`: verified single `<h1>`, 4 `<h2>`s, 20 `<h3>`s (8 projects + 6 skill categories + 6 certifications), 1 `<h4>`, all 6 skill panels present in SSR HTML (`FastAPI`, `YOLOv8`, `OpenCV`, `XGBoost`, `Supabase`, `PyTorch`, `AWS EC2/NACL`, `Solidity`), and only `1` `<link rel="preload" as="image">` in `<head>`.
- `pnpm lint`: **SKIPPED** (ESLint not installed/configured; tracked under `TASK-002`).

## Known Limitations & Follow-Up

- Repository numeric benchmarks remain intentionally omitted pending per-repo verification (`TASK-005`).
- Phase 3 (`TASK-005`): Build deep `/projects/[slug]` flagship pages (`kctracker`, `geofence-vision`, `chronocare-ai`, `agrichain`).

## Related Records

- [2026-12-10 — SEO Phase 1 Foundation](2026-12-10-seo-phase1-foundation.md)
- [ADR-005](../decisions/INDEX.md)
- [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md)
