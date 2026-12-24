# Onboarding and UI assessment

Assessed 2026-10-30. **Proceed with constraints:** the product and source are understandable and the site runs locally; contribution guidance is now available. The UI overhaul should retain Svelte, repair the enquiry path, and establish passing checks before a coordinated visual rebuild.

## Engagement and baseline

- Audience: the maintainer and future engineers/agents rebuilding the public website.
- Mode: onboarding package plus evidence-backed investigation and implementation planning. Deliverables: root start point, contributor guide, local workflow skills, this assessment, and issue-ready overhaul plan.
- Scope: the current two-page Svelte app, safe local checks, desktop browser observations, and read-only GitHub reconciliation. Application redesign, dependency upgrades, commits, publishing issues, deployment, and production operations are outside this pass.
- Success: a contributor can identify the product, source/change locations, commands, current failures, next deliverables, and acceptance evidence without private coaching. Link checks and source inspection establish structural quality; no fresh-participant performance claim is made.
- Repository baseline: `7edb01bb6ee29ba4f882c711588fc0e948a20736`, branch `frontend-svelte`.
- Existing uncommitted work: `frontend/src/routes/services/+page.svelte` and `frontend/src/sections/hero/Hero.svelte` (86 insertions, 12 deletions). Findings include that working-tree content. Both files were left unchanged.
- Environment: Node 22.22.0, npm 10.9.4, existing installed dependencies. Installed Svelte 5.16.0 / SvelteKit 2.15.1 / Vite 5.4.11.
- Method: Sanctuary Codebase Onboarding 0.5.1 from its working tree, with Codebase Improvement Planning 0.1.1, GitHub Issue Maintenance 0.2.0, Adopt Repository Skills 0.2.0, and Maintain Documentation. Sanctuary HEAD was `a036c980f9662e80e0cf2f9122ca04b632b4d87d`; the onboarding skill had local edits beyond that revision. Sanctuary was read only.

Preserved-file SHA-256 values:

```text
services/+page.svelte  f3f07866afd14cc4c94b1091dba26a3572ef558bd6e441c1f5d084a1710162f7
hero/Hero.svelte       a6acf44bbc00c8aaea5b48c5d1379ca9df9c9b8bf30712c2f1ae2235bc640580
```

## Executed checks

| Check                                | Result                              | Meaning                                                                                             |
| ------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| `npm run check`                      | Failed: 3 errors, 0 Svelte warnings | Class-prop types disagree in `button.svelte`, `carousel-content.svelte`, and `carousel-item.svelte` |
| `npm run lint`                       | Failed: 29 files                    | Formatting debt; not an ESLint or behavior check                                                    |
| `npm run build`                      | Passed                              | Client/server bundles compile; adapter-auto could not detect a production target                    |
| `npm ls --depth=0`                   | Passed                              | Installed package tree is present; not evidence of a clean installation                             |
| Local dev server and desktop browser | `/` and `/services` render          | Inspected at 1280 × 720; no mobile runtime measurement                                              |
| Empty local contact submission       | `/POST?textfield=` → visible 404    | Reproduced without personal information or external delivery                                        |
| GitHub issues, labels, PRs, metadata | Read successfully                   | Six open legacy issues; recent Svelte PRs merged; default branch `main`                             |

Build/check output also reports Sass legacy API deprecations and stale Browserslist data. These are maintenance leads, not a demonstrated vulnerability. Fresh dependency installation, preview hosting, dependency audit, device testing, full accessibility testing, and real enquiry delivery were not performed.

## Material findings

All file paths below are relative to `frontend/`. **Observed** means executed or seen in the browser; **inspected** means source evidence; recommendations and uncertainties are stated separately.

| ID / criteria / readiness                                                      | Evidence and consequence                                                                                                                                                                                                                                                                                                                       | Smallest useful outcome                                                                                                                                                                               |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1 · CTX-01, DSC-08, AGT-01/11 · not ready → structurally ready for this scope | Root README was only a title; frontend README was scaffolding; no agent guidance. Setup, failures, and workflow selection were hidden.                                                                                                                                                                                                         | Added the root reading path, prompts, guide, and skill routing. Fresh-session behavior remains untested.                                                                                              |
| F2 · USR-02/04/05, ARC-05 · not ready                                          | **Observed** contact submission 404. [contact.svelte](../frontend/src/sections/contact/contact.svelte) has `action="POST"`, no `method`, three duplicate `id="name"` inputs without names, and no endpoint. Name/company/email cannot be submitted as named fields.                                                                            | P2: choose an honest direct-contact path or implement and verify a real delivery path. Never show simulated success.                                                                                  |
| F3 · VER-06/08, WRK-07 · partial                                               | **Executed** type/format failures. No tracked tests or CI. Build passes despite type errors.                                                                                                                                                                                                                                                   | P0: fix compatible class types, establish formatting baseline, clean-install validation, CI and meaningful route/contact checks.                                                                      |
| F4 · USR-02/07 · partial                                                       | **Inspected** fixed 384px form/contact blocks, 998px divider SVG, non-wrapping horizontal home sections, and no small-screen nav variant. **Observed** fixed footer overlays the bottom of desktop content; contact heading is obscured after anchor scrolling.                                                                                | P1/P3: responsive shell and sections, normal-flow footer, anchor offsets, visible focus, usable touch/keyboard behavior. Mobile overflow is a strong source-based risk, not a measured device result. |
| F5 · USR-01/02, PRD-02 · partial                                               | **Observed** hero only says “Total Peace Of Mind”; location and service explanation appear further down. [service-highlight-image.svelte](../frontend/src/components/service-highlight-image.svelte) hides labels until hover. Services copy invites clicking, but cards have no links.                                                        | P3: explain who/where/what immediately, keep service names visible, provide consistent links to details and enquiry.                                                                                  |
| F6 · CTX-05/08, MNT-03 · partial                                               | **Inspected** [about](../frontend/src/sections/about/about.svelte), [project data](../frontend/src/components/carousel/carousel.ts), [footer](../frontend/src/components/footer.svelte): accreditation claims, “current” month counts and “10 Years” are undated. Homepage highlights include guard dogs, absent from the six-service catalog. | P1/P3: owner-reviewed content inventory, one service source, confirmed project status and branding permission. Current truth is unknown.                                                              |
| F7 · VER-07, USR-02 · partial                                                  | **Executed** build emits guard 2,404.81 kB, dog 2,455.82 kB, drone 589.51 kB unchanged. **Inspected** pages have no title/description metadata; services starts at h2; no main landmark in layout.                                                                                                                                             | P3/P4: responsive optimized assets, image dimensions/loading policy, route metadata, meaningful headings/landmarks. Asset weight is measured; load-time impact is not.                                |
| F8 · OPS-01/02, WRK-10 · not assessed operationally                            | **Observed** adapter-auto cannot detect target; no deployment files/workflow found. GitHub issues still describe prior frameworks.                                                                                                                                                                                                             | P0/P4: reconcile tracking and establish deployment/rollback evidence before release. Production may exist elsewhere; it was not inspected.                                                            |

## Structural change ledger

| Before                                                           | Change and verification                                                                                                        | After / remaining limitation                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Title-only README and generic scaffold instructions              | README, AGENTS, contributor guide; links and commands checked against source and executed baseline                             | Discoverable product/setup/change path. Clean setup still unproven.                  |
| No routed repository skills                                      | Three runtime skill packages with provenance; local links/frontmatter checked                                                  | Explicit task routing. Automatic discovery and fresh-session selection untested.     |
| No recorded validation/UI baseline or coherent overhaul sequence | Findings tied to source, local checks, browser observations, and GitHub history; plan has dependencies and acceptance criteria | Reviewable delivery handoff. Application behavior and validation failures unchanged. |

This is an onboarding package, not a measured performance-optimisation engagement. No numerical Project Delta or causal efficiency score is assigned. The structural improvement is navigation and repeatable context; no production or behavioral improvement has occurred yet.

Package verification: all 42 relative Markdown links across the 11 reviewed documents resolved; the three installed skill packages matched their recorded source revision and hashes; both pre-existing application-file hashes were unchanged. The six authored/updated project documents passed targeted Prettier checking, and the tracked diff passed whitespace checking. Fresh-session discovery remains untested. Application checks were not repeated after documentation-only edits.

## Coverage and unresolved context

Architecture/discovery are sufficiently mapped for a two-route website; workflow and verification remain partial; public-site usability needs overhaul. Database migration, authentication, tenant authorization, and job-processing criteria are not applicable to the inspected app. Production safety, ownership, release operations, legal claims, and external service reliability remain unassessed or unknown.

Confirm before release: target customers and service priority, approved service list (especially guard dogs), current accreditations/project references, asset permissions, operating-history wording, business contact details, enquiry handling, domain/hosting, and release owner. These do not prevent shell/design work; they constrain final copy and delivery integrations.

See [the implementation plan](ui-overhaul-plan.md) for prioritization and GitHub reconciliation. Service-learning handoff: onboarding exposed a broken conversion path and stale cross-framework backlog; local guidance now records them. No Sanctuary service records or protected inbox material were edited.
