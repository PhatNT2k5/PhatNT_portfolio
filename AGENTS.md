# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js 16 portfolio built with React 19 and TypeScript. Routes and global application setup live in `app/`; `app/page.tsx` assembles the single-page portfolio, while `app/layout.tsx` defines shared metadata and layout. Feature components use the `components/crt-*.tsx` pattern. Reusable shadcn/Radix primitives belong in `components/ui/`, shared hooks in `hooks/`, and utilities or context providers in `lib/`. Store static images and icons under `public/`. Treat `phat-portfolio-codex-context/` as source material and design references, not runtime application code.

## Build, Test, and Development Commands

Use pnpm because `pnpm-lock.yaml` is committed.

- `pnpm install` installs the locked dependency graph.
- `pnpm dev` starts the local Next.js development server.
- `pnpm lint` runs ESLint across the repository.
- `pnpm build` creates a production build and catches type or rendering failures.
- `pnpm start` serves the completed production build.

Before opening a pull request, run at least `pnpm lint` and `pnpm build`.

## Coding Style & Naming Conventions

Write new application code in TypeScript with strict types; do not introduce `any`. Follow the existing two-space indentation, functional React components, and `async`/`await` style. Use PascalCase for components (`ThemeSwitcher`), camelCase for functions and hooks (`useTheme`), and kebab-case filenames (`crt-projects.tsx`). Prefer the `@/` path alias over deep relative imports. Keep Tailwind classes near the markup and centralize shared theme values in CSS variables. Add comments only when behavior is not self-explanatory.

## Testing Guidelines

No automated test framework or coverage threshold is currently configured. Until one is added, lint and production build checks are mandatory, followed by a manual review of boot animation, theme switching, navigation, responsive layouts, and contact interactions. When adding a test runner, keep tests close to their feature and name them `*.test.ts` or `*.test.tsx`; add the corresponding `pnpm test` script in the same change.

## Commit & Pull Request Guidelines

The history currently contains only `Initial commit`, so no mature repository convention exists. Use concise, imperative Conventional Commit messages such as `feat: add project filter` or `fix: preserve theme on reload`. Pull requests should explain the user-visible change, list verification commands, link relevant issues, and include before/after screenshots for visual updates. Keep PRs focused and call out new dependencies or configuration changes explicitly. Never commit secrets; use ignored `.env*.local` files for local configuration.
