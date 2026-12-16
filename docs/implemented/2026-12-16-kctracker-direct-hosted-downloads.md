# 2026-12-16 — KCTracker Direct Hosted Installer Download URLs (`TASK-016`)

## Overview

- **Task ID**: `TASK-016`
- **Date**: 2026-12-16
- **Status**: `IMPLEMENTED` (local `tsc --noEmit`, `pnpm lint`, `eslint config`, `pnpm build`, and compiled HTML/JSON-LD verification passed; pending `KCTracker-Web` live deploy confirming `200 OK` on `https://kctracker.app/downloads/*` before pushing `portfolio` to `origin/main`)
- **Related Records**: [2026-12-03 — KCTracker Multi-Platform Download Buttons](2026-12-03-kctracker-multiplatform-downloads.md), [2026-12-15 — Centralized Config Folder](2026-12-15-centralized-config-folder.md)

## Purpose and Requirements

Switch both KCTracker installer download URLs in `portfolio` from GitHub Releases URLs (`github.com/sejeeswarank/KCTracker/releases/download/...` and `github.com/sejeeswarank/KCTracker-Andriod/releases/download/...`) to direct `kctracker.app` hosted installer endpoints:

- Windows (`.exe`): `https://kctracker.app/downloads/KCTracker.Setup.exe`
- Android (`.apk`): `https://kctracker.app/downloads/KC.Tracker.apk`

## Files Changed

- [config/releases.ts](../../config/releases.ts) — Updated `RELEASES.kctracker.windows.url` to `'https://kctracker.app/downloads/KCTracker.Setup.exe'` and `RELEASES.kctracker.android.url` to `'https://kctracker.app/downloads/KC.Tracker.apk'`, which populate `KCTRACKER_DOWNLOADS` while preserving `KCTRACKER_WINDOWS_VERSION` (`'2.0.0'`), `KCTRACKER_ANDROID_VERSION` (`'1.0.0'`), `SoftwareApplication` schema attributes, and `geofence` version metadata.

## Dependencies and Integration Points

- [app/data.ts](../../app/data.ts) reads `KCTRACKER_DOWNLOADS` for `projects[id='kctracker'].downloads`.
- [app/components/Projects.tsx](../../app/components/Projects.tsx) renders the `Win` and `APK` download buttons on `/`.
- [app/projects/[slug]/page.tsx](../../app/projects/[slug]/page.tsx) renders the Windows and Android download buttons on `/projects/kctracker` and passes `project.downloads` into `buildProjectJsonLd(...)`.
- [config/seo.ts](../../config/seo.ts) emits `SoftwareApplication.downloadUrl` (`project.downloads[0]?.url`, now `https://kctracker.app/downloads/KCTracker.Setup.exe`) in `/projects/kctracker` JSON-LD.
- External deployment dependency: `https://kctracker.app/downloads/KCTracker.Setup.exe` and `https://kctracker.app/downloads/KC.Tracker.apk` must be live (`200 OK`) via the `KCTracker-Web` deployment before pushing/deploying this `portfolio` update.

## Tests and Verification

- `pnpm exec tsc --noEmit`: **PASSED** (exit code `0`).
- `pnpm lint` (`next lint --dir app --max-warnings 0`): **PASSED** (exit code `0`, `✔ No ESLint warnings or errors`).
- `pnpm exec eslint config --max-warnings 0`: **PASSED** (exit code `0`).
- `pnpm build` (`next build`): **PASSED** (exit code `0`, `12/12` static/SSG routes compiled).
- Compiled HTML & JSON-LD verification across all `8` `.next/server/app/**/*.html` files: Confirmed `a[href]` links for both `https://kctracker.app/downloads/KCTracker.Setup.exe` and `https://kctracker.app/downloads/KC.Tracker.apk` in `.next/server/app/index.html` and `.next/server/app/projects/kctracker.html`, `SoftwareApplication.downloadUrl` set to `https://kctracker.app/downloads/KCTracker.Setup.exe` on `/projects/kctracker`, and `0` remaining `releases/download` or `KCTracker-Andriod` references across all built HTML files.

## Known Limitations and Follow-Up

- External HTTP status checks against `https://kctracker.app/downloads/KCTracker.Setup.exe` and `https://kctracker.app/downloads/KC.Tracker.apk` and live production verification on `https://sejeeswarank.me` were not run in this session; deploy `KCTracker-Web` first and confirm `200 OK` on both assets before pushing `portfolio`.
- Related records: [CURRENT_STATE.md](../context/CURRENT_STATE.md), [VERIFICATION_LOG.md](../testing/VERIFICATION_LOG.md), [BACKLOG.md](../planned/BACKLOG.md), [ACTIVE_WORK.md](../planned/ACTIVE_WORK.md).
