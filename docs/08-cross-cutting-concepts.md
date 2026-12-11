# 8. Cross-cutting Concepts

[Back to architecture index](./ARCHITECTURE.md)

Shared themes, localization, and evidence-based agent-assisted development keep behavior consistent across routes and components. These concepts describe reusable practices, not historical decision rationale.

<a id="theme-selection"></a>

## 8.1 Theme selection

The entire application uses neutral white/black light and dark palettes through semantic Tailwind color utilities. `paper`, `paper-raised`, `ink`, `ink-muted`, `divider`, and `accent` resolve CSS variables for the active root `data-theme`; the red accent has a mode-specific shade. The root CSS `color-scheme` also matches the active theme. These tokens alone do not establish measured contrast conformance.

### Rules

- Consume `useTheme` beneath `ThemeProvider`; do not create route-local theme stores.
- Use semantic palette utilities for themed presentation, and keep explicit preference precedence over system changes.
- Keep new theme-control text localized in all four dictionaries; preserve document-local switching when persistence fails.

### Implementation

An inline script in the [document head](../index.html) selects the theme before React, translations, or CMS content load. Global CSS loads through a render-blocking stylesheet link in the head so the selected palette is available before React mounts. A saved `light` or `dark` value in the `theme` localStorage key takes precedence. Without an explicit selection, the system preference determines the initial theme, and [ThemeProvider](../src/components/ThemeProvider.tsx) tracks live system changes. Automatically resolved system themes are not saved.

`ThemeProvider` wraps Suspense and `App`, exposes `theme` and `toggleTheme` through [ThemeContext](../src/components/hooks/useTheme.ts), and updates the root theme in a layout effect. `useTheme` throws if called outside the provider. System preference subscriptions are cleaned up and are active only while storage is available and no explicit preference exists.

The navigation contains a keyboard-accessible, localized sun/moon toggle beside the language selector. Its pressed state indicates dark mode, and its title describes the next action. Toggling creates an explicit preference that takes precedence over subsequent system changes and persists across visits and language-switch document reloads. The `dark-mode`, `switch-to-light-mode`, and `switch-to-dark-mode` keys are present in all four [translation dictionaries](../public/locales/).

If storage cannot be read, initialization defaults to dark mode and switching remains available for the current document without saving. If a write fails, the new selection remains active without further save attempts for that document. Storage failures produce console diagnostics, not visitor-facing errors. Invalid saved values are ignored with a diagnostic and treated as no explicit preference. The test placeholder inherits the global palette without adding navigation.

### Configuration

Browser preference and bootstrap settings are mapped in [chapter 7](./07-deployment-view.md#722-browser-application). There is no reset-to-system control or cross-tab storage synchronization.

### Where it shows up

[Runtime 6.4](./06-runtime-view.md#theme-changes-and-persistence-failures), [theme building blocks](./05-building-block-view.md#building-blocks-level-1), and [quality checks](./10-quality-requirements.md#102-quality-scenarios). [Chapter 9](./09-architecture-decisions.md) records the observed choice; no theme ADR or historical alternatives are supplied.

<a id="routes-and-localization"></a>

## 8.2 Routes and localization

Route language, interface labels, and CMS content are separate mechanisms. Keeping their identifiers and responsibilities distinct supports consistent language-specific entry points.

### Rules

- Preserve `en`, `kr`, `jp`, and `zh` for routes and dictionaries; apply the existing utility mapping for CMS locales.
- Use translated UI keys and update all four dictionaries when adding labels.
- Preserve `reloadDocument` for language switching rather than changing i18next state independently of the route.

### Implementation

- Supported UI identifiers are `en`, `kr`, `jp`, and `zh`; route and translation identifiers intentionally retain `kr` and `jp`.
- [i18next](../src/config/i18n.ts) detects the language from the first URL path segment and uses the configured language list as supported languages and fallbacks.
- `/` redirects to `/<active-language>`. Each language has a home route and a `/<language>/test` placeholder route. Unmatched URLs render the localized 404 message.
- Language switching uses language-prefixed links with `reloadDocument`; navigating to another language reloads the document so path-based detection initializes the application in the new language.
- The [language selector](../src/components/molecules/LanguageSwitcher.tsx) mounts its link list only while open, exposes expanded/control attributes, and closes on an outside pointer press or focus leaving the selector. Escape closes it and returns focus to the toggle.
- UI strings come from JSON dictionaries via the i18next HTTP backend. Portfolio content is separately localized by Prismic.
- The [UI-to-CMS locale mapping](../src/utils/prismic.utils.ts) is `en` → `en-us`, `kr` → `ko-kr`, `jp` → `ja-jp`, and `zh` → `zh-cn`. Unknown UI language values fall back to `en-us`.

### Configuration

[Chapter 7](./07-deployment-view.md#722-browser-application) maps supported/fallback languages, detector settings, dictionary paths, and CMS locale selection.

### Where it shows up

[Runtime 6.2](./06-runtime-view.md#content-and-data-flow), [6.3](./06-runtime-view.md#language-navigation), [routing and localization blocks](./05-building-block-view.md#building-blocks-level-1), and [quality checks](./10-quality-requirements.md#102-quality-scenarios). The observed choices are in [chapter 9](./09-architecture-decisions.md); no localization ADR is supplied.

<a id="agent-assisted-development"></a>

## 8.3 Agent-assisted development

Workspace assistance is a development practice, not application behavior. Specifications, implementation reports, and documentation reviews have separate responsibilities.

### Rules

- Verify architectural claims against source, manifests, and actual check results; skill availability or an agent's report is not proof of execution.
- Review connected chapters for significant changes, preserve decision history, and surface conflicts rather than silently choosing between instructions and implementation.
- Keep one discoverable architecture index and twelve separate chapters; do not add duplicate architecture content.

### Implementation

Workspace agents are defined in [.github/agents/](../.github/agents/). They support development and are not part of the browser runtime. HeroUI guidance in an agent definition is not evidence of a runtime dependency; the current application uses its existing components and Tailwind utilities, and neither HeroUI package is declared in [package.json](../package.json).

The workspace [arc42 skill](../.github/skills/arc42/SKILL.md) requires evidence-first documentation, the twelve-chapter structure, source consultation, and validation. Its [chapter guide](../.github/skills/arc42/references/chapter-guide.md) records skeleton contracts from Michael Hompus's practical arc42 series, but does not substitute for the original articles. Every affected chapter must follow its source skeleton, including required headings/tables and permitted alternatives; full reviews check all twelve. The maintenance article is required for synchronization. Unknown requirements, rationale, or ownership stay explicit, and unavailable sources are blockers. Sources guide writing; they do not supply this project's stakeholders, targets, or infrastructure. Availability does not establish that an agent has loaded the skill; the documentation agent definition does not currently explicitly require it.

- [design](../.github/agents/design.agent.md) inspects requested components and returns an implementation-ready redesign specification without editing files.
- [developer](../.github/agents/developer.agent.md) implements the request or supplied specification and reports application validation results. It prefers HeroUI for suitable new or redesigned interactive UI, with dependency and version verification before any first-use installation.
- [documentation](../.github/agents/documentation.agent.md) verifies implemented changes against the source and maintains twelve separate arc42 section files under `docs/`, with [ARCHITECTURE.md](./ARCHITECTURE.md) serving only as an overview and ordered index. It preserves substantive content when migrating a single architecture document, updates affected prose, tables, diagrams, and repository references, and avoids duplicate architecture content. When the documented architecture remains accurate and no migration is needed, it reports a justified no-update result.
- [orchestrator](../.github/agents/orchestrator.agent.md) selects the smallest workflow appropriate to the task. Design is used only when needed; required design precedes implementation, and architecture synchronization follows implementation when architecture is affected. It passes the complete applicable specification to the implementer and the implementation report and explicit changed-file scope to documentation. Documentation-only requests go directly to the suitable specialist. Completion requires the necessary validation and documentation synchronization or a justified no-update result, with unresolved blockers reported.

### Verification

Documentation review checks the twelve-chapter index, source-verified skeletons and writing/done-when guidance, relative links and anchors, evidence, tables, fences, and whitespace, including untracked files. It reports source consultation, repository adaptations, checks actually performed, and blockers. Documentation-only work does not require application builds or lint.

The [maintenance guidance](https://blog.hompus.nl/2026/02/25/arc42-after-the-12-chapters/) recommends builder ownership, updates with architectural changes, chapters 1-4 drift review quarterly or after major releases, and an annual full review. These are recommendations, not an adopted project cadence or operations handoff. No repository README exists to link the index, and no documentation publishing/check script or named owner is documented.

### Where it shows up

[Workspace agents](../.github/agents/), the [architecture index](./ARCHITECTURE.md), [development validation](./07-deployment-view.md#runtime-and-build), and [open maintenance questions](./11-risks-and-technical-debt.md#open-questions). Agents have no browser runtime scenario. No ADR records their introduction.

The skill requires alignment of noncompliant chapter subdivisions, while the documentation agent says to reorganize only for a single-document migration. This review retains every existing chapter file and substantive topic but aligns headings/tables under the explicitly requested skill. That instruction tension remains unresolved in the agent definition; it is not evidence of automatic skill integration. The developer agent's CSS-entry guidance also still describes importing styles from the entry point, whereas this implementation loads them from the document head.
