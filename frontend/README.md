# Oakshield frontend

The SvelteKit website of Oakshield Security. Start with the [repository README](../README.md), [contributor guide](../docs/onboarding.md) and [release handoff](../docs/release-readiness.md).

Use Node 22.22.0 from the root `.nvmrc`. From this directory, run `npm ci`, then `npm run dev -- --host 127.0.0.1`. Check/lint/build and the Chromium smoke/a11y suite pass; install Chromium with `npx playwright install chromium`, then run `npm run test:e2e`.

If another project uses port 4173, run `E2E_PORT=4199 npm run test:e2e`.

Edit [site.json](src/lib/content/site.json) for all text, contact details, clients and industries. `npm run check:release` lists what still blocks a launch. `npm run build` writes static files to `build/`, ready for a [Netlify preview](../docs/release-readiness.md#preview-on-netlify).
