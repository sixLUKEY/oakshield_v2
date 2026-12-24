# Oakshield UI overhaul plan

Status: local UI implementation and release preparation verified, 2026-10-30. P1/P3 are implemented; P2 follows the owner’s placeholder-data direction. P4’s local checks are complete; hosting, live contact configuration and final publication approvals remain deferred. P0’s GitHub-hosted CI run remains pending.

Scope: responsive shared shell and both routes (P1/#8 and P3/#2), shared JSON content, removal of the broken form (P2), optimized existing photographs, behavior/accessibility/performance checks, and release preparation (P4). The owner approved the six-service scope, requested editable sample contact data, asked to omit unverified claims/logos, and deferred hosting selection. Existing GitHub issues were refreshed and remain unchanged; these local records track implementation without publishing duplicates.

## Brand refresh

The local follow-up to [#8](https://github.com/sixLUKEY/oakshield_v2/issues/8) and [#2](https://github.com/sixLUKEY/oakshield_v2/issues/2) uses black, gold and white, the cover’s Goldman wordmark, and service-specific imagery shared by both routes. The homepage leads with service discovery while contact details remain inactive. Check, lint, build and 23 browser tests pass. See [content ownership](content-inventory.md) for image sources and review requirements.

## Implementation evidence

P0–P4 below are the local issue records. Refreshing the six existing GitHub issues on 2026-10-30 found #8/#2 as the related P1/P3 records and no equivalent for P0/P2/P4. Issue publication, commits, pushes, and deployment have not been performed.

- Fixed the button variant/class composition and aligned carousel content/item class props with Svelte's HTML attribute types, without type suppression.
- Applied Prettier only to the 29 baseline-reported files before the type fixes. At the end of P0 the unfinished hero was byte-for-byte unchanged and the service page equalled Prettier's output of its pre-existing working-tree version. P1/P3 subsequently rebuild those views while retaining the tagline, routes and six-service descriptions in shared content.
- Pinned Node 22.22.0 in `.nvmrc`; a clean `npm ci` and check/lint/build pass in an isolated source copy using npm 10.9.4. The frontend lockfile was unchanged during P0; P4 adds pinned development validation tools with reviewed transitive updates. The empty root lockfile had no repository consumers and was removed.
- [Frontend quality CI](../.github/workflows/frontend.yml) runs each check independently on pushes and pull requests. An intentional temporary TypeScript error caused `npm run check` to exit 1 in the isolated copy; the probe was removed. GitHub execution is not yet verified.
- Desktop browser checks verified both routes and carousel next/previous behavior. An isolated fixture checked array/object classes on the three repaired primitives. These are focused P0 checks, not P1's responsive/accessibility acceptance.
- P1/P3: sticky responsive header, keyboard menu, skip link, main landmark, normal-flow footer, charcoal/gold/off-white tokens, both routes and a shared JSON service catalog are implemented. Unverified credentials, logos, dates and guard-dog content are omitted from rendered pages. See [content ownership](content-inventory.md).
- P2: the broken form is removed. Sample contact data is visibly labelled and inactive, as requested; validated live data enables phone/email actions later. Service-specific enquiries retain their context without personal data in URLs.
- P4: check/lint/build pass, including a clean installation of the updated lockfile; 22 Chromium smoke/a11y checks pass. Both routes were reviewed at desktop/narrow widths. Metadata, sharing image, configurable canonical/sitemap behavior, draft indexing and a release-readiness check are present. [Release evidence](release-readiness.md) includes the three-run performance comparison.
- Remaining release requirements: real contact details, final regional/content approval, photograph rights, production domain/host/adapter, target-preview/rollback validation, hosted CI and publication authority. Sass/Browserslist and locked Melt UI peer warnings remain maintenance leads.

## Product and design direction

**Recommendation:** retain the SvelteKit app and turn it into a clear, credible, mobile-friendly security company website. A visitor should quickly understand the services and coverage area, see credible evidence, and know how to enquire. The inferred primary audience is business/site decision-makers; confirm whether residential customers deserve equal emphasis.

Keep the shield identity, charcoal, warm gold, local focus, and “Total Peace of Mind” positioning. Use stronger typography, fewer decorative separators, purposeful spacing, and authentic security imagery. Gold should mark key actions and small accents; off-white surfaces can separate service and proof sections without making every section another dark card grid. Treat color/typography choices as a proposed visual direction, with contrast and actual logo quality checked during implementation.

The hero shows the service mix and region. “Explore services” opens the catalog and “Get in touch” links to the contact section. The illustrative Cape Town scene uses a separate mobile crop. Geography, imagery and claims need owner review.

## Proposed experience

| Area                  | Proposed structure and behavior                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared header         | Linked logo, Services, About, Contact, prominent enquiry action; compact accessible mobile menu; active-page state and visible focus           |
| Homepage hero         | Service/region explanation, primary service link, enquiry link, one relevant optimized image                                                    |
| Credibility strip     | Only owner-confirmed accreditation/ownership statements; no unsupported badges                                                                 |
| Services              | Visible labels and short outcomes; coherent icons; link to `/services` and a specific service anchor where useful                              |
| Why Oakshield         | Local knowledge and operating approach; concise benefits supported by existing approved content                                                |
| Projects / experience | Reviewed logo grid or a few evidence-backed project summaries; replace undated duration counters; use a carousel only if it serves the content |
| Enquiry               | Clear phone/email actions and service context; real form only once delivery is defined and verified                                            |
| Footer                | Normal document flow, contact/coverage/navigation/social links, approved company wording                                                       |
| `/services`           | One h1, short introduction, shared service data with concise scope/use cases, per-service enquiry action, return navigation                    |

Keep `/`, `/services`, `/#about`, and `/#contact` working. Start with the two existing routes; extra service pages, CMS, accounts, dashboards, and analytics are unnecessary for the initial overhaul. Homepage values can be condensed into the operating-approach section rather than discarded.

## Technical approach

- Keep current SvelteKit/TypeScript/Tailwind architecture. Correct observed compatibility defects before considering broader dependency upgrades; no framework migration is justified by this review.
- Build a shared shell with `<main>`, a normal-flow footer, a skip link, consistent content widths, anchor offsets, and responsive navigation.
- Establish a small token set for colors, type scale, spacing, borders, focus, and button/link states in existing CSS/Tailwind surfaces. Reuse or simplify current primitives deliberately; do not import another component library by default.
- Shared editable content now lives in `src/lib/content/site.json`, with a typed service/content module and contact/release helpers. Project references are omitted until approved. Keep content separate from presentation without constructing a CMS.
- Use semantic anchors for navigation, unique IDs, properly associated labels, sensible headings, reduced-motion support, and service labels that do not require hover.
- Optimize photographs to intended display sizes, supply responsive sources and dimensions, and lazy-load below-fold imagery. Measure the new output against the approximately 5.45 MB baseline for the three highlight photos.
- Add focused behavior tests for route navigation, mobile-menu keyboard behavior, service selection, and the chosen enquiry outcome. Avoid tests that merely mirror component markup.

## Delivery backlog and issue previews

Each item below is a local issue record: title, problem/evidence, done criteria, dependencies, and suggested existing label. GitHub publication requires separate authority. Relative sizes (S/M/L) describe scope, not time promises.

### P0 · Now · Restore a trustworthy development baseline (M, `bug`)

**Problem:** F3/F8. Three class-type errors, formatting failures across 29 files, no automated quality gate, no Node pin, and an empty root lockfile obscure the intended workflow.

**Done when:**

- [x] The three reported type failures are resolved without broad type suppression; all primitives still render and carousel controls work.
- [x] A clean dependency installation is verified with a documented, pinned Node version and unchanged or deliberately reviewed lockfile changes.
- [ ] Check, formatting, and build commands pass locally and run in GitHub CI from `frontend/`; CI fails on a deliberately introduced covered error during validation.
- [x] Formatting normalization is isolated from behavior changes and reconciled with the pre-existing hero/services edits. The root lockfile is removed only after confirming it has no consumers.
- [x] Contributor instructions reflect the passing commands and remaining deployment limitations.

The remaining checkbox combines local and remote evidence: all commands pass locally and CI is configured, but a GitHub-hosted run and failure-path demonstration are pending publication.

No dependency. Establish this before landing the large UI rebuild; design/content work can proceed alongside it. Dependency auditing/upgrades should be a separate bounded task if investigation finds a reason.

### P1 · Now · Establish the visual system and responsive site shell (M, `enhancement`)

**Problem:** F4/F6. Rigid navigation/layout and a permanently fixed footer undermine the experience; service and credibility content have no canonical owner-reviewed source.

**Done when:**

- [x] Implement a reviewable header, hero direction, type/color/spacing tokens, main landmark, and normal-flow footer; review desktop and narrow-screen examples before applying the pattern to every section.
- [x] Navigation works at 320, 375, 768, and 1440px without horizontal scrolling or obscured content; focus is visible and mobile menu supports open/close, Escape, and sensible focus return.
- [x] Existing routes and home anchors work from either page, with headings clear of the sticky header.
- [x] A content inventory records source, owner-review status, and placement for services, claims, logos, contact details, and history; unverified items are explicitly flagged for release.
- [x] An agreed shared-content shape is ready for P3, including resolution or explicit deferral of the guard-dog mismatch.

Depends on P0 for landing; expands the existing color-scheme issue #8 if authorized. Scope is the shell and visual/content foundation, not the entire site.

### P2 · Now · Replace the broken enquiry flow with an honest contact path (S direct contact / M form, `bug`)

**Problem:** F2. The current form navigates to a 404 and cannot deliver a lead.

**Owner decision:** remove the unusable form and use generated, easily editable JSON contact data for now. Sample details must be labelled and inactive. Confirmed live phone/email details can enable direct links later; no delivery provider or backend is selected.

**Done when:**

- [x] No contact action navigates to `/POST`; sample contact values are clearly labelled and cannot initiate communications.
- [ ] Before public release, replace sample values with confirmed destinations; verify live phone/email links and their application-opening explanation.
- [x] Every primary CTA reaches the chosen contact state; service-specific actions retain their service context.
- [x] No “sent” state appears without verified delivery. Local tests inspect behavior without opening communications applications.
- [x] Documentation states the actual behavior and any delivery limitation.

**Not selected — future form requirements:** named inputs, unique IDs, email validation, server validation, pending/success/failure states, retained input on recoverable errors, duplicate-submit protection, abuse controls, and server-side credentials are implemented and tested against a controlled destination. No message content enters a URL.

Direct-contact implementation is independent of P0/P1 and can be an early fix. Styled integration follows P1. A real form depends on a delivery decision; do not silently add a provider.

### P3 · Next · Rebuild the homepage and service discovery around the approved content (L, `enhancement`)

**Problem:** F4–F7. Generic first-screen messaging, hover-only labels, inconsistent service content, undated proof, and heavy imagery weaken discovery and credibility.

**Done when:**

- [x] Both routes use the agreed visual system and shared service content; preserve the useful six-service descriptions already present in the working tree, subject to content review.
- [x] Hero explains service and region; the home sequence follows the proposed experience; service labels remain visible on touch and keyboard use.
- [x] `/services` has a single h1, meaningful service sections/anchors, and working enquiry links. No text promises an interaction that is absent.
- [x] Unverified credentials, customer logos, project dates and history counters are omitted; contact details are explicit inactive samples per the owner’s direction. Final regional/capability wording and photograph rights remain release requirements.
- [x] Responsive assets substantially reduce the recorded image payload; explicit dimensions prevent avoidable image layout shifts.
- [x] Both routes and home anchors pass the agreed viewport and keyboard checks; automated smoke tests cover navigation and contact paths.

Depends on P1 and integrates P2. Reuse/clarify landing-page issue #2 rather than publish a duplicate full-site outcome.

### P4 · Next · Verify and prepare the redesigned site for release (M, `enhancement`)

**Problem:** F7/F8. Metadata and deployment behavior are undefined; a passing compilation is insufficient release evidence.

**Done when:**

- [ ] Both routes have approved titles/descriptions and share metadata; canonical URLs, sitemap, and social image use the confirmed production domain rather than guessed values.
- [x] Keyboard traversal, focus, headings, labels, contrast, reduced motion, text enlargement, mobile layout, and error states are checked; automated accessibility findings are triaged with manual evidence.
- [x] Record repeatable performance measurements for baseline and candidate with the same route/device/network conditions and record the owner's target policy. The owner chose advisory targets rather than an enforced release budget on 2026-10-30. Report real metrics, not an assumed Lighthouse score.
- [ ] Confirm hosting, domain, adapter/prerender strategy, release owner, preview process, and rollback path; verify direct loads of `/` and `/services` on the target preview.
- [x] Check/lint/build and behavior tests pass; placeholder enquiry behavior is verified and unresolved limitations are explicit.
- [ ] Final content/photo sign-off and live contact behavior are verified before publication.

Local performance medians, the owner-selected advisory targets and all deferred hosting/content requirements are recorded in [release readiness](release-readiness.md). Performance targets are not enforced in CI or the release check. The owner explicitly deferred hosting; do not treat its unchecked criteria as completed.

Depends on P0–P3. Keep deployment as an explicit later action; this draft does not authorize publishing the site.

## Existing GitHub work

Read on 2026-10-30; six open issues had empty descriptions. No closed non-PR issues were returned. Recent Svelte PRs [#9](https://github.com/sixLUKEY/oakshield_v2/pull/9), [#10](https://github.com/sixLUKEY/oakshield_v2/pull/10), and [#11](https://github.com/sixLUKEY/oakshield_v2/pull/11) are merged. Refresh remote state before making changes.

| Existing issue                                                                                                                                                                                                                                                        | Proposed treatment                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [#2 build template landing page](https://github.com/sixLUKEY/oakshield_v2/issues/2)                                                                                                                                                                                   | Reuse/clarify for P3; add evidence and acceptance criteria when maintenance is authorized                     |
| [#8 setup tailwind colorscheme](https://github.com/sixLUKEY/oakshield_v2/issues/8)                                                                                                                                                                                    | Extend to P1's visual system, with explicit scope change                                                      |
| [#1 Flutter](https://github.com/sixLUKEY/oakshield_v2/issues/1), [#4 Angular](https://github.com/sixLUKEY/oakshield_v2/issues/4), [#6 Astro](https://github.com/sixLUKEY/oakshield_v2/issues/6), [#7 Astro navbar](https://github.com/sixLUKEY/oakshield_v2/issues/7) | Propose retirement as superseded after confirming they are historical experiments; do not close automatically |
| P0, P2, P4                                                                                                                                                                                                                                                            | No equivalent observed; publish separate focused issues if requested                                          |

Later: verified project case studies, deeper service pages, or measurement/analytics only when content and business need justify them. Not recommended now: another framework migration, CMS, database, elaborate motion, invented social proof, or a contact form that only simulates submission.

## Next execution boundary

Review the completed local design and edit shared JSON content as needed. Before publication, complete the release guide’s owner decisions and target-host validation, then verify hosted CI after authorized publication. The local implementation is ready for that review; no deployment or external issue lifecycle actions have been performed.
