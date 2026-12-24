import { site } from '$lib/content';
import { productionOrigin, releaseIssues } from '$lib/content/readiness.js';

export const prerender = true;

export function GET() {
	const ready = releaseIssues(site).length === 0;
	const origin = productionOrigin(site.release.productionUrl);
	const body = ready
		? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
		: 'User-agent: *\nDisallow: /\n';
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
