# Development Setup

## Prerequisites

- Node.js (v20+ recommended)
- `pnpm`

## Commands

- Install dependencies: `pnpm install`
- Development server: `pnpm dev`
- Production build: `pnpm build`
- Start production server: `pnpm start`
- Lint: `pnpm lint` (runs non-interactive `next lint --dir app --max-warnings 0` using `.eslintrc.json`)
- Type-check: `pnpm exec tsc --noEmit`
