# 2. Architecture Constraints

[Back to architecture index](./ARCHITECTURE.md)

The [repository instructions](../.github/copilot-instructions.md) limit architectural freedom as follows. Historical reasons for the original stack are undocumented; current implementation choices alone do not establish external mandates.

| Constraint | Type | Rationale | Impact on design | Reference |
| --- | --- | --- | --- | --- |
| Preserve the React/TypeScript/Vite stack and npm lockfile. | Technical | Repository-required baseline; historical selection rationale undocumented. | Use existing integrations and reproducible dependency resolutions. | [Instructions](../.github/copilot-instructions.md), [manifest](../package.json) |
| Select Node `26.15.0` with `nvm install` and `nvm use`; do not replace a shared runtime. | Technical | Pinned project runtime. | Run tooling under the pin; compatible engine range is `^26.15.0`. | [.nvmrc](../.nvmrc), [manifest](../package.json) |
| Preserve atomic design and strict TypeScript. | Convention | Repository-required organization and checking. | Place primitives, compositions, and sections in their existing layers; preserve explicit types. | [Instructions](../.github/copilot-instructions.md), [TypeScript configuration](../tsconfig.json) |
| Preserve UI identifiers `en`, `kr`, `jp`, `zh` and CMS fields/slice identifiers. | Convention | Existing routes, dictionaries, and CMS contracts depend on these names. | Do not silently rename locales or add a slice without updating its model and dispatcher together. | [Models](../src/types/prismic.types.ts), [dispatcher](../src/components/organisms/Slice.tsx), [localization](./08-cross-cutting-concepts.md#routes-and-localization) |
| Target Safari 16.4, Chrome/Edge 111, and Firefox 128 or newer. | Technical | Repository-required Tailwind 4 browser baseline. | Match production targets; older-browser support and cross-browser validation are not established. | [Vite configuration](../vite.config.ts), [instructions](../.github/copilot-instructions.md) |
| Keep twelve separate arc42 chapters and an index; preserve unrelated work and exclude secrets. | Convention | Documentation workflow and repository boundaries. | Review evidence and connected chapters, not duplicate architecture content. | [arc42 skill](../.github/skills/arc42/SKILL.md), [documentation agent](../.github/agents/documentation.agent.md) |
| Do not reactivate legacy deployment assets without an explicit request. | Convention | Hosting and deployment are currently inactive. | Do not infer infrastructure or delivery rules from deprecated files. | [Instructions](../.github/copilot-instructions.md), [hosting status](./07-deployment-view.md#hosting-status) |

No approved exceptions or exception ADRs are recorded. Policy owners and an exception approval process are undocumented. Significant deviations require explicit discussion rather than silent divergence.

## Dependency baseline

The package is an ES module. The principal declared dependency ranges in [package.json](../package.json) and exact resolutions in [package-lock.json](../package-lock.json), lockfile format 3, are:

| Package(s) | Declared range(s) | Locked version(s) |
| --- | --- | --- |
| `react`, `react-dom` | Both `^19.3.1` | Both `19.3.1` |
| `react-router-dom` | `^7.18.7` | `7.18.7` |
| `i18next`, `react-i18next` | `^27.2.12`, `^18.0.3` | `27.2.12`, `18.0.3` |
| `@prismicio/client`, `@prismicio/react` | `^7.23.1`, `^3.5.1` | `7.23.1`, `3.5.1` |
| `react-icons` | `^5.7.0` | `5.7.0` |
| `vite`, `@vitejs/plugin-react-swc` | `^8.4.2`, `^4.3.3` | `8.4.2`, `4.3.3` |
| `tailwindcss`, `@tailwindcss/vite` | Both `^4.3.5` | Both `4.3.5` |
| `typescript-compiler` | `npm:typescript@^7.0.2` | `typescript` `7.0.2` |
| `typescript` | `npm:@typescript/typescript6@^6.0.2` | `@typescript/typescript6` `6.0.2` |
| `eslint` | `^10.16.0` | `10.16.0` |

These versions describe the current baseline, not permanent obligations to individual patch releases. [Chapter 7](./07-deployment-view.md#runtime-and-build) explains the compiler aliases and validation commands.
