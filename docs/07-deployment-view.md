# 7. Deployment View

[Back to architecture index](./ARCHITECTURE.md)

Only local development/build and visitor-browser execution are described. There is no current hosting or active deployment/release process. External services are not repository-owned infrastructure.

<a id="execution-locations-and-configuration"></a>

## 7.1 Infrastructure Level 1

```mermaid
flowchart LR
    subgraph Local[Maintainer local environment]
        Tooling[Node / npm / TypeScript / Vite / Tailwind]
        Output[dist static build output]
        Server[Vite dev or preview server]
        Tooling -->|build| Output
        Tooling -->|dev or preview| Server
        Output -->|preview assets| Server
    end
    subgraph Browser[Browser execution boundary]
        App[React SPA and static dictionaries]
        Storage[Origin-local theme preference]
        App --> Storage
    end
    subgraph External[External service boundary]
        CMS[Prismic CMS]
        Fonts[Google Fonts]
        Media[CMS-referenced media]
    end
    Server -->|local HTTP assets| App
    App -->|HTTPS content query| CMS
    App -->|HTTPS fonts| Fonts
    App -->|CMS-selected resource URLs| Media
```

Subgraphs distinguish local tooling, browser execution/storage, and external service boundaries. Arrows show asset delivery and resource dependencies, not a production topology. No database, backup service, monitoring system, or operational recovery infrastructure is evidenced.

### Motivation

This placement follows the implemented browser-rendered SPA and static Vite build. Original topology-selection rationale is undocumented; local execution does not imply a production hosting decision.

### Mapping (what runs where)

| Building block | Runs on | Notes |
| --- | --- | --- |
| Vite, SWC, Tailwind, TypeScript, ESLint | Maintainer's local environment | Pinned Node runtime and npm scripts; two TypeScript configurations separate application and build-tool checking. |
| Compiled application, styles, public dictionaries | Static `dist/` output, served locally for preview | An artifact, not evidence of active deployment. |
| Document bootstrap, React, routing, i18next, shared theme/content state | Visitor's browser | Theme persistence uses origin-local browser storage; no application server intervenes in CMS reads. |
| Prismic content, fonts, CMS-selected media | External services | Interfaces are in [chapter 3](./03-context-and-scope.md). |

<a id="runtime-and-build"></a>

### Runtime and build

- Vite uses the SWC React plugin and Tailwind CSS 4's Vite plugin. [src/index.css](../src/index.css) imports Tailwind and the Google-hosted DM Sans font and defines CSS-first theme tokens. Utility discovery is automatic; the JavaScript Tailwind and separate PostCSS configurations have been removed, and Autoprefixer is no longer a direct dependency.
- `npm ci` installs the lockfile dependencies. `npm run dev` starts Vite; `npm run preview` serves the production bundle locally.
- `npm run typecheck` checks both [tsconfig.json](../tsconfig.json) (application) and [tsconfig.node.json](../tsconfig.node.json) (Vite configuration) without emitting files. `npm run build` runs these checks before producing static assets in `dist/`.
- `npm run tsc7 -- <arguments>` explicitly launches the TypeScript 7 compiler alias; bare `tsc` can resolve to a transitive TypeScript 6 executable. The separate `typescript` compatibility alias supplies the JavaScript compiler API for typescript-eslint.
- `npm run lint` runs ESLint 10 on TypeScript source with zero warnings allowed. [eslint.config.js](../eslint.config.js) provides flat JavaScript, TypeScript, React hooks, and React refresh checks. No automated test or documentation-validation script is declared; documentation-only edits do not require an application build or lint.

## 7.2 Infrastructure Level 2

### 7.2.1 Local tooling

#### Configuration

| Key / setting | Default | Required | Where set | What it influences |
| --- | --- | --- | --- | --- |
| Node version / compatible engine | `26.15.0` / `^26.15.0` | Repository-required | [.nvmrc](../.nvmrc), [manifest](../package.json) | Tooling runtime; select with `nvm install` and `nvm use`. |
| Vite plugins | React SWC and Tailwind Vite | Current build configuration | [vite.config.ts](../vite.config.ts) | React transforms and automatic utility generation. |
| Production browser target | Chrome/Edge 111, Firefox 128, Safari 16.4 | Repository-required baseline | [vite.config.ts](../vite.config.ts) | JavaScript output compatibility, not proof of tested browser support. |
| TypeScript entry points | Explicit TypeScript 7 launcher, two no-emit projects | Declared checking scripts | [manifest](../package.json), [application](../tsconfig.json) and [tooling](../tsconfig.node.json) configuration | Avoids bare-`tsc` alias ambiguity. |

### 7.2.2 Browser application

Configuration is compiled source plus browser preferences, not a backend configuration service. The Prismic and i18next configurations define no environment-variable overrides; no separate deployment configuration reference exists.

#### Configuration

| Key / setting | Default | Required | Where set | What it influences |
| --- | --- | --- | --- | --- |
| Prismic repository | `steve2312-net` | Current content integration | [src/config/prismic.ts](../src/config/prismic.ts) | Shared client endpoint selection. |
| UI supported/fallback languages | `en`, `kr`, `jp`, `zh`, in that order | Current language configuration | [src/config/i18n.ts](../src/config/i18n.ts) | Route-driven language detection and fallback labels. |
| Detector source / segment | `path` / index `0` | Current detector configuration | [src/config/i18n.ts](../src/config/i18n.ts) | Reads the first URL path segment. |
| Translation load path | Backend default `/locales/{{lng}}/{{ns}}.json`; default namespace `translation` | Dictionaries required for localized labels | HTTP backend defaults; [public/locales/](../public/locales/) supplies files | Resolves `/locales/<language>/translation.json`; no custom override is configured. |
| CMS `lang` | UI mapping; unknown language defaults to `en-us` | Sent with home query | [src/utils/prismic.utils.ts](../src/utils/prismic.utils.ts) | Selects localized editorial content, independently of UI strings. |
| localStorage `theme` | Absent: system preference; read failure: dark | Optional visitor preference | [index.html](../index.html), [ThemeProvider](../src/components/ThemeProvider.tsx) | Valid `light`/`dark` overrides system selection; persistence depends on storage availability. |
| Root theme attributes | Bootstrap-derived preference, storage availability, active theme | Internal state handoff | [index.html](../index.html) | `data-theme-preference` and `data-theme-storage` seed React state; `data-theme` and `color-scheme` track the rendered palette. |
| Reduced-motion preference | Browser `prefers-reduced-motion` | Optional visitor preference | [CSS](../src/index.css), [Header](../src/components/organisms/Header.tsx) | Reduces CSS motion and controls video playback, not media downloading. |

<a id="hosting-status"></a>

### Hosting status

There is no current hosting or active deployment/release process. [Dockerfile](../Dockerfile), [nginx/](../nginx/), [chart/](../chart/), and [.github/workflows/](../.github/workflows/) are deprecated legacy packaging/deployment configuration, not an active hosting or CI/CD architecture. Any future hosting layer must serve the SPA entry point for deep links; its infrastructure is not documented.

Hosting configuration, operational ownership, monitoring, storage backup guarantees, and recovery procedures are undocumented. No operations-team handoff or documentation publishing pipeline is evidenced.
