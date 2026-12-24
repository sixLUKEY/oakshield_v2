import { site, publicRoutes } from '$lib/content';
import { productionOrigin, releaseIssues } from '$lib/content/readiness.js';

/** A draft has no sitemap, so there is nothing to build until the release checks pass. */
export const prerender = releaseIssues(site).length === 0;

export function GET() {
	if (releaseIssues(site).length)
		return new Response('Sitemap is unavailable for this draft.', { status: 404 });
	const origin = productionOrigin(site.release.productionUrl);
	const urls = publicRoutes.map((route) => `<url><loc>${origin}${route}</loc></url>`).join('');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
}
