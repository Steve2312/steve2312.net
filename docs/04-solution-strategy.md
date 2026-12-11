# 4. Solution Strategy

[Back to architecture index](./ARCHITECTURE.md)

The following approaches connect the [implemented capabilities](./01-introduction-and-goals.md) and [repository constraints](./02-architecture-constraints.md) to the system's shape. Consequences are visible in the implementation; historical selection rationale and alternatives are undocumented.

| Approach | Rationale and impact | Traceability |
| --- | --- | --- |
| Statically built, browser-rendered React SPA | Keeps presentation in the browser with no repository-owned backend. The browser depends directly on external content services; future hosting must support language-prefixed deep links ([chapter 7](./07-deployment-view.md)). | [Scope](./01-introduction-and-goals.md#11-requirements-overview), [external services](./03-context-and-scope.md#32-technical-context). |
| URL-driven language selection with separate UI and CMS localization | Supports shareable language-specific entry points while keeping interface labels separate from editorial content. Language changes reload the document; UI and CMS resources can fail independently ([chapter 6](./06-runtime-view.md)). | [Localized presentation](./01-introduction-and-goals.md#11-requirements-overview), [locale conventions](./02-architecture-constraints.md). |
| Typed slice composition and atomic design | Preserves CMS ordering while assigning presentation responsibilities to reusable components. New slice support requires model and dispatcher changes together ([chapter 5](./05-building-block-view.md)). | [CMS-controlled composition](./01-introduction-and-goals.md#11-requirements-overview), [model/organization constraints](./02-architecture-constraints.md). |
| Pre-React theme initialization and shared React context | Applies the initial palette before mounting and shares visitor selection across routes without another state-management library. Explicit preferences override system changes; unavailable storage limits persistence ([chapter 8](./08-cross-cutting-concepts.md#theme-selection)). | [Presentation selection](./01-introduction-and-goals.md#11-requirements-overview), [browser boundary](./03-context-and-scope.md). |

These are implementation-supported explanations, not recovered historical motivation. [Chapter 9](./09-architecture-decisions.md) records significant current choices without inventing decision history. Open strategy questions about future hosting and operational responsibilities remain visible in [chapter 11](./11-risks-and-technical-debt.md#open-questions); next steps and owners are undocumented.
