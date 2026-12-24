# Contributor guide

Read [AGENTS.md](../AGENTS.md) first. The [overhaul plan](ui-overhaul-plan.md) tracks acceptance evidence; [release readiness](release-readiness.md) records checks, performance and the hosting decisions intentionally deferred by the owner.

## Run and verify

Use Node 22.22.0 from the root `.nvmrc` (`nvm use` from the root if using nvm). Clean installation and the quality checks were verified with npm 10.9.4 in an isolated source copy. Other Node versions are not a verified support range.

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Vite normally uses port 5173. No environment variables, database or accounts are required. Fonts and images are local; the rendered draft has no third-party runtime requests or active external contact/social actions.

Run all three checks and report each result:

```sh
npm run check
npm run lint
npm run build
```

- `check`: Svelte/TypeScript diagnostics; currently passes with zero errors/warnings. Compiler tooling still reports Sass/Browserslist maintenance notices.
- `lint`: Prettier formatting only; currently passes. Format changed files individually; `npm run format` rewrites the whole frontend.
- `build`: production compilation; currently passes. Adapter-auto does not detect a deployment target locally.
- `npm run preview -- --host 127.0.0.1`: serves a completed build for local production checks. It is not a production server.

For behavior/accessibility checks:

```sh
npx playwright install chromium
npm run test:e2e
```

The suite builds the app and starts a local production preview on port 4173, or on `E2E_PORT` when another project uses that port. It covers routes, four viewport widths, navigation, keyboard/focus, anchors, service context, contact links, the site-visit request, error recovery, reduced motion, text enlargement, draft metadata and axe scans. Reports/screenshots are ignored under `frontend/test-results/` and `frontend/playwright-report/`. The current suite uses Chromium; physical-device and other-browser checks remain outside this pass. Do not exercise real phone/email/social actions while testing.

[Frontend quality CI](../.github/workflows/frontend.yml) runs check/lint/build/browser tests independently on pushes and pull requests, using `.nvmrc`, the frontend lockfile and clean installation. A GitHub-hosted run is pending publication. The separate `npm run check:release` currently fails intentionally on the owner's approval fields; see the release guide.

## Source map

| Area | Responsibility |
| --- | --- |
| [site.json](../frontend/src/lib/content/site.json) | All editable text: company, hero, services, industries, clients, vehicle, contact, metadata and release configuration |
| [content module](../frontend/src/lib/content/index.ts), [readiness helpers](../frontend/src/lib/content/readiness.js) | Shared shapes, the list of public routes, contact links and release readiness |
| [site-visit.ts](../frontend/src/lib/site-visit.ts), [page](../frontend/src/routes/site-visit/+page.svelte) | The five questions, the answer rules and the copied summary |
| [industry page](../frontend/src/routes/industries/[id]/+page.svelte) | One template for every entry in `industries` |
| [brand artwork](../frontend/src/lib/brand), [brand](../frontend/src/components/brand.svelte) | Vector shield and lettering drawn from the owner's logo and vehicle |
| [layout](../frontend/src/routes/+layout.svelte), [footer](../frontend/src/components/footer.svelte) | Sticky header/mobile menu, skip link, main landmark, shared metadata and normal-flow footer |
| [homepage](../frontend/src/routes/+page.svelte), [sections](../frontend/src/sections) | Hero, clients, industries, vehicle, services, About and contact |
| [services page](../frontend/src/routes/services/+page.svelte) | Shared service catalog, section anchors and contextual enquiries |
| [error page](../frontend/src/routes/+error.svelte) | Missing-page and recoverable-error return paths |
| [app.css](../frontend/src/app.css), [Tailwind config](../frontend/tailwind.config.js) | Shared colors, typography, sizing, focus and responsive rules; legacy Tailwind tokens remain for retained components |
| [images](../frontend/src/lib/images), [static](../frontend/static) | Responsive WebP photos, favicon and generated sharing image |
| [tests](../frontend/tests/site.spec.ts), [scripts](../frontend/scripts) | Browser/a11y suite, performance measurements, sharing-image generation and release checks |
| [Svelte config](../frontend/svelte.config.js), [Vite config](../frontend/vite.config.ts) | Adapter-auto and framework integration |

One SvelteKit application server-renders the pages and hydrates navigation/service context. `/robots.txt` and `/sitemap.xml` are read-only metadata endpoints. There are no submission actions, authentication, database, secrets, analytics or background jobs. `frontend/package-lock.json` owns dependencies; the empty root lockfile was removed. Generated output belongs in ignored `.svelte-kit/`, `build/` or adapter-specific directories.

## Representative changes

**Service discovery:** homepage links lead to `/services#service-id`. Each service links to `/site-visit?service=service-id`. The older `/?service=service-id#contact` links still work, and unknown services are ignored. Update the shared JSON catalog, not a second page-specific array. The owner removed drones on 2026-12-24; guard dogs stay excluded.

**Contact and site visits:** phone and email links open the visitor's own application. The site-visit page asks five questions, keeps the answers in the browser tab, and copies a summary to paste into an email. Nothing is sent by the website, answers never go into a web address, and the page says so. A WhatsApp button appears once `contact.whatsappE164` holds a confirmed number.

**Credibility:** client names are shown as text, with the owner's permission of 2026-12-24. Logos, durations, ownership and accreditation claims are omitted. `proof.psiraNumber` appears in the footer once it is filled in. The vehicle's unit number, OS04, is not a registration number. See the [image sources and approvals](content-inventory.md#brand-and-imagery).

**Metadata/release:** editable titles/descriptions and a generated social image are present. Indexing is disabled while release configuration is incomplete. A confirmed HTTPS origin enables canonical/social URLs; the sitemap becomes available only when the release configuration is ready. Hosting is intentionally undecided: retain adapter-auto until a target and output strategy are chosen.

## Delivery boundaries

Repository: [sixLUKEY/oakshield_v2](https://github.com/sixLUKEY/oakshield_v2); remote default branch `main`, current local work on `frontend-svelte`. Inspect Git state before choosing a branch, and preserve the existing onboarding, P0 and unfinished-source work. The overhaul continues the original tagline, service descriptions and routes rather than resetting them.

The owner deferred hosting selection. Confirm the target adapter, preview, domain, release owner, content/photo permissions and rollback process before deployment. This local pass did not publish GitHub issues, commit, push, open a PR or deploy. [Release readiness](release-readiness.md) is the canonical handoff for that later work.

Known maintenance leads: locked Melt UI/Svelte peer mismatch, Sass legacy API notices and stale Browserslist data. New pinned Playwright/axe/Lighthouse development tools required reviewed updates to four shared transitive packages; framework versions remain unchanged. Treat dependency modernization as separate work.
