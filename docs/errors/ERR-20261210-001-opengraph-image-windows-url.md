# ERR-20261210-001 — Next.js 14.2.0 `opengraph-image.tsx` Prerender `TypeError: Invalid URL` on Windows

- **Date First Encountered**: 2026-12-10
- **Last Updated**: 2026-12-10
- **Category**: Build / Prerendering
- **Severity**: Medium
- **Environment**: Windows, Node.js, Next.js `14.2.0`, `pnpm`
- **Affected Component**: `app/opengraph-image.tsx` (`next/og` `ImageResponse` Node.js runtime)
- **Status**: RESOLVED

## Exact Error Message

```text
Error occurred prerendering page "/opengraph-image".
TypeError: Invalid URL
    at new URL (node:internal/url:819:25)
    at fileURLToPath (node:internal/url:1604:12)
    at file:///E:/Resume/portfolio/node_modules/.pnpm/next@14.2.0_@babel+core@7.2_f7cacf29e6f9bd2f2852c8890270d203/node_modules/next/dist/compiled/@vercel/og/index.node.js:18984:32
```

## Observable Symptoms

`pnpm build` compiled TypeScript and bundles successfully, then failed during static prerendering of `/opengraph-image`.

## Expected vs. Actual Behavior

- **Expected**: `app/opengraph-image.tsx` prerenders a static 1200x630 PNG into `.next/server/app`.
- **Actual**: Importing `@vercel/og/index.node.js` throws `TypeError: Invalid URL` before generating the image.

## Root Cause (Confirmed)

Inspected `node_modules/.pnpm/next@14.2.0_.../node_modules/next/dist/compiled/@vercel/og/index.node.js` lines 18984–18986:

```js
var fontData = fs.readFileSync(fileURLToPath(join(import.meta.url, "../noto-sans-v27-latin-regular.ttf")));
```

`path.join` on Windows converts the `file:///E:/...` URL string from `import.meta.url` into backslash paths (`file:\E:\...`), causing `fileURLToPath(...)` to fail with `TypeError: Invalid URL`.

## Confirmed Solution

1. Removed `app/opengraph-image.tsx`.
2. Generated a static 1200x630 PNG (`public/og-portfolio.png`) using Pillow (`2x` supersampled, LANCZOS downsampled) with updated verified profile copy.
3. Configured `openGraph.images` and `twitter.images` in `app/layout.tsx` and `image` in `app/page.tsx` JSON-LD to reference `/og-portfolio.png`.

## Verification

- `pnpm exec tsc --noEmit` exited with code `0`.
- `pnpm build` exited with code `0` and generated static `/`, `/_not-found`, `/robots.txt`, and `/sitemap.xml`.
- Inspected `.next/server/app/index.html`: verified `<meta property="og:image" content="https://sejeeswarank.me/og-portfolio.png"/>` and `<meta name="twitter:image" content="https://sejeeswarank.me/og-portfolio.png"/>`.

## Prevention / Remaining Limitations

- On Next.js `14.2.0` under Windows, prefer static `public/` OG images over Node-runtime `app/opengraph-image.tsx` unless upgrading Next.js or switching to Edge runtime.
- Static `public/og-portfolio.png` must be regenerated manually if headline stats (`8+ Projects`, `7.82 CGPA`, `Class of 2027`) change.

## Related Records

- [2026-12-10 — SEO Phase 1 Foundation](../implemented/2026-12-10-seo-phase1-foundation.md)
- [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md)
