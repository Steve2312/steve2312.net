# 6. Runtime View

[Back to architecture index](./ARCHITECTURE.md)

The following scenarios explain startup, localized content, navigation, theme state, and media alternatives. Outcomes describe source-observed behavior, not browser tests performed during this review.

<a id="initialization"></a>

## 6.1 Initialization

The document head establishes the theme and loads global CSS before React mounts. [src/main.tsx](../src/main.tsx) initializes i18next and renders `ThemeProvider` around Suspense and `App` in React Strict Mode. `App` establishes browser routing; interface translation loading and the home-page CMS fetch are separate paths.

```mermaid
flowchart LR
    Document[index.html] --> Theme[Bootstrap theme attributes]
    Document --> Styles[src/index.css]
    Styles --> Fonts[Google Fonts]
    Document --> Main[src/main.tsx]
    Main --> Init[i18next initialization]
    Init --> Dictionaries[Static translation JSON]
    Main --> Provider[ThemeProvider]
    Provider --> App[src/App.tsx]
    App --> Router[Language-prefixed routes]
```

Completion means React can render the selected route under the shared theme. Suspense has no explicit visible fallback. Storage-read failure selects dark mode with a diagnostic; translation availability and CMS availability are separate ([6.4](#theme-changes-and-persistence-failures), [6.5](#content-and-media-alternatives)).

<a id="content-and-data-flow"></a>

## 6.2 Content and data flow

Opening a language-prefixed home route retrieves the localized singleton and renders its ordered slice zone. This is the portfolio's main content interaction; completion means Home has stored and presented a document.

```mermaid
sequenceDiagram
    actor Visitor
    participant Router as Language-prefixed routes
    participant Page as Home
    participant Hook as usePrismicHomePage
    participant Utils as Prismic utilities / shared client
    participant CMS as Prismic CMS
    participant Slice as Slice dispatcher
    participant UI as Presentation components

    Visitor->>Router: Open /<language>
    Router->>Page: Render Home
    Page->>Hook: Request home content for active language
    Hook->>Utils: getPrismicHomePage(language)
    Utils->>Utils: Map UI language to Prismic locale
    Utils->>CMS: getSingle("home", { lang: locale })
    CMS-->>Hook: Localized document and slice zone
    Hook-->>Page: Store document in React state
    Page->>UI: Render header and footer
    Page->>Slice: Pass ordered body slice zone
    Slice->>UI: Render matching slice components
```

The home document provides its title, greeting, hero video, and ordered body slice zone. The [Slice organism](../src/components/organisms/Slice.tsx) maps the known slice identifiers (`timeline`, `card`, and `contentwithimage`) to their corresponding components; field names and slice identifiers are defined in the [shared Prismic types](../src/types/prismic.types.ts).

Timeline items render as an ordered list. Content-with-image slices retain CMS-controlled `content_position` and use the image's CMS alt text, falling back to an empty string. [BodyText](../src/components/atoms/BodyText.tsx) renders structured rich text through `PrismicRichText`. Card and timeline `link_anchor` fields contain labels but no destinations in the current model, so the [Link atom](../src/components/atoms/Link.tsx) renders plain text rather than an anchor and omits empty labels.

The [home hook](../src/components/hooks/usePrismicHomePage.tsx) stores fetched content in local React state. Until a document is available, [Home](../src/pages/Home.tsx) renders no page content, including navigation and its theme control; its `PageLoader` is only mounted after content is present, already hidden. The fetch has no rejection handler or visitor-facing CMS error state.

Interface translation loading is a separate path: i18next detects the URL language and its HTTP backend loads `public/locales/<language>/translation.json`. It does not replace or localize the Prismic content fetch.

<a id="language-navigation"></a>

## 6.3 Language navigation

Opening `/` redirects to the active language's home route. Selecting another language in [LanguageSwitcher](../src/components/molecules/LanguageSwitcher.tsx) follows `/<language>` with `reloadDocument`, even from the 404 page. The new document reruns theme initialization, path-based language detection, dictionary loading, and the localized home fetch. A saved theme survives this reload when storage is available. Unmatched paths render `NotFound`; `/<language>/test` renders only the placeholder within the global theme.

```mermaid
sequenceDiagram
    actor Visitor
    participant Selector as LanguageSwitcher
    participant Document as index.html
    participant Init as i18next initialization
    participant App as App / language-prefixed routes
    Visitor->>Selector: Select another language
    Selector->>Document: Follow /<language> with reloadDocument
    Document->>Document: Reinitialize theme and styles
    Document->>Init: Detect first path segment and load dictionaries
    Init->>App: Render using active language
    App->>App: Select home route; begin localized content fetch
```

Completion means entry into the selected language's home route; successful CMS rendering still depends on 6.2. Keyboard/outside-pointer dismissal changes only selector state, not the route ([concept](./08-cross-cutting-concepts.md#routes-and-localization)).

<a id="theme-changes-and-persistence-failures"></a>

## 6.4 Theme changes and persistence failures

Document startup, system-preference events, and visitor toggling determine the shared palette. The observable completion outcome is an updated root theme; persistent reload behavior additionally depends on storage.

1. On document load, the [head script](../index.html) reads `theme` from localStorage. A valid explicit preference wins; otherwise the system preference supplies the theme. A read failure logs a warning and selects dark mode.
2. [ThemeProvider](../src/components/ThemeProvider.tsx) takes the bootstrap attributes into React state and updates the root palette in a layout effect. With no explicit preference and available storage, system preference changes update the palette.
3. Activating [ThemeSwitcher](../src/components/molecules/ThemeSwitcher.tsx) sets an explicit opposite theme, updates shared state, and attempts to save it. Subsequent system changes no longer control the selection.
4. If saving fails, the selected theme still applies, a warning is logged, and no further writes are attempted in that document. Reload persistence is not guaranteed. Invalid saved values produce a diagnostic and are treated as absent.

These are implemented failure paths, not runtime checks performed during documentation review. The reusable rules are in [section 8](./08-cross-cutting-concepts.md#theme-selection).

```mermaid
sequenceDiagram
    actor Visitor
    participant Control as ThemeSwitcher
    participant Provider as ThemeProvider
    participant Root as Document root
    participant Storage as Browser localStorage
    Visitor->>Control: Toggle theme
    Control->>Provider: toggleTheme()
    Provider->>Provider: Set explicit opposite preference
    Provider->>Storage: Save theme if storage is available
    alt Write succeeds
        Storage-->>Provider: Preference saved
    else Write fails
        Provider->>Provider: Warn and disable further writes
    end
    Provider->>Root: Layout effect applies data-theme and color-scheme
```

There is no reset-to-system control or cross-tab storage-event synchronization in the implementation.

<a id="content-and-media-alternatives"></a>

## 6.5 Content and media alternatives

Network failures and reduced-motion changes affect what visitors can see or play. These alternatives explain missing recovery rather than implying that all resources succeed.

A rejected CMS request is not handled by the home hook: on initial load the home content and controls remain absent, with no visitor-facing retry or error state. The application configures no custom translation-load error UI; dictionary failures are separate from CMS failures. Unknown slice identifiers produce no component or diagnostic in the dispatcher.

The [header](../src/components/organisms/Header.tsx) disables initial video autoplay for reduced motion and subscribes to live preference changes to pause or request playback. The returned playback promise has no rejection handler; the application provides no playback-error state. Reduced motion does not prevent loading the video resource.

```mermaid
flowchart TD
    Hook[usePrismicHomePage] --> Request[Prismic home query]
    Request -->|resolved| Home[Home renders header and Slice dispatcher]
    Request -->|rejected| Absent[No visitor-facing CMS recovery; initial content absent]
    Home --> Header[Header requests CMS-referenced video]
    Header --> Preference[Reduced-motion preference]
    Preference -->|reduce| Pause[Disable initial autoplay or pause on change]
    Preference -->|no reduction| Play[Autoplay or request playback on change]
    Play -->|promise rejects| Missing[No playback-error state]
```

Successful content rendering or updated playback is the respective completion outcome; failures have the limitations shown above. Global CSS motion rules and image alt-text handling are described in [chapter 10](./10-quality-requirements.md#101-quality-requirements-overview).
