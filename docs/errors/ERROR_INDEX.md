# Error Index

| ID | Title | Category | Status | Record |
|----|-------|----------|--------|--------|
| ERR-20261210-001 | Next.js 14.2.0 `opengraph-image.tsx` prerender `TypeError: Invalid URL` on Windows | Build / Prerendering | RESOLVED | [ERR-20261210-001](ERR-20261210-001-opengraph-image-windows-url.md) |

## Standing Notes

- Previously, `pnpm lint` (`next lint`) exited with code 1 because ESLint packages and `.eslintrc.json` were not installed. Resolved on 2026-12-10 via `TASK-002` (`eslint@8.57.0`, `eslint-config-next@14.2.0`, `.eslintrc.json`, and `next lint --dir app --max-warnings 0`). See [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md).
