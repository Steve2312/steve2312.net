# 11. Risks and Technical Debt

[Back to architecture index](./ARCHITECTURE.md)

The following risks and existing limitations can affect content availability, maintainability, or architectural review. Implemented responses are distinguished from missing mitigation decisions; no likelihood ratings, assigned owners, or agreed next actions are recorded unless noted.

<a id="risks"></a>

| Risk / debt item | Why it matters | Mitigation / decision |
| --- | --- | --- |
| Risk: Prismic or CMS media access fails | Portfolio content or media may be unavailable. | Initial CMS rejection has no visitor-facing recovery; playback errors have no state ([runtime](./06-runtime-view.md#content-and-media-alternatives)). Additional mitigation, next action, and owner undocumented. |
| Risk: static dictionaries or external fonts fail | Labels or intended typography may be unavailable independently of CMS content. | No custom translation-error UI/offline behavior; CSS has a sans-serif fallback ([context](./03-context-and-scope.md)). Additional mitigation, next action, and owner undocumented. |
| Risk: theme storage is denied | Explicit selection may not survive a reload. | Diagnostics and document-local switching are implemented, not a persistence guarantee ([concept](./08-cross-cutting-concepts.md#theme-selection)). Further action and owner undocumented. |
| Risk: bare `tsc` selects the compatibility executable | A maintainer may check with TypeScript 6 rather than TypeScript 7. | Declared scripts explicitly launch the compiler alias ([commands](./07-deployment-view.md#runtime-and-build)). Further action and owner undocumented. |
| Existing limitation: home loading/errors and unknown slices | Initial content/controls remain absent until fetch completion; rejected fetches and omitted slice identifiers have no visitor-facing diagnostic. | No rejection handler or visible initial loader is present; no evidence shows intentional compromise ([runtime](./06-runtime-view.md)). Response decision, next action, and owner undocumented. |
| Existing limitation: no automated test or documentation-check script | Build/lint do not cover browser interaction or documentation drift. | Manual [quality checks](./10-quality-requirements.md#verification-of-observed-behavior) and skill validation are prescribed, not an automated suite. Tooling decision, next action, and owner undocumented. |
| Risk: deprecated deployment assets look active | Maintainers may infer hosting/CI/CD that does not exist. | [Hosting documentation](./07-deployment-view.md#hosting-status) marks the assets deprecated. Cleanup decision, next action, and owner undocumented. |
| Risk: agent instructions and skill requirements diverge | Future reviews may skip mandatory source consultation, preserve noncompliant skeletons, or use obsolete CSS-entry assumptions. | [Agent concept](./08-cross-cutting-concepts.md#agent-assisted-development) identifies the tension; skill availability does not prove invocation. Agent-definition alignment, next action, and owner remain unresolved. |

<a id="existing-limitations-and-technical-debt-candidates"></a>

No deliberate shortcut justification or revisit condition is documented, so existing limitations above are not labeled intentional technical debt. Likelihoods, escalation triggers, and a risk-review cadence are undocumented. No supplied resolved items require closure; future resolutions should retain their reason rather than silently delete history.

## Open questions

Active hosting and a release process are absent. Future infrastructure, operational ownership, monitoring/recovery procedures, documentation ownership/review cadence, and formal quality targets are undocumented. No implementation plan or tracking record is supplied for these gaps.

The repository has no README linking to the architecture index and no publishing pipeline. The [skill's maintenance guidance](./08-cross-cutting-concepts.md#agent-assisted-development) recommends discoverability, builder ownership, and periodic drift review, but adoption, owners, and next steps remain undocumented. Significant choices also lack ADR history and considered options ([chapter 9](./09-architecture-decisions.md)). These open questions are not implemented mitigation plans.
