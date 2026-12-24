import fs from 'node:fs/promises';
import path from 'node:path';
import net from 'node:net';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';

const [base = 'http://127.0.0.1:4173', label = 'candidate', output = 'reports/performance'] =
	process.argv.slice(2);
const url = new URL(base);
if (!['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) {
	throw new Error('Run performance checks against a local preview server.');
}
const server = net.createServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
await new Promise((resolve) => server.close(resolve));
const browser = await chromium.launch({
	headless: true,
	args: [`--remote-debugging-port=${port}`]
});
await fs.mkdir(output, { recursive: true });
const summary = {
	label,
	measuredAt: new Date().toISOString(),
	browser: browser.version(),
	runs: []
};
try {
	for (const route of ['/', '/services', '/industries/construction', '/site-visit']) {
		for (let run = 1; run <= 3; run++) {
			const result = await lighthouse(new URL(route, url).href, {
				port,
				logLevel: 'error',
				output: 'json',
				onlyCategories: ['performance'],
				formFactor: 'mobile',
				throttlingMethod: 'simulate',
				screenEmulation: {
					mobile: true,
					width: 375,
					height: 812,
					deviceScaleFactor: 1,
					disabled: false
				}
			});
			if (!result || result.lhr.runtimeError)
				throw new Error(JSON.stringify(result?.lhr.runtimeError));
			const audits = result.lhr.audits;
			const entry = {
				route,
				run,
				lighthouseVersion: result.lhr.lighthouseVersion,
				settings: result.lhr.configSettings,
				performanceScore: result.lhr.categories.performance.score * 100,
				fcpMs: audits['first-contentful-paint'].numericValue,
				lcpMs: audits['largest-contentful-paint'].numericValue,
				tbtMs: audits['total-blocking-time'].numericValue,
				cls: audits['cumulative-layout-shift'].numericValue,
				transferBytes: audits['total-byte-weight'].numericValue
			};
			summary.runs.push(entry);
			await fs.writeFile(
				path.join(output, `${label}-${route.slice(1).replaceAll('/', '-') || 'home'}-${run}.json`),
				result.report
			);
			console.log(
				JSON.stringify({
					label,
					route,
					run,
					score: entry.performanceScore,
					lcpMs: Math.round(entry.lcpMs),
					transferBytes: entry.transferBytes
				})
			);
		}
	}
} finally {
	await browser.close();
}
await fs.writeFile(
	path.join(output, `${label}-summary.json`),
	JSON.stringify(summary, null, 2) + '\n'
);
