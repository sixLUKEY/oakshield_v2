import fs from 'node:fs/promises';
import { chromium } from '@playwright/test';
import content from '../src/lib/content/site.json' with { type: 'json' };
async function asset(path) {
	return (await fs.readFile(new URL(path, import.meta.url))).toString('base64');
}
const shield = await asset('../src/lib/brand/shield.svg');
const oakshield = await asset('../src/lib/brand/oakshield.svg');
const security = await asset('../src/lib/brand/security.svg');
const inter = await asset('../static/fonts/inter.woff2');
const escape = (value) =>
	value.replace(
		/[&<>"']/g,
		(char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
	);
const browser = await chromium.launch({ headless: true });
try {
	const page = await browser.newPage({
		viewport: { width: 1200, height: 630 },
		deviceScaleFactor: 1
	});
	await page.setContent(
		`<!doctype html><html><head><style>
		@font-face{font-family:Inter;src:url(data:font/woff2;base64,${inter});font-weight:100 900}
		body{margin:0;height:630px;box-sizing:border-box;background:#0d0d0d url(data:image/svg+xml;base64,${shield}) right 72px center / 400px auto no-repeat;color:white;font-family:Inter,sans-serif;padding:64px}
		.brand{display:flex;gap:16px}
		.brand img{height:26px}
		h1{font-size:108px;line-height:1;letter-spacing:-.045em;font-weight:680;margin:72px 0 56px}
		h1 span{display:block;color:#e6b450}
		p{font-size:22px;color:#d5d3cf}
		</style></head><body>
		<div class="brand"><img src="data:image/svg+xml;base64,${oakshield}" alt=""><img src="data:image/svg+xml;base64,${security}" alt=""></div>
		<h1>${escape(content.hero.title)} <span>${escape(content.hero.accent)}</span></h1>
		<p>${escape(content.company.region)}</p></body></html>`
	);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: new URL('../static/social-card.png', import.meta.url).pathname });
} finally {
	await browser.close();
}
