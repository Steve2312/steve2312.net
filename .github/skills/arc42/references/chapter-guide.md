# arc42 chapter writing guide

This guide records mandatory structural contracts and condensed writing checks
from
[Michael Hompus's practical series](https://blog.hompus.nl/2026/02/01/arc42-practical-series/),
with all twelve chapter skeletons and the maintenance article reviewed on
2026-12-11. The contracts below use original wording, not copied templates.
Consult each affected chapter's original article, including its writing and
done-when checks. The series is mandatory, not optional inspiration; this guide
does not replace it. Its example system is not evidence about this repository.

## Applying the mandatory skeletons

- Preserve each skeleton's heading hierarchy, section order, table fields, and
  repeatable blocks. The contracts describe headings in the project's format:
  `#` for the chapter, `##` for its sections, and deeper levels as indicated.
  Keep existing chapter titles, filenames, and index backlinks. These formatting
  adaptations do not change the underlying structure.
- Keep required headings even when evidence is missing or content is inapplicable;
  explain that state explicitly. Retain required table columns and explain empty
  tables without inventing rows. Suggested chapter sizes and example counts do
  not justify fabricated stakeholders, targets, history, or infrastructure.
- Optional means explicitly optional in the source. Use source-permitted format
  alternatives, not an arbitrary substitute for the skeleton. Identify necessary
  repository adaptations and any unresolved departures in the review report.
- Use maintained Mermaid diagrams in the skeleton's diagram positions instead
  of copying PlantUML examples; the series allows other diagram formats. Where
  it permits a table instead of a diagram, retain the required information.
- Preserve substantive existing content within the matching sections. Put
  supplementary detail after the required structure or within its appropriate
  section; do not replace the skeleton with unrelated subdivisions. Repair links
  and anchors when reorganizing affected chapters.
- If a source is unavailable or conflicts with repository instructions, surface
  the blocker. Do not guess, silently relax requirements, or claim compliance.

## 1. Introduction and Goals

[Source article](https://blog.hompus.nl/2026/02/02/arc42-chapter-1-introduction-and-goals/)

### Mandatory skeleton

- Open with a short account of the problem, intended system, and motivation.
- `## 1.1 Requirements overview`: important requirements followed by explicit
  non-goals.
- `## 1.2 Quality goals`: a table with priority, quality, short scenario, and
  acceptance-criteria columns, in that order. Link detailed scenarios to chapter 10;
  mark unagreed priorities or criteria as undocumented.
- `## 1.3 Stakeholders`: a table pairing each stakeholder with expectations.

### Writing checks

- Establish the problem, intended value, principal capabilities, and boundaries
  such as explicit non-goals.
- Identify evidenced stakeholders and their concerns. Summarize the quality goals
  that matter to architectural trade-offs; put detailed validation scenarios in
  chapter 10.
- Prefer a short introduction and a few prioritized requirements over a complete
  requirements catalogue. Link to a catalogue if one exists.
- Leave component structure, protocols, deployment topology, and technology
  rationale to later chapters.

Review question: Can a reader explain why the system exists and whose needs it
serves without first understanding its implementation?

## 2. Architecture Constraints

[Source article](https://blog.hompus.nl/2026/02/03/arc42-chapter-2-architecture-constraints/)

### Mandatory skeleton

- Open with a brief explanation of the limits on architectural freedom.
- Use a constraint table with columns for constraint, type, rationale, design
  impact, and reference, in that order. Types distinguish organizational,
  technical, convention, and other evidenced constraints.
- Follow with notes on applicable exceptions and links to standards, policies,
  or owners. Link an exception decision to its ADR when recorded.
- The source has no required numbered subsections here; extra dependency detail
  must not replace the constraint table.

### Writing checks

- Capture externally imposed limits and repository-required conventions:
  organizational, technical, integration, or compliance-related.
- For each meaningful constraint, explain its source, rationale when known, and
  practical consequence for the design.
- Link to authoritative policies rather than copying them. Distinguish a required
  stack from a stack that merely happens to be implemented.
- Put negotiable choices in chapters 4 and 9, not here. Do not turn preferences
  into obligations.

Review question: Does each constraint explain what freedom is restricted and
where that restriction comes from?

## 3. Context and Scope

[Source article](https://blog.hompus.nl/2026/02/04/arc42-chapter-3-context-and-scope/)

### Mandatory skeleton

- `## 3.1 Business context`: explain the external parties and exchanges, with a
  context diagram or table. The skeleton's actor table records external actor
  or system, responsibility, and exchange with this system.
- `## 3.2 Technical context`: explain integration boundaries, with a diagram or
  table. Record peer, interface, owner, direction, protocol/format, and notes.
- Repeat `### 3.2.n Interface: <name>` for significant interfaces, recording
  purpose, direction/source of truth, and specification link or its absence.
- Include small sanitized exchange examples for important integrations as the
  article recommends; do not copy its sample payloads.
- The optional expectations table records SLA/SLO, failure behavior,
  retry/idempotency, and fallback/manual procedure. Critical interface
  expectations must be described or explicitly marked unknown.

### Writing checks

- Draw a clear system boundary and identify actual external actors and systems.
  Explain both the business interaction and the technical interface where useful.
- Label exchange direction, purpose, relevant data, and evidenced protocol.
  Distinguish an external service from assets bundled with the application.
- Use a diagram or compact interface table. Link to contracts; include a small,
  sanitized data-shape example only when it clarifies an important interface.
- Keep internal decomposition in chapter 5, interaction ordering in chapter 6,
  and infrastructure placement in chapter 7.

Review question: Can readers identify every important boundary crossing without
mistaking internal modules for neighboring systems?

## 4. Solution Strategy

[Source article](https://blog.hompus.nl/2026/02/09/arc42-chapter-4-solution-strategy/)

### Mandatory skeleton

- Open with a concise explanation of the overall approach and its rationale.
- Present named strategy items with rationale, impact, and traceability to
  goals, constraints, or context. The source expressly permits prose, sub-bullets,
  or a table; do not impose a technology-inventory table instead.
- Optional `## Open strategy questions`: each entry identifies the question,
  significance, and next step/owner, with missing ownership stated explicitly.
  Questions may instead be made visible in chapter 11.

### Writing checks

- Summarize the few approaches that shape the system, with rationale,
  consequences, and links to the goals, constraints, or context they address.
- Explain structural, integration, data, and operational approaches only where
  they apply. A technology inventory alone does not explain the strategy.
- Link to chapter 9 for detailed decision records rather than repeating them.
  Mark unknown historical rationale as unknown.
- Keep implementation detail and per-environment configuration out of the
  strategy. Clearly label unresolved questions if they are in scope.

Review question: Does the strategy explain the connection between the system's
drivers and its main architectural shape?

## 5. Building Block View

[Source article](https://blog.hompus.nl/2026/02/10/arc42-chapter-5-building-block-view/)

### Mandatory skeleton

- `## 5.1 Level 1: White-box overall system`: explain the decomposition and show
  the system boundary, major blocks, and chapter 3 neighbors in a diagram.
  Explain how boxes, dependencies, and labels should be read.
- `### Building blocks (level 1)`: table columns are building block,
  responsibility, dependencies, and notes.
- Optional `### External interfaces`: peer, interface, direction,
  protocol/format, and documentation location.
- Optional `### Internal interfaces`: participating blocks, interface,
  purpose, and notes.
- Optional `## 5.2 Level 2: <Building block>`: a white-box diagram and explanation
  of a complex or risky block. Optional `## 5.3 Level 3: <deeper zoom>` adds detail
  only when stakeholders need it, with source or generated-documentation links.

### Writing checks

- Start with a coarse decomposition. Expand only blocks whose internal structure
  matters to understanding responsibilities or boundaries.
- For each relevant block, state its responsibility, main dependencies, and
  provided or required interfaces. Link to source locations where useful.
- Use consistent abstraction levels in diagrams and tables. Capture ownership
  boundaries only when evidenced.
- Do not replace the view with an exhaustive file listing. Keep runtime order,
  infrastructure nodes, and full interface specifications elsewhere.

Review question: Can a maintainer locate the responsibility that must change
without reading a call-by-call execution narrative?

## 6. Runtime View

[Source article](https://blog.hompus.nl/2026/02/11/arc42-chapter-6-runtime-view/)

### Mandatory skeleton

- Repeat `## 6.n <Scenario name>` with an introduction explaining what happens,
  its significance, and the completion outcome.
- Show the collaboration in a sequence diagram or another suitable maintained
  flow diagram using participants from chapters 3 and 5.
- Intention, trigger, participants, and notes are optional labeled prompts in
  the source, not mandatory boilerplate fields.
- Exceptions and alternatives are an optional block in the skeleton, but the
  writing checks require important failure paths where they matter. Explain
  absent recovery honestly instead of manufacturing retries or fallbacks.
- Add a linked scenario index when the number of scenarios impairs navigation.

### Writing checks

- Select scenarios that explain significant interactions, state changes,
  integrations, or quality-related behavior.
- Describe the trigger, participating blocks, relevant sequence, and observable
  outcome. Match participant names to chapters 3 and 5.
- Include important alternative and failure paths: initialization failures,
  unavailable content, persistence errors, or degraded behavior when applicable.
  Document missing recovery honestly; do not imply retries or fallbacks exist.
- Use sequence diagrams or concise steps where they add clarity, without tracing
  every unimportant internal call.

Review question: Do the documented scenarios explain both the successful path
and the important ways the implementation can fail?

## 7. Deployment View

[Source article](https://blog.hompus.nl/2026/02/16/arc42-chapter-7-deployment-view/)

### Mandatory skeleton

- Open with the actual environments and relevant operational concerns.
- `## 7.1 Infrastructure Level 1`: diagram of execution locations, connections,
  trust boundaries, and placed building blocks.
- `### Motivation`: known topology rationale. Optional
  `### Quality and/or performance features`: evidenced infrastructure qualities.
- `### Mapping (what runs where)`: building block, execution location, and notes.
- Optional `## 7.2 Infrastructure Level 2`: repeat
  `### 7.2.n <Infrastructure element>` for nodes needing more detail.
  Its `#### Configuration` table records key/setting, default, required status,
  where set, and behavioral influence.
- Keep relevant runtime configuration discoverable here even without a deeper
  infrastructure view: link an existing dedicated reference, or document the
  configuration model and key settings using those fields. For this unhosted SPA,
  describe real local/browser execution and the absence of hosting, not fictional
  production nodes.

### Writing checks

- Describe actual execution locations, environments, connections, and the mapping
  from building blocks to nodes. For an unhosted SPA, distinguish the browser,
  local development/build tools, build output, and external services.
- Explain relevant runtime configuration, defaults, required settings, override
  locations, and behavioral effects when these exist.
- Follow the article's configuration placement guidance: chapter 7 is the map.
  Link a separate authoritative configuration reference if one exists; otherwise
  collect relevant configuration here. Do not duplicate the reference.
- Include relevant trust, persistence, scaling, and operational assumptions only
  when evidenced. Link to active deployment assets; identify deprecated ones as
  legacy, not current infrastructure.
- Document secret names or references, never their values.

Review question: Can readers distinguish what runs now, how to run it locally,
and what operational infrastructure remains absent or undocumented?

## 8. Cross-cutting Concepts

[Source article](https://blog.hompus.nl/2026/02/17/arc42-chapter-8-cross-cutting-concepts/)

### Mandatory skeleton

- Open with the applicable concepts and their significance. Keep this
  repository's chapter title "Cross-cutting Concepts"; the source uses "Concepts".
- Repeat `## 8.n <Concept name>` with a short definition and known purpose.
- Optional `### Rules` lists actionable rules; even without a separate heading,
  each concept needs an actionable rule to satisfy the article's writing checks.
- `### Implementation` explains the mechanism at example level and links code.
- Optional `### Configuration` explains relevant settings and links chapter 7.
  Optional `### Verification` records actual verification methods or gaps.
- `### Where it shows up` links relevant scenarios, building blocks, and ADRs;
  state when no decision record exists instead of inventing one.

### Writing checks

- Explain practices intended to remain consistent across components or scenarios:
  localization, themes, shared state, persistence, error handling, and development
  conventions where relevant.
- For each concept, describe the rule, its mechanism, where it applies, and
  meaningful exceptions. Link to implementation and affected scenarios.
- Use this chapter for how a practice works consistently; chapter 9 explains why
  it was selected over alternatives.
- Avoid a miscellaneous library list, repeated scenario narratives, local feature
  details, and a duplicate configuration-key catalogue.

Review question: Would this explanation help someone implement the same
cross-cutting behavior correctly in another part of the system?

## 9. Architecture Decisions

[Source article](https://blog.hompus.nl/2026/02/18/arc42-chapter-9-architectural-decisions/)

### Mandatory skeleton

- Open with how decisions are recorded and kept current.
- Keep a scan-friendly timeline with date, decision, and status fields; the
  source permits a list as an alternative to its table. Each entry includes
  short motivation and a detail link when available. Unknown dates, statuses,
  or rationale remain explicitly undocumented.
- ADRs are a source-permitted extension, not required for every entry. For a
  significant hard-to-reverse decision, use an ADR when evidence is available;
  otherwise flag the missing record.
- Repeat `## ADR-XXX <Decision statement>` for inline ADRs. Metadata records
  date, status, and decision makers; then `###` headings follow this order:
  Context, Decision, Consequences, Considered options, References. Options
  record pros and cons; references connect affected chapters, concepts, and
  code. Separate ADR files retain this same internal hierarchy and order.
- Use Pending, Accepted, or Superseded with a successor reference where evidenced.
  Preserve accepted history and supersede it explicitly when a decision changes.

### Writing checks

- Keep a concise record of significant choices and known motivation. Include
  dates and status when evidenced; do not invent a timeline.
- Link decisions to strategy, affected concepts, implementation, and consequences.
  Record alternatives and trade-offs only when the evidence supports them.
- Use separate ADRs for choices needing substantial context, consequences, and
  option analysis; a short decision list can be sufficient for a small system.
- Preserve accepted ADR history. If a choice changes, add a replacement and
  explicitly supersede the old record rather than rewriting the past.
- Keep easily reversible details, meeting transcripts, and implementation
  tutorials out of the decision record.

Review question: Can a future maintainer distinguish the selected approach,
its known rationale, and the consequences from undocumented assumptions?

## 10. Quality Requirements

[Source article](https://blog.hompus.nl/2026/02/19/arc42-chapter-10-quality-requirements/)

### Mandatory skeleton

- Open with the relevance of quality and how it is verified.
- `## 10.1 Quality requirements overview`: recognizable quality groupings,
  using ISO/IEC 25010:2023 or another clear structure. Identify optional goals.
- `## 10.2 Quality scenarios`: table columns are scenario, stimulus, response,
  and metric/target. Additional tables per quality theme are permitted.
- Trace scenarios to chapter 1 goals and the concepts or decisions implementing
  them. Missing agreed targets or verification results are gaps, not permission
  to reuse the article's numbers or claim guarantees.
- A quality tree is a supported aid, not a required skeleton element.

### Writing checks

- Organize evidenced quality requirements into understandable areas. ISO/IEC
  25010 or Q42 can inform vocabulary, but neither supplies this project's targets.
- Connect significant scenarios to chapter 1 goals. State the operating context,
  stimulus, affected part, expected response, and an agreed measurable criterion
  or concrete verification method.
- Link to supporting concepts, decisions, runtime behavior, and deployment
  assumptions. Distinguish a target from a measured result.
- When formal scenarios or thresholds are undocumented, say so. Describe observed
  quality-related mechanisms without presenting them as proven guarantees.

Review question: Could someone verify the requirement with the stated method,
and is its target actually agreed or evidenced?

## 11. Risks and Technical Debt

[Source article](https://blog.hompus.nl/2026/02/23/arc42-chapter-11-risks-and-technical-debt/)

### Mandatory skeleton

- Introduce the concerns, their impact, and the response.
- Use a table with risk/debt item, significance, and mitigation/decision columns.
  Likelihood, owner, and warning trigger are source-permitted additional columns;
  the writing checks still require ownership and next steps to be visible or
  explicitly identified as missing.
- Optional `## Known technical debt`: deliberate shortcuts with justification
  and a revisit condition. Do not relabel an unexplained defect as intentional.
- Distinguish open questions visually, using a marker, status, or separate
  subsection as the article permits. Cross-link relevant architecture evidence.
- Close resolved items with a reason instead of silently deleting their history.

### Writing checks

- Separate uncertain adverse events (risks), existing compromises (technical
  debt), and decisions or information still outstanding (open questions).
- For each architecturally significant item, explain the concern and impact.
  Add likelihood, mitigation or next action, owner, and warning trigger when
  known; explicitly identify missing information.
- Do not assume every observed defect was a deliberate compromise. Tie risks to
  the actual runtime, external dependencies, quality goals, or operational gaps.
- Link to the relevant scenario, decision, quality requirement, or tracking
  record. Do not turn this chapter into the complete product backlog.
- Avoid publishing sensitive vulnerability details or claiming that a mitigation
  has been adopted merely because it sounds sensible.

Review question: Can readers tell what could go wrong, what is already a
limitation, and which response or ownership still needs agreement?

## 12. Glossary

[Source article](https://blog.hompus.nl/2026/02/24/arc42-chapter-12-glossary/)

### Mandatory skeleton

- Open with the kinds of vocabulary covered.
- `## Terms and Abbreviations`: definition-list-style bullets with the term,
  bold term label, concise meaning, and relevant aliases or notes. Expand abbreviations.
  Alphabetical ordering is recommended by the source, not required.
- Optional `## Translations`: table columns are document term, domain/UI term,
  and notes, when document and domain languages require a mapping.
- Define ambiguous recurring terms and link authoritative contracts or concepts
  rather than replacing this structure with tutorials or API field catalogues.

### Writing checks

- Define recurring domain and architectural terms that readers might interpret
  differently, not just acronyms.
- Use concise, repository-specific definitions. Choose a canonical term and note
  aliases, ambiguous meanings, or relevant language mappings.
- Link to concepts or external contracts when those own a definition. Keep
  tutorials, payload field catalogues, and unused terminology out.
- Review vocabulary when diagrams, integrations, or decisions introduce terms.

Review question: Are the same concepts named consistently across chapters,
diagrams, implementation references, and language mappings?

## Keeping the document current

[Maintenance article](https://blog.hompus.nl/2026/02/25/arc42-after-the-12-chapters/)

Treat architecture review as part of significant implementation changes. Check
related chapters together instead of assuming a single chapter is isolated.
Current-state documentation and decision history have different roles: update
the former as behavior changes, and preserve the latter with explicit
supersession.

Apply the maintenance article as mandatory workflow guidance:

- Review architectural impact with each relevant change and update the affected
  chapters as part of completion. Significant decisions also need a record of
  known rationale; flag missing ADR evidence, do not fabricate decision history.
- Keep diagrams as reviewable text and one readable, discoverable architecture
  index. Check the repository README's architecture link and report its absence;
  do not assume a documentation publishing pipeline exists.
- Make maintenance ownership explicit when known and surface missing ownership.
  The builders maintain the documentation; document any actual transfer to
  operations rather than inventing an operations team.
- Include periodic drift review in maintenance recommendations: the article
  proposes reviewing chapters 1–4 quarterly or after major releases, and the
  whole document annually. Distinguish that guidance from an evidenced project
  cadence; report an undocumented cadence as a gap.
- Use architecture documentation as an agent guardrail. Surface contradictions
  between requests, documented constraints, and implementation instead of
  silently choosing a side. Verify agent output against evidence; claims of
  consultation or compliance alone are insufficient.

The article's starter subset helps incremental authoring; it does not waive this
repository's requirement for twelve separate chapter files or the mandatory
skeleton checks for a full review or migration.
