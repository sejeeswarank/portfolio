# Test Strategy

- **Type Checking**: Run `pnpm exec tsc --noEmit` to verify strict TypeScript compilation across `app/` and `config/`.
- **Production Build**: Run `pnpm build` (`next build`) to verify Next.js App Router bundling and static page generation.
- **Linting**: Run `pnpm lint` (`next lint --dir app --max-warnings 0`) using `.eslintrc.json` (`next/core-web-vitals`), plus `pnpm exec eslint config --max-warnings 0` when `config/` files change.
