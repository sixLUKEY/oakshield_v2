# Local candidate and release handoff

The site is complete and waits for the owner. It is built as static files for Netlify, see [Preview on Netlify](#preview-on-netlify). Nothing has been uploaded yet.

## What still blocks the launch

- The owner approves the wording, then sets `release.contentApproved` to true.
- The owner confirms the rights to the pictures, then sets `release.imageRightsConfirmed` to true. The hero, guard, event and alarm pictures are free Unsplash photographs, not Oakshield's own staff.
- The owner moves the domain to Netlify, with a way back. `https://oakshield.co.za` is set as the address. It currently serves the company's older website, so keep a copy of that before switching.
- The PSiRA registration number is missing. It does not block the release check, but buyers look for it.

## Preview on Netlify

`npm run build` in `frontend/` writes the whole site to `frontend/build/`. There are two ways to preview it:

- **Upload:** drag the `frontend/build` folder onto [Netlify Drop](https://app.netlify.com/drop). Its headers come from [_headers](../frontend/static/_headers).
- **Connect the repository:** Netlify reads [netlify.toml](../netlify.toml), so no build settings are needed. It then builds a preview for each pull request.

A preview is public to anyone with the link. It asks search engines to stay away until the release approvals are given. To go back, publish an earlier deploy from the site's Deploys page in Netlify.

## Checks and review

Use Node 22.22.0 (`.nvmrc`) and npm 10.9.4. From `frontend/`:

```sh
npm ci
npx playwright install chromium
npm run check
npm run lint
npm run build
npm run test:e2e
npm run check:release
```

The browser suite builds before testing and serves the production output on port 4173. It covers every route at 320, 375, 768 and 1440px; keyboard menu/Escape/focus return; the skip link; home anchors; service context; contact links; the site-visit request, including a refused clipboard and no scripts; missing-page recovery; reduced motion; 200% text enlargement; and axe WCAG A/AA checks at 375/1440px with mobile menus open and closed. Desktop and narrow full-page images are saved in ignored `frontend/test-results/` for visual review.

Check, lint, build and 61 browser tests pass on 2026-12-24. The automated accessibility scans reported zero violations. Desktop and narrow screenshots were inspected for layout, text wrapping, image crops and contact presentation. These checks are not a full accessibility audit or a physical-device test; browser coverage currently uses Chromium only. The same suite also passes against the static files, served the way Netlify serves them.

`npm run check:release` exits 1 until both approvals above are given. With them switched on in a local trial, the check passed and robots, sitemap and business details for search engines appeared.

## Editing and indexing

Follow [the content inventory](content-inventory.md) to change contact data in [site.json](../frontend/src/lib/content/site.json). Complete its `release` fields only after verification:

- `productionUrl`: the confirmed HTTPS origin, without a path, query or fragment.
- `contentApproved`: approval of company details, geographic coverage, service capabilities, and metadata.
- `imageRightsConfirmed`: confirm publication rights and review the [illustrations and supplied photos](content-inventory.md).

While that configuration is incomplete, page metadata says `noindex, nofollow`, `/robots.txt` disallows crawling, and `/sitemap.xml` returns 404. No production domain is guessed. Once the configuration is complete, the public routes receive canonical URLs, sharing-image URLs and an XML sitemap using the configured origin. These indexing signals do not restrict access to a publicly deployed preview; set preview access in Netlify.

The generated 1200×630 sharing image is [social-card.png](../frontend/static/social-card.png). If its company text changes, regenerate it with `npm run generate:social-card` after installing Chromium. The public contact path opens the visitor's phone/email application only after live contact data is configured; there is no submission backend or verified delivery state.

## Performance on 2026-12-24

Three local mobile runs per page, medians, with the script below:

| Page | Transfer | Largest paint | Score |
| --- | --- | --- | --- |
| `/` | 204 KB (was 452) | 2.33 s (was 2.93) | 98 |
| `/services` | 167 KB (was 396) | 2.26 s (was 2.63) | 99 |
| `/industries/construction` | 126 KB | 2.11 s | 99 |
| `/site-visit` | 117 KB | 0.62 s | 100 |

Largest paint meets the 2.5 s target everywhere. The homepage is 4 KB over its 200 KB target. `/services` is over its 100 KB target, which a page with five photographs and the shared font cannot meet.

## Performance comparison before the brand refresh

These measurements belong to the earlier guard and drone layout. Repeat the comparison on the target preview with the current local fonts, hero and service imagery before relying on these figures.

Three-run medians (baseline → candidate), measured on the same machine with Chromium 156.0.8078.4:

| Route | Transfer | FCP | LCP | Blocking time | Layout shift | Lighthouse performance |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 5733.4 → 110.6 KB | 1.94 → 0.63s | 1.94 → 1.96s | 0 → 18ms | 0.000 → 0.000 | 98 → 99 |
| `/services` | 85.6 → 70.4 KB | 1.75 → 0.60s | 1.75 → 0.60s | 0 → 0ms | 0.001 → 0.000 | 99 → 100 |

The homepage transfer fell 98.1%; its LCP was effectively unchanged (+21ms), rather than a demonstrated LCP improvement. The former three-photo payload was 5,450,136 bytes; all four new responsive guard/drone variants total 105,526 bytes (98.1% less), and a visitor loads only the selected variants. The unapproved dog highlight and project logos are no longer shipped.

Raw run metrics/settings are in [baseline measurements](ui-performance-baseline.json) and [candidate measurements](ui-performance-candidate.json). The owner chose advisory targets on 2026-10-30: LCP ≤2.5s, CLS ≤0.05, TBT ≤100ms, homepage transfer ≤200 KB and services transfer ≤100 KB under this exact local setup. These targets do not fail CI or block release; the measurement script reports results without enforcing them. They provide headroom over the observed candidate, not a guarantee on an unselected host.

Use a built local preview and repeat the same procedure:

```sh
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
# In another terminal:
npm run measure:performance -- http://127.0.0.1:4173 candidate
```

The script runs Lighthouse 13.6.0 three times per route with mobile simulation (375×812, DPR 1), Lighthouse's simulated network/CPU throttling and fresh navigation storage. Compare medians with the same Chromium version, hardware and settings. Full reports and summaries go into ignored `frontend/reports/performance/` by default. This is a local lab comparison, not field performance or a hosting prediction.

## Before deployment

- Finish the list at the top and pass `check:release`.
- Establish the release owner, preview process, HTTPS/domain configuration and rollback mechanism. A typical rollback is redeploying the previous known-good artifact, but the actual procedure must be confirmed and exercised on the selected host.
- Run the full quality gate on that host's preview. Verify direct requests to every public route, `/?service=event-security#contact`, `/robots.txt`, `/sitemap.xml`, and the social image. Check canonical/indexing behavior against the intended preview/production configuration.
- Review the visible desktop/mobile pages with the owner and get explicit publication authority. Nothing has been deployed yet.

Existing maintenance leads are limited to stale Browserslist data. The unused components that needed Melt UI and Sass are gone. The added development tools update four shared transitive packages (`debug`, `strip-ansi`, `ansi-regex`, `minipass`); application framework versions are unchanged. Dependency modernization remains separate from this UI change.
