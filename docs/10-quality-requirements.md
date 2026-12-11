# 10. Quality Requirements

[Back to architecture index](./ARCHITECTURE.md)

Formal quality scenarios, numerical thresholds, and accessibility conformance targets are not documented for the application. The implementation provides the following quality-related behavior; design-agent acceptance targets are development guidance, not evidence of achieved conformance.

## 10.1 Quality requirements overview

The following quality areas use a simple project-specific grouping, not a claim of ISO/IEC 25010 certification. They trace to the observed concerns in [chapter 1](./01-introduction-and-goals.md#12-quality-goals); formal priorities and optional/nice-to-have designations are undocumented.

- **Localized usability:** interface labels and CMS content are localized independently.
- **Interaction and presentation adaptability:** keyboard, motion, responsive presentation, and theme selection have implemented mechanisms, not measured conformance.
- **Reliability:** document-local theme switching survives storage failures; external-content recovery is incomplete.
- **Maintainability:** strict checking and declared build/lint commands support development feedback.

Global styles provide visible keyboard-focus outlines and reduce transition and animation durations when reduced motion is requested. The [header](../src/components/organisms/Header.tsx) presents text beside a decorative, muted looping video on large screens and stacks them on smaller screens. Reduced-motion preference disables initial autoplay; live preference changes pause or resume playback.

Navigation controls support keyboard interaction and localized theme labels, and the home and 404 pages use `main` landmarks. Theme storage failures retain document-local switching ([section 8](./08-cross-cutting-concepts.md#theme-selection)). Type checking and zero-warning linting provide development checks ([section 7](./07-deployment-view.md#runtime-and-build)), not evidence of a completed test suite.

<a id="verification-of-observed-behavior"></a>

## 10.2 Quality scenarios

These methods make the mechanisms reviewable; they are not agreed quality scenarios or recorded passing results. The capability links refer to [section 1](./01-introduction-and-goals.md). Formal priorities and availability, performance, and accessibility guarantees remain undocumented.

| Scenario | Stimulus | Response | Metric/Target |
| --- | --- | --- | --- |
| Localized portfolio presentation | Open `/en`, `/kr`, `/jp`, `/zh` with network access; select another language. | URL, UI strings, and CMS locale/content follow selected language with a document reload ([runtime](./06-runtime-view.md#language-navigation), [concept](./08-cross-cutting-concepts.md#routes-and-localization)). | Agreed target undocumented. Verify all four routes and locale/content matches; check network failures separately. No load-latency result recorded. |
| Visitor-selectable theme | Load without a saved preference, change system theme, then toggle and reload; separately deny storage. | System theme applies before explicit selection; toggle updates root state and attempts persistence; failure warns and retains document-local switching ([runtime](./06-runtime-view.md#theme-changes-and-persistence-failures), [concept](./08-cross-cutting-concepts.md#theme-selection)). | Agreed target undocumented. Inspect `data-theme`, palette, pressed state, saved value, diagnostics, and reload behavior. No passing browser result recorded. |
| Keyboard and motion behavior | Use Tab/Escape in navigation; request reduced motion before load and during playback. | Visible focus, selector dismissal/focus restoration, localized names, and paused video ([selector](../src/components/molecules/LanguageSwitcher.tsx), [media runtime](./06-runtime-view.md#content-and-media-alternatives)). | Conformance target undocumented. Verify interaction and live playback; no accessibility result recorded. |
| Maintainability | Run declared application checks after code changes with pinned Node. | Build completes both TypeScript checks and Vite output; lint checks source ([commands](./07-deployment-view.md#runtime-and-build)). | Repository requires successful build and lint with zero warnings; this documentation review did not run them. These do not establish browser or service availability. |

Design-agent contrast and touch-target criteria remain development guidance. A contrast audit, responsive/zoom checks, and representative browser interaction checks are needed before reporting their achievement.
