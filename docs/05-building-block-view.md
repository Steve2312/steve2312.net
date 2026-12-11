# 5. Building Block View

[Back to architecture index](./ARCHITECTURE.md)

## 5.1 Level 1: White-box overall system

The application separates document/bootstrap, routing/pages, shared theme/localization, content access, and atomic presentation. Boxes identify responsibilities, not deployment nodes or team ownership. Solid arrows denote dependencies/composition, not runtime order; the dashed bootstrap edge denotes transfer of root theme attributes. Neighbors match [chapter 3](./03-context-and-scope.md); runtime interactions are in [chapter 6](./06-runtime-view.md).

```mermaid
flowchart TD
    Visitor[Visitor]
    CMS[Prismic CMS]
    Fonts[Google Fonts]
    Media[CMS-referenced media]
    subgraph System[Portfolio application]
    Main[src/main.tsx] --> Init[i18next initialization]
    Main --> Theme[ThemeProvider]
    Bootstrap[index.html theme initialization] -.-> Theme
    Theme --> App[src/App.tsx]
    Theme --> Context[ThemeContext + useTheme]
    ThemeControl[ThemeSwitcher] -->|read theme and toggle| Context
    Init --> Dictionaries[Static translation JSON]
    Bootstrap --> Styles[src/index.css]
    App --> Router[Language-prefixed routes]
    Router --> Home[src/pages/Home.tsx]
    Router --> NotFound[src/pages/NotFound.tsx]
    Home --> Navigation[Navigation + LanguageSwitcher]
    NotFound --> Navigation
    Navigation --> ThemeControl
    Home --> Header[Header]
    Home --> Hook[usePrismicHomePage]
    Hook --> Utility[Prismic locale mapping + query]
    Utility --> Client[Shared Prismic client]
    Client -->|localized home query| CMS
    Home --> Slice[Slice dispatcher]
    Slice --> Timeline[Timeline]
    Slice --> Card[Card]
    Slice --> ContentImage[ContentWithImage]
    Home --> Footer[Footer]
    end
    Visitor -->|navigate and select| App
    Styles -->|DM Sans resources| Fonts
    Header -->|video URL| Media
    ContentImage -->|image URL| Media
```

### Building blocks (level 1)

| Building block | Responsibility | Depends on | Notes |
| --- | --- | --- | --- |
| [Document/bootstrap](../index.html), [entry point](../src/main.tsx) | Establish theme/style initialization and mount the application. | i18next, ThemeProvider, App, global CSS | Styles load from the document head; React runs in Strict Mode and Suspense. |
| [ThemeProvider](../src/components/ThemeProvider.tsx), [ThemeContext + useTheme](../src/components/hooks/useTheme.ts) | Share theme selection, system tracking, and explicit preference persistence. | Bootstrap attributes, browser storage/media queries | [ThemeSwitcher](../src/components/molecules/ThemeSwitcher.tsx) consumes the context; [CSS](../src/index.css) supplies semantic light/dark palettes. |
| [App / language-prefixed routes](../src/App.tsx) | Own browser routing and route-level composition. | React Router, i18next, Home, NotFound | Root redirect, home and test routes per language, wildcard 404. |
| [Home](../src/pages/Home.tsx), [NotFound](../src/pages/NotFound.tsx) | Assemble route content and navigation. | ThemeSwitcher, LanguageSwitcher, atomic presentation; Home also uses the home hook | Home has header/slices inside `main` and footer outside; 404 has a localized `main` landmark and controls. |
| [usePrismicHomePage](../src/components/hooks/usePrismicHomePage.tsx) | Fetch and store localized home content for the page. | [Prismic utilities](../src/utils/prismic.utils.ts), React state | Refetches when UI language changes; utilities map the locale and query the singleton. |
| [Shared Prismic client](../src/config/prismic.ts), [models](../src/types/prismic.types.ts) | Connect to `steve2312-net` and describe document/slice fields. | Prismic SDK and CMS | No application proxy or runtime schema validator is introduced. |
| [Slice dispatcher](../src/components/organisms/Slice.tsx) and presentation | Render ordered `timeline`, `card`, and `contentwithimage` slices. | Typed models, Timeline, Card, ContentWithImage | [Organisms](../src/components/organisms/) are sections; [molecules](../src/components/molecules/) include `SafeArea`, switchers, and timeline items; [atoms](../src/components/atoms/) include `Heading`, `BodyText`, and the non-interactive `Link` label. |
| [i18next initialization](../src/config/i18n.ts), [static dictionaries](../public/locales/) | Detect the route language and provide interface strings/fallbacks. | HTTP backend and `<language>/translation.json` assets | UI identifiers are `en`, `kr`, `jp`, `zh`, distinct from CMS locales. |
| [Global styling](../src/index.css) | Supply semantic palettes, typography, focus, and reduced-motion rules. | Tailwind-generated utilities, Google Fonts | Vite/SWC and Tailwind build these assets; browser targets and execution locations belong to [chapter 7](./07-deployment-view.md). |

No deeper zoom is needed for this review; the linked source and runtime scenarios explain the shared theme and content blocks without an exhaustive class/file catalogue.
