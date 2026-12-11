# Copilot instructions

## Project and tech stack

- This repository contains the `steve2312.net` personal portfolio website: a client-rendered, multilingual single-page application. There is no application backend in this repository; content is fetched directly from Prismic.
- Use the existing React 19, TypeScript 7, and Vite 8 stack. Vite uses `@vitejs/plugin-react-swc`; the package is an ES module (`"type": "module"`).
- Routing uses React Router 7 via `react-router-dom`. Styling uses Tailwind CSS 4 with `@tailwindcss/vite`; separate PostCSS and Autoprefixer configuration is not needed. Icons come from `react-icons`.
- CMS integration uses `@prismicio/client` and `@prismicio/react`. UI translations use i18next, react-i18next, the browser language detector, and the HTTP backend.
- npm is the package manager; preserve `package-lock.json` when changing dependencies.

## Runtime and dependency versions

- Node.js LTS `26.15.0` is pinned in `.nvmrc`; `package.json` declares `engines.node` as `^26.15.0`. Use `nvm install` and `nvm use` before installing or running the project. npm is not separately pinned; the validated Node distribution bundles npm `11.21.3`.
- Do not use the older system Node.js 18 runtime for this stack or change a shared system installation automatically.
- Builds use TypeScript `7.0.2` through `typescript-compiler` aliased to `typescript`. The dependency named `typescript` is aliased to `@typescript/typescript6` `6.0.2` to provide the JavaScript compiler API required by typescript-eslint (currently backed by TypeScript `6.0.3`). Keep this side-by-side arrangement until the lint tooling supports the newer compiler API. Use `npm run tsc7 -- <arguments>` for the version 7 compiler; bare `tsc` can resolve to the transitive TypeScript 6 executable due to npm bin collisions. The compiler alias deliberately avoids `@typescript/native`, which typescript-eslint reserves as an optional peer for a newer prerelease API.
- `package-lock.json` uses lockfile format `3`. Treat `package.json` as the source of declared version ranges and `package-lock.json` as the source of exact resolved versions; do not assume caret ranges pin an exact version.
- The following versions reflect the current manifests. Keep this section synchronized when changing dependencies; use stable releases and check peer compatibility when upgrading.

| Package(s) | Declared range(s) | Locked version(s) |
| --- | --- | --- |
| `react`, `react-dom` | Both `^19.3.1` | Both `19.3.1` |
| `typescript-compiler` | `npm:typescript@^7.0.2` | `typescript` `7.0.2` |
| `typescript` | `npm:@typescript/typescript6@^6.0.2` | `@typescript/typescript6` `6.0.2` |
| `vite` | `^8.4.2` | `8.4.2` |
| `@vitejs/plugin-react-swc` | `^4.3.3` | `4.3.3` |
| `react-router-dom` | `^7.18.7` | `7.18.7` |
| `tailwindcss`, `@tailwindcss/vite` | Both `^4.3.5` | Both `4.3.5` |
| `react-icons` | `^5.7.0` | `5.7.0` |
| `@prismicio/client` | `^7.23.1` | `7.23.1` |
| `@prismicio/react` | `^3.5.1` | `3.5.1` |
| `i18next` | `^27.2.12` | `27.2.12` |
| `react-i18next` | `^18.0.3` | `18.0.3` |
| `i18next-browser-languagedetector` | `^8.3.1` | `8.3.1` |
| `i18next-http-backend` | `^4.1.3` | `4.1.3` |
| `@types/node` | `^26.6.12` | `26.6.12` |
| `@types/react` | `^19.3.3` | `19.3.3` |
| `@types/react-dom` | `^19.3.0` | `19.3.0` |
| `eslint` | `^10.16.0` | `10.16.0` |
| `@eslint/js` | `^10.0.1` | `10.0.1` |
| `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser` | Both `^8.75.0` | Both `8.75.0` |
| `eslint-plugin-react-hooks` | `^7.1.1` | `7.1.1` |
| `eslint-plugin-react-refresh` | `^0.5.8` | `0.5.8` |
| `globals` | `^17.15.0` | `17.15.0` |

## Architecture and data flow

- `src/main.tsx` imports global CSS and initializes i18next, then renders `App` inside React StrictMode and Suspense.
- `src/App.tsx` owns `BrowserRouter`. It creates language-prefixed routes from `i18n.languages`, redirects `/` to the active language, includes a language-prefixed `/test` placeholder, and sends unmatched paths to `NotFound`.
- `src/pages/Home.tsx` composes navigation, the header, CMS slices, and the footer. It obtains content through `src/components/hooks/usePrismicHomePage.tsx`.
- The home-page hook stores fetched content in React state and refetches when the language changes. `src/utils/prismic.utils.ts` maps the application language to a Prismic locale and fetches the singleton document of type `home`.
- `src/config/prismic.ts` exports the shared Prismic client for repository `steve2312-net`. Reuse it instead of creating clients inside components.
- `src/types/prismic.types.ts` describes the home document and its slice fields using Prismic SDK types.
- `src/components/organisms/Slice.tsx` dispatches on `slice.slice_type`. Existing types are `timeline`, `card`, and `contentwithimage`, each rendered by a dedicated organism. When adding a slice, update its TypeScript model and dispatcher together; preserve the CMS field names and slice identifiers.
- Keep CMS fetching in the existing hook/utilities layer and presentation in components. State is managed with React hooks; there is no global state-management library.

## Component organization and coding conventions

- Follow the existing atomic-design structure:
  - `src/components/atoms/`: small primitives such as `Heading`, `BodyText`, and the styled `Link`.
  - `src/components/molecules/`: compositions such as `SafeArea`, `LanguageSwitcher`, and `TimelineItem`.
  - `src/components/organisms/`: larger page sections such as navigation, headers, timelines, cards, and slice rendering.
  - `src/pages/`: route-level compositions.
  - `src/config/`, `src/types/`, and `src/utils/`: integrations, shared models, and utility functions.
- Components generally use arrow functions typed as `React.FC` or `React.FC<Props>`, a local `type Props`, and default exports. Utilities, shared types, and some components use named exports; match the surrounding code.
- Use PascalCase for component files and types, camelCase for functions and variables, and `use`-prefixed hook names. Utility and shared-type files use names such as `locale.utils.ts` and `prismic.types.ts`.
- Match the existing four-space indentation, single-quoted TypeScript strings, semicolons, multiline JSX, and double-quoted JSX attributes.
- Imports use relative paths with explicit `.ts` or `.tsx` extensions; no path aliases are configured.
- TypeScript is strict, with unused locals/parameters and switch fallthrough checks enabled. Prefer explicit prop models and Prismic SDK types; avoid introducing `any` or unnecessary assertions.
- Reuse `Heading` with `HeadingType` for typography, `BodyText` for plain text or Prismic rich text, and `SafeArea` for consistent section spacing.
- `BodyText` renders CMS rich text through `PrismicRichText`; retain structured rendering rather than inserting raw HTML.
- Preserve list keys and clean up subscriptions/event listeners in effects, as the navigation scroll effect does.
- Keep changes focused; do not turn observed limitations into unrelated refactors.

## Styling and localization

- Style components primarily with Tailwind utility classes in JSX. Preserve the existing responsive breakpoint patterns, dark presentation, and shared spacing.
- `src/index.css` imports Tailwind and Google Fonts, defines DM Sans and the existing palette using `@theme`, and preserves pointer cursors for buttons. Tailwind automatically discovers source utilities through its Vite plugin; there is no JavaScript Tailwind or PostCSS configuration.
- Browser support starts at Safari 16.4, Chrome/Edge 111, and Firefox 128. Vite's production target matches this Tailwind 4 baseline; do not imply support for older browsers.
- Use `bg-linear-to-*/srgb` for existing gradients to preserve their prior color interpolation.
- Use complete Tailwind class strings in conditional branches so the build can discover them; follow the existing conditional layout and animation patterns.
- UI language identifiers are `en`, `kr`, `jp`, and `zh`. Do not silently replace `kr`/`jp` with ISO identifiers: routes, translation directories, and utilities depend on these values.
- `src/config/i18n.ts` configures supported and fallback languages in that order and detects the language from the first URL path segment.
- Translation dictionaries live in `public/locales/<language>/translation.json`. Use `useTranslation()` and existing translation-key conventions (hyphen-separated keys and `{{variable}}` interpolation). Update all four dictionaries for new UI text.
- CMS content is localized separately: `getPrismicLocale` maps `en` to `en-us`, `kr` to `ko-kr`, `jp` to `ja-jp`, and `zh` to `zh-cn`, with `en-us` as the default.
- The language switcher uses language-prefixed React Router links with `reloadDocument`, letting path-based detection reinitialize on navigation. Preserve that behavior unless changing language navigation explicitly.
- Language-sensitive reading-time calculations belong in `src/utils/locale.utils.ts`.

## Development and validation

- `npm ci`: install dependencies from the lockfile.
- `npm run dev`: run the Vite development server.
- `npm run typecheck`: run TypeScript 7 checking for both application code and Vite configuration without emitting files.
- `npm run tsc7 -- --version`: confirm the native compiler version using its published launcher, avoiding the compatibility package's transitive `tsc` binary.
- `npm run build`: run `typecheck` followed by the production Vite build; output is `dist/`. Use this to validate application changes.
- `npm run preview`: serve the production build locally.
- `npm run lint`: invoke ESLint 10 on TypeScript source with zero warnings allowed. `eslint.config.js` uses flat configuration with recommended JavaScript, TypeScript, React hooks, and React refresh checks.
- No automated test suite or test script is currently present. For behavior changes, also manually verify the affected UI, language-prefixed navigation, CMS content, and responsive layouts. Do not invent test commands.
- Prismic content and translation loading require network access; distinguish integration/network failures from local build failures.
- Documentation-only changes do not require an application build.

## Hosting and deprecated deployment configuration

- The application is currently not hosted anywhere; there is no active deployment or release process.
- `nginx/`, `chart/`, and `.github/workflows/` are deprecated legacy configuration, not the current hosting or CI/CD setup.
- The `Dockerfile` belongs to the legacy Nginx packaging setup and is not evidence of an active deployment.
- Do not update, reactivate, or rely on the deprecated configuration unless explicitly requested. Its deployment settings, image tags, and commit-message versioning rules do not apply to current application work.
- Never hardcode deployment credentials.
