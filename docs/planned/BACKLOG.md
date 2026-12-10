# Backlog

| ID | Title | Status | Notes |
|----|-------|--------|-------|
| TASK-001 | Add KCTracker Windows & Android download buttons | VERIFIED | Implemented in `app/data.ts`, `app/components/Icons.tsx`, `app/components/Projects.tsx`; `pnpm build` passed |
| TASK-002 | Configure ESLint (`eslint@8.57.0`, `eslint-config-next@14.2.0`), `.eslintrc.json`, non-interactive `pnpm lint`, and Phase 2 audit | VERIFIED | Completed 2026-12-10; `pnpm lint`, `tsc --noEmit`, `pnpm build`, Skills ARIA, Hero title alignment, and OG claims verified |
| TASK-003 | SEO Phase 1: Profile consistency, metadata, OG image, sitemap, robots, JSON-LD, Analytics | VERIFIED | Completed 2026-12-10; `tsc --noEmit`, `pnpm build`, and `.next/server/app` output verified |
| TASK-004 | SEO Phase 2: Full-DOM Skills, H1/H2/H3 upgrades, project taglines, alt text & verified copy | VERIFIED | Completed 2026-12-10; `tsc --noEmit`, `pnpm build`, and heading/DOM check passed (metrics deferred pending repo check) |
| TASK-005 | SEO Phase 3: Deep flagship `/projects/[slug]` pages (`kctracker`, `geofence-vision`, `chronocare-ai`, `agrichain`) & verified metrics | VERIFIED | Completed 2026-12-10; verified against repo source/test logs, `pnpm lint`, `tsc --noEmit`, `pnpm build`, and live browser QA |
| TASK-006 | SEO Phase 4: `/about` and `/resume` HTML pages, bidirectional internal links & GitHub/LinkedIn identity kit | VERIFIED | Completed 2026-12-10; `pnpm lint`, `tsc --noEmit`, `pnpm build` (12 routes), static HTML, and live browser QA passed |
| TASK-007 | SEO Phase 5: Google Search Console, Bing Webmaster Tools, CWV & analytics review | PROPOSED | Post-deploy verification |
| TASK-008 | Fix Bing Webmaster Tools title & meta description metadata across all routes | IMPLEMENTED | Local `pnpm lint`, `tsc --noEmit`, `pnpm build`, and `.next/server/app/*.html` metadata checks passed (2026-12-10); live Bing Webmaster Tools inspection pending deploy |
