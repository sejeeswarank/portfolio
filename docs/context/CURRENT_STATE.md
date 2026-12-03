# Current State

**Last Updated**: 2026-12-03

## What Exists and Works

- Single-page portfolio (`app/page.tsx`) composing `Navbar`, `Hero`, `Projects`, `Skills`, `Certifications`, and `Contact` components.
- Structured project, skill, and certification data in `app/data.ts`.
- Custom inline SVG icon registry in `app/components/Icons.tsx` (including `windows` and `android` platform icons).
- KCTracker project card updated with platform-differentiated download buttons (`Win` for Windows `.exe` and `APK` for Android `.apk`) alongside the GitHub repository button.

## Uncommitted / Recent Changes

- `app/layout.tsx` (existing user modification present in git working tree)
- `app/data.ts` (added `ProjectDownload` / `Project` types and `downloads` array for `kctracker`)
- `app/components/Icons.tsx` (added `windows` and `android` SVG icons)
- `app/components/Projects.tsx` (rendered platform-labeled download buttons on project cards and featured card)

## Known Limitations

- `pnpm lint` (`next lint`) prompts interactively for initial ESLint configuration because no `.eslintrc.*` file is committed.
