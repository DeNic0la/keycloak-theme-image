# Repository Guidelines

## Project Structure & Module Organization
This repository is a small Vite + React + TypeScript frontend.

- `src/` contains application code: `main.tsx` bootstraps React, `App.tsx` is the main UI, and `App.css` / `index.css` hold component and global styles.
- `src/assets/` stores bundled images used by the app.
- `public/` holds static assets served as-is, such as `icons.svg` and `favicon.svg`.
- Root config files include `vite.config.ts`, `eslint.config.js`, and the `tsconfig*.json` files.
- Production output is written to `dist/`; treat it as generated and do not edit it manually.

## Build, Test, and Development Commands
Use `pnpm`; the lockfile is `pnpm-lock.yaml`.

- `pnpm dev` starts the Vite dev server with HMR for local UI work.
- `pnpm build` runs TypeScript project builds and creates a production bundle in `dist/`.
- `pnpm preview` serves the built app locally to verify the production output.
- `pnpm lint` runs ESLint across the repository.

Before opening a PR, run `pnpm lint && pnpm build`.

## Coding Style & Naming Conventions
Follow the existing TypeScript and React style in `src/`.

- Use 2-space indentation and keep imports grouped at the top of each file.
- Prefer function components and named asset imports, as in `src/App.tsx`.
- Use `PascalCase` for React components, `camelCase` for variables and functions, and kebab-case only for static asset filenames when needed.
- Keep presentational styles in CSS files adjacent to the UI entry points already used by the app.

ESLint is configured in `eslint.config.js` with `@eslint/js`, `typescript-eslint`, `react-hooks`, and `react-refresh`.

## Testing Guidelines
There is no test framework configured yet. For now, treat `pnpm lint` and `pnpm build` as the required validation baseline for every change. If tests are added later, keep them near the related feature in `src/` and use clear names such as `App.test.tsx`.

## Commit & Pull Request Guidelines
This workspace snapshot does not include `.git`, so local history is unavailable. Use short, imperative commit messages with an optional Conventional Commit prefix, for example `feat: replace placeholder landing content`.

PRs should include a brief summary, note any config or asset changes, and attach screenshots for visible UI updates. Link the relevant issue when one exists.
