---
name: arc42
description: Write, review, migrate, or synchronize arc42 architecture documentation. Use for documentation-agent tasks, architecture changes under docs/, chapter-specific guidance, architecture decisions, quality scenarios, risks, and glossary maintenance.
---

# arc42 architecture documentation

## Purpose and sources

Maintain concise, evidence-based architecture documentation that describes the
implemented system. Use this skill for architecture documentation work, including
work performed by the documentation agent.

[Michael Hompus's practical arc42 series](https://blog.hompus.nl/2026/02/01/arc42-practical-series/)
is mandatory guidance for chapter structure, writing, and maintenance. The
[chapter guide](./references/chapter-guide.md) records the twelve Markdown
skeleton contracts in original wording and links to their source articles.
Read the guide and the corresponding original article for every affected
chapter, and the maintenance article for architecture synchronization work.
Follow the source skeleton's heading hierarchy, order, tables, and repeated
sections; use alternatives or omit optional elements only where the source
permits it. The guide is not a substitute for source consultation.

These sources govern documentation structure, not facts about this repository.
Populate the structure with evidenced project content, not copied article prose,
sample diagrams, example systems, stakeholders, numerical targets, or
infrastructure. If a source cannot be consulted, report the blocker rather than
guessing its structure or claiming compliance. Surface conflicts with repository
instructions; do not silently choose one or weaken the mandatory guidance.

## Workflow

1. Establish scope from the request and implementation report. Read
   [repository instructions](../../copilot-instructions.md),
   [the architecture index](../../../docs/ARCHITECTURE.md), the affected chapters,
   and the relevant implementation. Inspect worktree and staged changes with
   read-only Git commands; read relevant untracked files directly. Preserve
   unrelated changes. Ask for clarification if the intended scope remains unclear.
2. Record the evidence behind affected claims: source paths, manifest declarations,
   lockfile resolutions, runtime behavior, and validation results. Separate observed
   implementation from requirements, historical rationale, and proposals.
3. Consult the required sources and use the chapter guide to map the change across
   related chapters. For example, a new external dependency can affect context,
   building blocks, runtime,
   deployment/configuration, decisions, quality, and risks. Update only chapters
   whose descriptions become inaccurate or incomplete, or whose structure is
   noncompliant within the requested review scope. For a full architecture review
   or migration, check all twelve skeletons.
4. Make the smallest coherent documentation update. Replace obsolete descriptions
   rather than appending contradictions. Update prose, tables, diagrams, and
   cross-references together. Align affected chapters with their mandatory
   skeletons, preserving substantive content under the appropriate headings.
   Explain no-update outcomes instead of creating artificial changes.
5. Verify the documentation using the checks below. Documentation-only work does
   not require application builds or lint. Run existing documentation checks when
   available; do not install tooling merely to check Markdown.
6. Report scope and source articles reviewed, chapters updated or a justified
   no-update result, skeleton compliance, explicit adaptations or deviations,
   validation actually performed, and unresolved blockers. An unexplained
   structural deviation is not a compliant result. Do not claim full
   synchronization or successful agent integration without evidence.

## Repository structure

Keep [docs/ARCHITECTURE.md](../../../docs/ARCHITECTURE.md) as an overview and ordered
index, not a second copy of the architecture. Retain the existing filenames:

| Chapter | File under `docs/` |
| --- | --- |
| 1. Introduction and Goals | `01-introduction-and-goals.md` |
| 2. Architecture Constraints | `02-architecture-constraints.md` |
| 3. Context and Scope | `03-context-and-scope.md` |
| 4. Solution Strategy | `04-solution-strategy.md` |
| 5. Building Block View | `05-building-block-view.md` |
| 6. Runtime View | `06-runtime-view.md` |
| 7. Deployment View | `07-deployment-view.md` |
| 8. Cross-cutting Concepts | `08-cross-cutting-concepts.md` |
| 9. Architecture Decisions | `09-architecture-decisions.md` |
| 10. Quality Requirements | `10-quality-requirements.md` |
| 11. Risks and Technical Debt | `11-risks-and-technical-debt.md` |
| 12. Glossary | `12-glossary.md` |

Each chapter has a numbered top-level heading and a relative link back to the
index. Adapt the source skeleton's chapter heading to `#` and lower its
subordinate headings by one level consistently. Keep the repository's chapter
titles and filenames; chapter 8 therefore remains "Cross-cutting Concepts".
These are repository-specific formatting adaptations, not permission to change
the skeleton's section order or fields. Preserve useful Mermaid diagrams in the
corresponding skeleton positions; the series permits maintained diagram formats
other than its example PlantUML.

If architecture documentation is still a single file, move its substantive
content into these twelve chapter files. Preserve implementation/build details
and agent-assisted development topics, repair incoming links and anchors, and
remove the superseded document only after verifying content preservation. Do not
reorganize a skeleton-compliant structure or maintain duplicate content.
Existing noncompliant subdivisions do not override the mandatory skeleton:
map their content into it and repair incoming links and anchors when changed.

## Writing rules

- Document only evidenced requirements, constraints, behavior, and decisions.
  Mark missing owners, rationale, decision dates, quality targets, and operational
  details as undocumented in the required structure. For a required section with
  no applicable content, retain the heading and explain the absence; for an empty
  required table, retain its columns and explain why there are no entries.
  Never invent facts to fill a table or meet a suggested chapter size.
- Separate what the system currently does from what it should guarantee.
  A build, lint result, or implemented accessibility feature is not proof of
  availability, performance, or accessibility conformance.
- Keep constraints distinct from choices; static responsibilities distinct from
  interaction sequences; runtime behavior distinct from infrastructure placement;
  reusable practices distinct from decision rationale.
- Link to authoritative code, contracts, configuration, and other chapters rather
  than duplicating their contents. Preserve exact identifiers and use the same
  component names in prose and diagrams.
- Keep accepted historical ADRs intact when decisions change; mark them
  superseded and link to a replacement. Do not invent ADRs or decision history from
  the presence of a dependency alone.
- Never publish credentials, secret values, sensitive payloads, or exploit details.
  Refer to secret names or an appropriate private record when necessary.
- Apply the [maintenance guidance](./references/chapter-guide.md#keeping-the-document-current):
  review connected chapters with architectural changes, record significant
  decisions and their known rationale, and preserve decision history. Verify
  discoverability and documented ownership; flag missing review arrangements
  rather than claiming a publishing pipeline or review cadence already exists.

## Project-specific checks

- The application is a browser-rendered React SPA using Prismic directly, not an
  application backend or database.
- Preserve UI identifiers `en`, `kr`, `jp`, and `zh`, and distinguish them from
  Prismic locales `en-us`, `ko-kr`, `ja-jp`, and `zh-cn`.
- Verify theme initialization, shared state, persistence, system preference, and
  failure behavior against the implementation when affected.
- Keep declared dependency ranges separate from exact lockfile versions. Verify
  compiler aliases and commands rather than assuming bare `tsc` selects the
  intended compiler.
- Do not infer active hosting or CI/CD from the deprecated Docker, Nginx, Helm,
  or workflow assets. Describe the documented absence of active hosting honestly.
- Workspace agents and this skill support development, not the browser runtime.
  Skill availability alone is not proof that an agent loaded or invoked it.

## Validation checklist

- All twelve separate chapter files exist, have numbered top-level headings, and
  appear once in the index in arc42 order.
- Every chapter in scope matches its source-verified skeleton: heading levels
  and order, table columns, repeated records, diagram positions, and required
  cross-references. Check source-permitted optionality, documented repository
  adaptations, and explicit missing-information statements. Check all twelve
  during full reviews or migrations.
- The relevant original articles were consulted, including their writing and
  done-when checks; the maintenance article was consulted for synchronization.
  Report unavailable sources or conflicts as blockers. Do not treat a local
  guide check alone as proof of series compliance.
- Relative file, directory, back, cross-chapter, and anchor links resolve,
  including any incoming links changed by a migration.
- New or changed claims, paths, commands, language identifiers, and diagram
  relationships match inspected evidence.
- Markdown tables remain well formed; fenced blocks are balanced; Mermaid names
  and arrow meanings match the corresponding prose.
- Content is preserved during migration, with no duplicate architecture document
  or lost substantive topic.
- Check whitespace, including newly created files that ordinary Git diffs omit.
  Report checks performed and any limitations; do not claim a Mermaid render,
  external-link check, or runtime validation unless it actually ran.
