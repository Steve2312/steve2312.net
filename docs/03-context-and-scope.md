# 3. Context and Scope

[Back to architecture index](./ARCHITECTURE.md)

## 3.1 Business context

The system comprises the browser-rendered SPA and its static application assets. Workspace agents support development but are outside the browser runtime. There is no active hosting ([chapter 7](./07-deployment-view.md#hosting-status)).

| External actor / system | Responsibility | Exchange with our system |
| --- | --- | --- |
| Visitor | Select language/presentation and read the portfolio. | Control selections into the SPA; rendered content back to the visitor. |
| Prismic CMS | Own localized editorial content and page composition. | Home document fields and ordered slices returned on request. |
| Google Fonts | Supply the intended typography resources. | Requested DM Sans stylesheet and font resources. |
| CMS-referenced media | Supply images and hero video at editorially selected URLs. | Requested media resources; destinations vary with content. |

## 3.2 Technical context

Prismic and Google Fonts are external services; dictionaries are delivered application assets, not an independent translation service. Request arrows below identify resource dependencies or visitor actions, not runtime order; responses return over the same interfaces.

```mermaid
flowchart LR
    Visitor[Visitor]
    subgraph System[Portfolio application]
        App[React SPA in browser]
        LocaleFiles[Static translation JSON<br/>public/locales]
    end
    Prismic[Prismic CMS<br/>localized home document]
    Fonts[Google Fonts<br/>DM Sans]
    Media[CMS-referenced media]

    Visitor -->|language and theme controls| App
    App -->|fetch localized content| Prismic
    App -->|load interface strings| LocaleFiles
    App -->|load font stylesheet| Fonts
    App -->|load images and video| Media
```

| Peer | Interface | Owner | Direction | Protocol / format | Notes |
| --- | --- | --- | --- | --- | --- |
| Prismic CMS | Shared SDK `getSingle('home', { lang })` | Prismic service; editorial owner undocumented | SPA requests; CMS returns content | HTTPS / SDK JSON document | Direct browser access; no application proxy. |
| Static application assets | `/locales/<language>/translation.json` | Repository-maintained files; named owner undocumented | SPA requests; asset server responds | HTTP(S) / JSON | Local development uses HTTP; no production server exists. |
| Google Fonts | DM Sans CSS import | Google; project contact undocumented | Browser requests; service responds | HTTPS / CSS and fonts | [Global CSS](../src/index.css). |
| CMS-referenced media | CMS image/video URLs | Depends on content; owner undocumented | Browser requests; media host responds | URL-specified transport / images and video | [Header](../src/components/organisms/Header.tsx), [image section](../src/components/organisms/ContentWithImage.tsx). |

### 3.2.1 Interface: Prismic home document

**Purpose:** Retrieve the localized portfolio. **Direction/source of truth:** the browser initiates a read; Prismic owns the returned editorial content. **Link to spec:** [shared client](../src/config/prismic.ts), [query](../src/utils/prismic.utils.ts), and [document model](../src/types/prismic.types.ts); no repository-owned API specification is recorded.

Sanitized request-parameter example, not a captured payload:

```json
{ "type": "home", "lang": "ko-kr" }
```

Agreed SLA/SLO, quotas, and support windows are undocumented. The home hook has no application-level retry or rejection handler; initial failure leaves content and controls absent. SDK-internal retry behavior is not established by this review. No offline content fallback or manual recovery procedure is documented ([runtime](./06-runtime-view.md#content-and-media-alternatives)).

### 3.2.2 Interface: Static translations

**Purpose:** Supply interface labels separately from CMS content. **Direction/source of truth:** the browser backend loads repository-authored dictionaries. **Link to spec:** [i18next configuration](../src/config/i18n.ts) and [dictionaries](../public/locales/); no separate contract is recorded.

Example dictionary shape from the English asset:

```json
{ "dark-mode": "Dark mode" }
```

The HTTP backend's default load path is `/locales/<language>/translation.json`; no custom path is configured. Supported/fallback language order is `en`, `kr`, `jp`, `zh`. There is no custom load-error UI; backend-internal retry details and asset availability targets are undocumented.

### 3.2.3 Interface: Fonts and CMS media

**Purpose:** Supply typography and editorial media. **Direction/source of truth:** browser reads from Google Fonts and CMS-selected URLs. **Link to spec:** [CSS import](../src/index.css), [header](../src/components/organisms/Header.tsx), and [image renderer](../src/components/organisms/ContentWithImage.tsx); no project-owned media contract is recorded.

Availability targets, support ownership, and manual recovery are undocumented. CSS supplies a sans-serif fallback; video playback rejection has no application error state. Reduced motion pauses playback but does not prevent resource loading ([runtime](./06-runtime-view.md#content-and-media-alternatives)).
