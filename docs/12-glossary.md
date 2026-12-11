# 12. Glossary

[Back to architecture index](./ARCHITECTURE.md)

These terms cover recurring portfolio, architecture, and development vocabulary. UI identifiers and CMS locales are intentionally distinct; no separate domain-language translation glossary is evidenced.

## Terms and Abbreviations

- **ADR (Architecture Decision Record):** a record of a significant choice, context, consequences, and considered options. No historical ADRs are supplied ([chapter 9](./09-architecture-decisions.md)).
- **arc42 skill:** workspace documentation guidance requiring original sources and chapter checks, not a runtime component or evidence of completed validation ([concept](./08-cross-cutting-concepts.md#agent-assisted-development)).
- **Atomic design:** organization into atoms (primitives), molecules (compositions), and organisms (page sections) ([building blocks](./05-building-block-view.md)).
- **CI/CD (Continuous Integration / Continuous Delivery or Deployment):** automated integration and delivery practices; this repository has no active CI/CD process ([deployment](./07-deployment-view.md#hosting-status)).
- **CMS (Content Management System):** Prismic supplies localized editorial content directly to the browser ([context](./03-context-and-scope.md)).
- **Home document:** Prismic singleton of type `home` containing portfolio content ([model](../src/types/prismic.types.ts)).
- **Prismic locale:** CMS locale mapped from a UI language: `en-us`, `ko-kr`, `ja-jp`, or `zh-cn` ([mapping](./08-cross-cutting-concepts.md#routes-and-localization)).
- **SLA/SLO (Service-Level Agreement / Service-Level Objective):** agreed service commitments or targets; none are documented for these interfaces ([context](./03-context-and-scope.md#321-interface-prismic-home-document)).
- **Slice zone:** ordered CMS body content dispatched by `slice_type` to presentation components ([runtime](./06-runtime-view.md#content-and-data-flow)).
- **SPA (Single-Page Application):** application rendered by React in the visitor's browser.
- **SWC (Speedy Web Compiler):** the compiler used through Vite's React SWC plugin for source transforms ([tooling](./07-deployment-view.md#runtime-and-build)).
- **Theme preference:** explicit `light` or `dark` selection, persisted under localStorage key `theme` when available; distinct from an automatically resolved system theme ([concept](./08-cross-cutting-concepts.md#theme-selection)).
- **UI (User Interface) language:** URL and dictionary identifier `en`, `kr`, `jp`, or `zh`, not the corresponding CMS locale.
- **Workspace agent:** development assistant defined under [.github/agents/](../.github/agents/), outside the application runtime.
