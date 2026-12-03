# KCTracker Multi-Platform Download Buttons

- **Date**: 2026-12-03
- **Status**: Implemented & Verified (Build)

## Purpose and Requirements

Add the KCTracker Android APK release download link (`https://github.com/sejeeswarank/KCTracker-Andriod/releases/download/v1.0.0/KC.Tracker.apk`) alongside the existing Windows installer download (`KCTracker.Setup.exe`) in the KCTracker project card, using platform-differentiated buttons matching the card header button style.

## Files Changed

- `app/data.ts` — Added `ProjectDownload` and `Project` TypeScript types; replaced `kctracker.downloadUrl` with a `downloads` array containing Windows (`Win`) and Android (`APK`) entries.
- `app/components/Icons.tsx` — Added `windows` and `android` SVG icons.
- `app/components/Projects.tsx` — Rendered platform-labeled `h-10 px-2.5` rounded-xl action buttons (`[Windows] Win`, `[Android] APK`) in both grid cards and the featured project card.

## Verification

- `pnpm build` (`next build`) compiled successfully with zero TypeScript or bundling errors (`/` static page generated at `12.5 kB`).
