# 1. Introduction and Goals

[Back to architecture index](./ARCHITECTURE.md)

`steve2312.net` is a multilingual portfolio single-page application. It presents localized portfolio content with CMS-controlled page composition and visitor-selectable light/dark themes. An application server and database are outside this repository's scope.

## 1.1 Requirements overview

The implemented capabilities are:

- Read localized portfolio content in `en`, `kr`, `jp`, or `zh`.
- Present CMS-controlled content and page composition.
- Select a light/dark presentation mode.

These capabilities are not a formal requirements catalogue or evidence of user research. Original motivation beyond presenting a personal portfolio is undocumented.

Explicit non-goals: an application backend and database are outside the repository's scope. Active hosting and a release process are absent, not implied requirements.

## 1.2 Quality goals

Prioritized quality goals and agreed acceptance criteria are undocumented. The following observed concerns link to [chapter 10](./10-quality-requirements.md#102-quality-scenarios), which distinguishes verification methods from passing results.

| Priority | Quality | Scenario (short) | Acceptance criteria |
| --- | --- | --- | --- |
| Undocumented | Localized usability | Read the portfolio and use navigation in each supported language. | Agreed criteria undocumented; see chapter 10's localization checks. |
| Undocumented | Presentation adaptability | Select a theme and use keyboard/reduced-motion preferences. | Conformance targets undocumented; see chapter 10's interaction checks. |
| Undocumented | Maintainability | Change typed components while preserving existing behavior. | Repository requires build and zero-warning lint; no broader agreed target is recorded. |

## 1.3 Stakeholders

Visitors are evidenced by language/theme controls; maintainers are addressed by the [repository development instructions](../.github/copilot-instructions.md). Named stakeholders and formally agreed expectations are undocumented.

| Stakeholder | Expectations |
| --- | --- |
| Portfolio visitor | Implemented support for reading localized content and selecting presentation mode; research-backed expectations undocumented. |
| Repository maintainer | Follow development conventions and verify architectural changes; named ownership undocumented. |

Implementation structure and external interfaces belong to [chapters 5](./05-building-block-view.md) and [3](./03-context-and-scope.md).
