# Working in Oakshield v2

- Start with [README.md](README.md) and [docs/onboarding.md](docs/onboarding.md). The current baseline is in [docs/assessment.md](docs/assessment.md); proposed work is in [docs/ui-overhaul-plan.md](docs/ui-overhaul-plan.md).
- Inspect Git state before editing. Preserve existing work, including any unfinished hero or services-page changes. Do not reset or bulk-format unrelated source.
- Application commands run in `frontend/`. Use `npm run check`, `npm run lint`, and `npm run build`; report baseline failures separately from regressions. `lint` checks formatting only.
- Before material edits, state the selected skills (or why none apply), scoped outcome/issue, acceptance criteria, and validation. Repeat this when orientation becomes a concrete task.
- Scope material implementation through GitHub Issue Maintenance. Reconcile existing issues first. Planning can use local issue drafts; external issue changes, commits, pushes, and deployment follow the authority granted for that task.
- Keep the Svelte application and existing routes unless the task requires a different architecture. Prefer a small shared content module over a new CMS or backend for static content.
- Treat business claims, service availability, customer logos, contact details, and project dates as content requiring owner verification. Do not invent credentials, testimonials, response times, or operating history.
- There is no working contact backend. Do not imply that an enquiry was delivered, add client-side secrets, or exercise real email/phone/social actions while testing.
- Update the canonical documentation when commands, routes, content ownership, integrations, or release behavior change. Ignore generated `.svelte-kit/`, build output, and `node_modules/`.

## Skills

| Task                                                              | Skill                                                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Investigate findings, sequence the overhaul, prepare issue drafts | [Codebase Improvement Planning](.agents/skills/codebase-improvement-planning/SKILL.md) |
| Scope implementation and maintain an authorized issue lifecycle   | [GitHub Issue Maintenance](.agents/skills/github-issue-maintenance/SKILL.md)           |
| Reconcile documentation after changes                             | [Maintain Documentation](.agents/skills/maintain-documentation/SKILL.md)               |

Provenance and adoption decisions are in [the skill manifest](.agents/skills/manifest.json). Skills are portable copies; reconcile local adaptations before updating them. Fresh-session automatic discovery has not yet been tested.

<!-- sanctuary-studio:workforce -->

## Workforce

This project has a workforce, a team of personas that handles every task here, whatever it is about. Before you start a piece of work, read `.agents/workforce.md`, choose who leads and work as the team. A task that names someone else goes to them.

<!-- /sanctuary-studio:workforce -->
