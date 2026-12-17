# 2026-12-17 — KCTracker Microsoft Store Badge Replacement (`TASK-017`)

## Overview

- **Task ID**: `TASK-017`
- **Date**: 2026-12-17
- **Status**: `VERIFIED` (local `tsc --noEmit`, `pnpm lint`, `pnpm exec eslint config --max-warnings 0`, `pnpm build`, and compiled HTML/JSON-LD inspection passed)
- **Related Records**: [2026-12-03 — KCTracker Multi-Platform Download Buttons](2026-12-03-kctracker-multiplatform-downloads.md), [2026-12-15 — Centralized Config Folder](2026-12-15-centralized-config-folder.md), [2026-12-16 — KCTracker Direct Hosted Installer Download URLs](2026-12-16-kctracker-direct-hosted-downloads.md)

## Purpose and Requirements

Replace the KCTracker Windows `.exe` (`Win`) icon/button with the official Microsoft Store web component badge (`<ms-store-badge productid="9nlqtds6dqgm" window-mode="full" theme="auto" size="large" language="en-us" animation="on">` loaded via `https://get.microsoft.com/badge/ms-store-badge.bundled.js`), keeping it in the exact slot previously occupied by the `Win` download button alongside the Android `.apk` (`APK`) and GitHub buttons.

## Files Changed

- [config/releases.ts](../../config/releases.ts) — Added `MsStoreBadgeConfig` and optional `msStoreBadge?: MsStoreBadgeConfig` on `ReleaseDownloadItem`; updated `RELEASES.kctracker.windows` (`label: 'Microsoft Store'`, `title: 'Get KC Tracker from Microsoft Store'`, `url: 'https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full'`, `msStoreBadge: { productId: '9nlqtds6dqgm', windowMode: 'full', theme: 'auto', size: 'large', language: 'en-us', animation: 'on' }`), and propagated `msStoreBadge` through `KCTRACKER_DOWNLOADS`. Kept `RELEASES.kctracker.android` (`https://kctracker.app/downloads/KC.Tracker.apk`) intact.
- [app/components/DownloadAction.tsx](../../app/components/DownloadAction.tsx) — Created shared Server Component helper rendering either the `<ms-store-badge>` web component (with `next/script` loading `https://get.microsoft.com/badge/ms-store-badge.bundled.js` as `type="module"` `strategy="afterInteractive"` and TypeScript `JSX.IntrinsicElements` typing) or the platform button (`APK`), eliminating duplicated download rendering across `Projects.tsx` and `app/projects/[slug]/page.tsx`.
- [app/components/Projects.tsx](../../app/components/Projects.tsx) — Replaced inline `downloads` anchors with `<DownloadAction />` and updated the card header action container to `flex flex-wrap items-center justify-end gap-2` with `gap-3` between logo and actions so the badge wraps cleanly on narrow viewports without overflow.
- [app/projects/[slug]/page.tsx](../../app/projects/[slug]/page.tsx) — Replaced inline `downloads` anchor with `<DownloadAction variant="detail" />` and added `items-center` to the hero action row for vertical alignment.
- [app/components/Icons.tsx](../../app/components/Icons.tsx) — Removed the unused `windows` SVG icon entry.
- [app/data.ts](../../app/data.ts) — Updated KCTracker case study copy (`overview`, `verification`, `limitations`) from `.exe` / `KCTracker.Setup.exe` (`~60–65 MB`) to Microsoft Store distribution (`Store ID 9nlqtds6dqgm`, Windows 10 version 19041.0 or higher, `~152.2 MB`), matching the published listing at `https://apps.microsoft.com/detail/9nlqtds6dqgm`.

## Dependencies and Integration Points

- [config/seo.ts](../../config/seo.ts) emits `SoftwareApplication.downloadUrl` via `project.downloads[0]?.url`, now `https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full` on `/projects/kctracker`.
- `next/script` loads `https://get.microsoft.com/badge/ms-store-badge.bundled.js` (`type="module"`, `strategy="afterInteractive"`) only on routes that render `<ms-store-badge>` (`/` and `/projects/kctracker`).

## Tests and Verification

- `pnpm exec tsc --noEmit`: **PASSED** (exit code `0`).
- `pnpm lint` (`next lint --dir app --max-warnings 0`): **PASSED** (exit code `0`, `✔ No ESLint warnings or errors`).
- `pnpm exec eslint config --max-warnings 0`: **PASSED** (exit code `0`).
- `pnpm build` (`next build`): **PASSED** (exit code `0`, `12/12` static/SSG routes compiled).
- Compiled HTML & JSON-LD inspection across `.next/server/app/**/*.html`: Confirmed `0` remaining `.exe`, `KCTracker.Setup.exe`, or `Download for Windows` strings across all `8` HTML files; confirmed `<ms-store-badge productid="9nlqtds6dqgm" window-mode="full" theme="auto" size="large" language="en-us" animation="on"></ms-store-badge>` and `ms-store-badge.bundled.js` script preload render directly before the `APK` link (`https://kctracker.app/downloads/KC.Tracker.apk`) in both `.next/server/app/index.html` and `.next/server/app/projects/kctracker.html`, and `SoftwareApplication.downloadUrl` equals `https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full`.

## Known Limitations and Follow-Up

- Visual browser inspection of the live rendered Microsoft Store badge SVG at runtime on `sejeeswarank.me` should be confirmed after deployment (sandboxed CLI build environment blocks outbound asset fetching).
- Related records: [CURRENT_STATE.md](../context/CURRENT_STATE.md), [ARCHITECTURE.md](../context/ARCHITECTURE.md), [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md), [BACKLOG.md](../planned/BACKLOG.md), [ACTIVE_WORK.md](../planned/ACTIVE_WORK.md).
