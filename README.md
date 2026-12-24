# Oakshield v2

Oakshield Security's company website: who it protects, what it offers, and how to request a site visit. The look follows the livery of the company's own vehicles. The wording and picture rights need the owner's final approval before launch.

The application is in `frontend/`: Svelte 5, SvelteKit 2, TypeScript, Tailwind CSS 3, and Vite 5. Pages are `/`, `/services`, `/industries/construction`, `/industries/industrial`, `/industries/schools`, `/site-visit` and `/privacy`. There is no database or submission backend. All text lives in one editable JSON file.

## Start here

1. Read [AGENTS.md](AGENTS.md) for contribution boundaries and skill routing.
2. Use [the contributor guide](docs/onboarding.md) for setup, architecture, and change locations.
3. Read [the assessment](docs/assessment.md) for the verified baseline and [the overhaul plan](docs/ui-overhaul-plan.md) for the next work.
4. Edit [site.json](frontend/src/lib/content/site.json) using [the content guide](docs/content-inventory.md); consult [release readiness](docs/release-readiness.md) before publication.

```sh
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Use Node 22.22.0, pinned in `.nvmrc` (`nvm use` from the repository root if using nvm). Run package commands from `frontend/`, which owns the application lockfile. See the contributor guide for validation limits.

## Start an agent session

**Orientation:** “Read README.md, AGENTS.md, and docs/onboarding.md. Confirm the applicable instructions and skills, inspect the current Git state, and explain the page flows and known validation failures. Do not edit yet.”

**Scoped work:** “Implement [issue or outcome]. Read AGENTS.md and the relevant source. State the applicable skills, acceptance criteria, files affected, and validation plan before editing. Preserve unrelated changes and report checks and remaining limitations.”

Repeat the scoped-work preflight when orientation becomes implementation. Check, lint, build and browser tests pass locally. The site is ready for a [Netlify preview](docs/release-readiness.md#preview-on-netlify). Hosting and the owner's final approval remain open. See the plan and release handoff for evidence.
