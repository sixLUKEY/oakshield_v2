import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import content from '../src/lib/content/site.json' with { type: 'json' };
import {
	contactIsReady,
	emailHref,
	publicRoutes,
	services,
	whatsappHref
} from '../src/lib/content';
import { choose, cleanAnswers, questions, summary, UNSURE } from '../src/lib/site-visit';

const widths = [320, 375, 768, 1440];

for (const width of widths) {
	for (const route of publicRoutes) {
		test(`${route} fits ${width}px and exposes a complete page`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			const errors: string[] = [];
			page.on('pageerror', (error) => errors.push(error.message));
			await page.goto(route);
			await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
			await expect(page.getByRole('main')).toBeVisible();
			await expect(page).toHaveTitle(/Oakshield Security/);
			const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
			expect(overflow).toBeLessThanOrEqual(1);
			const imageDimensions = await page
				.locator('main img')
				.evaluateAll((images) =>
					images.every((image) => image.hasAttribute('width') && image.hasAttribute('height'))
				);
			expect(imageDimensions).toBe(true);
			await expect(page.locator('a button, button a')).toHaveCount(0);
			await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
			// The footer, with the shield on its edge, never covers the page.
			const gap = await page.evaluate(() => {
				const footer = document.querySelector('.site-footer')!;
				const shield = footer.clientTop + parseFloat(getComputedStyle(footer, '::before').top);
				const main = document.querySelector('main')!.getBoundingClientRect();
				return footer.getBoundingClientRect().top + shield - main.bottom;
			});
			expect(gap).toBeGreaterThanOrEqual(-1);
			expect(errors).toEqual([]);
		});
	}
}

for (const route of ['/', '/services']) {
	test(`mobile menu supports keyboard, Escape and navigation from ${route}`, async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(route);
		const toggle = page.getByRole('button', { name: 'Open menu', exact: true });
		const nav = page.getByRole('navigation', { name: 'Main navigation' });
		await expect(nav).toBeHidden();
		await toggle.focus();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
			'aria-expanded',
			'true'
		);
		await page.keyboard.press('Tab');
		await expect(nav.getByRole('link', { name: 'Services', exact: true })).toBeFocused();
		await page.keyboard.press('Escape');
		await expect(toggle).toBeFocused();
		await expect(nav).toBeHidden();
		await toggle.click();
		await nav.getByRole('link', { name: 'About', exact: true }).click();
		await expect(page).toHaveURL('/#about');
		await expect(nav).toBeHidden();
		await expect(page.getByRole('heading', { name: content.about.title })).toBeInViewport();
	});
}

test('skip link and home anchors remain clear of the sticky header', async ({ page }) => {
	await page.goto('/services');
	await page.keyboard.press('Tab');
	await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('main')).toBeFocused();
	for (const anchor of ['Industries', 'About', 'Contact']) {
		await page
			.getByRole('navigation', { name: 'Main navigation' })
			.getByRole('link', { name: anchor, exact: true })
			.click();
		await expect(page).toHaveURL(`/#${anchor.toLowerCase()}`);
		const heading = page.locator(`#${anchor.toLowerCase()} h2`);
		await expect(heading).toBeInViewport();
		await expect
			.poll(async () => {
				const top = await heading.evaluate((element) => element.getBoundingClientRect().top);
				const headerBottom = await page
					.locator('header')
					.evaluate((element) => element.getBoundingClientRect().bottom);
				return top >= headerBottom;
			})
			.toBe(true);
	}
});

test('homepage links reach the industries, services and values', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Scroll to industries' }).click();
	await expect(page.locator('#industries h2')).toBeInViewport();
	for (const service of content.services) {
		const card = page.locator('#services').getByRole('link', { name: service.title, exact: true });
		await expect(card).toHaveAttribute('href', `/services#${service.id}`);
		await expect(card.locator('img')).toHaveAttribute('src', /.+/);
	}
	await page.goto('/services');
	await page.goto('/#values');
	await expect(page.locator('#values')).toBeInViewport();
	for (const industry of content.industries) {
		await page.goto('/#industries');
		await page.locator('#industries').getByRole('link', { name: industry.name }).click();
		await expect(page).toHaveURL(`/industries/${industry.id}`);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(industry.title);
	}
});

test('every service leads to a request that remembers it', async ({ page }) => {
	for (const service of content.services) {
		await page.goto(`/services#${service.id}`);
		await page
			.locator(`#${service.id}`)
			.getByRole('link', { name: 'Request a site visit' })
			.click();
		await expect(page).toHaveURL(`/site-visit?service=${service.id}`);
		await expect(page.getByText(`About: ${service.title}`)).toBeVisible();
		await page.goto(`/?service=${service.id}#contact`);
		await expect(page.locator('.service-context strong')).toHaveText(service.title);
	}
});

test('drones are not offered, and old drone links still work', async ({ page }) => {
	for (const route of publicRoutes) {
		await page.goto(route);
		await expect(page.getByText(/drone|aerial/i)).toHaveCount(0);
	}
	await page.goto('/services#drone-surveillance');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await page.goto('/?service=drone-surveillance#contact');
	await expect(page.locator('.service-context')).toHaveCount(0);
});

test('client names move, pause, and stay readable without movement', async ({ page }) => {
	await page.goto('/');
	const track = page.locator('.clients .track');
	const position = () => track.evaluate((element) => element.getBoundingClientRect().x);
	const start = await position();
	await expect.poll(position).toBeLessThan(start);
	await page.getByRole('button', { name: 'Pause client names' }).press('Enter');
	await expect(page.getByRole('button', { name: 'Move client names' })).toBeFocused();
	await expect
		.poll(() => track.evaluate((element) => getComputedStyle(element).animationPlayState))
		.toBe('paused');
	// The browser finishes the frame in progress before it stops.
	await page.waitForTimeout(200);
	const stopped = await position();
	await page.waitForTimeout(200);
	expect(await position()).toBe(stopped);
	await expect(page.locator('.clients').getByRole('listitem')).toHaveCount(
		content.clients.names.length
	);

	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 320, height: 800 });
	await expect(page.locator('.clients button')).toBeHidden();
	for (const item of await page.locator('.clients').getByRole('listitem').all()) {
		const box = (await item.boundingBox())!;
		expect(box.x).toBeGreaterThanOrEqual(0);
		expect(box.x + box.width).toBeLessThanOrEqual(320);
	}
});

test('the menu highlights the section on screen', async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto('/');
	const nav = page.getByRole('navigation', { name: 'Main navigation' });
	const current = nav.locator('[aria-current]');
	await expect(current).toHaveText('Home');
	const sections = { industries: 'Industries', services: 'Services', about: 'About' };
	const scrollTo = (id: string) =>
		page.evaluate((id) => {
			const top = document.getElementById(id)!.getBoundingClientRect().top + window.scrollY;
			window.scrollTo({ top: top - 100, behavior: 'instant' });
		}, id);
	for (const [id, name] of Object.entries(sections)) {
		await scrollTo(id);
		await expect(current).toHaveText(name);
	}
	await page.evaluate(() =>
		window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
	);
	await expect(current).toHaveText('Contact');
	await scrollTo('industries');
	await expect(current).toHaveText('Industries');

	await nav.getByRole('link', { name: 'About', exact: true }).click();
	await expect(current).toHaveText('About');
	await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
	await expect(current).toHaveText('Home');

	await page.goto('/industries/schools');
	await expect(current).toHaveText('Industries');
	await page.goto('/services');
	await expect(current).toHaveText('Services');

	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto('/');
	await scrollTo('about');
	const position = await page.evaluate(() => window.scrollY);
	// A locator click scrolls the page to centre the sticky button, so click where a visitor would.
	const toggle = (await page.getByRole('button', { name: 'Open menu' }).boundingBox())!;
	await page.mouse.click(toggle.x + toggle.width / 2, toggle.y + toggle.height / 2);
	await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();
	await expect(current.filter({ visible: true })).toHaveText('About');
	expect(await page.evaluate(() => window.scrollY)).toBe(position);
});

test('contact links use the confirmed numbers and never claim delivery', async ({ page }) => {
	const { contact } = content;
	await page.goto('/#contact');
	const details = page.locator('.contact-details');
	await expect(details.getByRole('link', { name: contact.phone })).toHaveAttribute(
		'href',
		`tel:${contact.phoneE164}`
	);
	await expect(details.getByRole('link', { name: contact.officePhone })).toHaveAttribute(
		'href',
		`tel:${contact.officePhoneE164}`
	);
	await expect(details.getByRole('link', { name: contact.email })).toHaveAttribute(
		'href',
		/^mailto:/
	);
	const digits = (value: string) => value.replace(/\D/g, '').replace(/^0/, '27');
	expect(`+${digits(contact.phone)}`).toBe(contact.phoneE164);
	expect(`+${digits(contact.officePhone)}`).toBe(contact.officePhoneE164);
	await expect(page.getByText(/Sample details|enquiry sent|message sent/i)).toHaveCount(0);
	await expect(page.getByRole('link', { name: 'WhatsApp' })).toHaveCount(
		contact.whatsappE164 ? 1 : 0
	);
});

test('the phone bar stays in reach without covering the end of the page', async ({ page }) => {
	for (const width of [320, 375]) {
		await page.setViewportSize({ width, height: 700 });
		await page.goto('/');
		const bar = page.getByRole('navigation', { name: 'Quick contact' });
		await expect(bar).toBeInViewport();
		await expect(bar.getByRole('link', { name: 'Call' })).toHaveAttribute('href', /^tel:/);
		await page.evaluate(() => window.scrollTo({ top: 1e6, behavior: 'instant' }));
		await expect(async () => {
			const end = await page.locator('.footer-bottom').boundingBox();
			const top = (await bar.boundingBox())!.y;
			expect(end!.y + end!.height).toBeLessThanOrEqual(top);
		}).toPass();
	}
	await page.setViewportSize({ width: 1440, height: 900 });
	await expect(page.getByRole('navigation', { name: 'Quick contact' })).toBeHidden();
});

test('a site visit can be requested, changed, reloaded and copied', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto('/site-visit?site=construction&service=cctv-surveillance');
	const h1 = page.getByRole('heading', { level: 1 });
	const go = page.getByRole('button', { name: 'Continue' });
	await expect(page.getByLabel('Construction sites')).toBeChecked();
	await go.click();
	await expect(h1).toHaveText('Where is it?');
	await expect(h1).toBeFocused();
	await go.click();
	await expect(page.getByRole('alert')).toHaveText('Choose an answer to continue.');
	await page.getByLabel('Somewhere else').check();
	await expect(page.getByText('We mainly work in')).toBeVisible();
	await page.getByLabel('Atlantis or Mamre').check();
	await go.click();
	await page.getByLabel(UNSURE).check();
	await page.getByLabel('Nights').check();
	await expect(page.getByLabel(UNSURE)).not.toBeChecked();
	await page.getByLabel('Weekends').check();
	await page.goBack();
	await expect(page.getByLabel('Atlantis or Mamre')).toBeChecked();
	await go.click();
	await expect(page.getByLabel('Weekends')).toBeChecked();
	await go.click();
	await page.getByLabel('Later').check();
	await go.click();
	await page.getByLabel('Email').check();
	await go.click();
	await expect(h1).toHaveText('Check your details');
	await expect(page.getByText('Nothing has been sent yet.')).toBeVisible();
	expect(
		(await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
			.violations
	).toEqual([]);
	await page.getByRole('button', { name: 'Change start' }).click();
	await page.getByLabel('In the next month').check();
	await go.click();
	await expect(h1).toHaveText('Check your details');
	await page.getByRole('button', { name: 'Copy only' }).click();
	await expect(page.getByRole('status')).toContainText('Copied.');
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
		[
			'Site visit request',
			'Service: CCTV and surveillance',
			'Site: Construction sites',
			'Area: Atlantis or Mamre',
			'Cover: Nights, Weekends',
			'Start: In the next month',
			'Reply by: Email'
		].join('\n')
	);
	expect(page.url()).not.toMatch(/Atlantis|Nights|month|Email/i);
	await page.goto('/site-visit');
	await expect(page.getByLabel('Construction sites')).toBeChecked();
});

test('a refused clipboard shows text that can be selected', async ({ page }) => {
	await page.addInitScript(() => {
		Object.defineProperty(navigator, 'clipboard', {
			value: { writeText: () => Promise.reject(new Error('blocked')) }
		});
		sessionStorage.setItem('oakshield-site-visit', '{"site":["<b>x</b>"],"area":"bad"}');
	});
	await page.goto('/site-visit?service=unknown');
	for (const { options } of questions) {
		await page.getByLabel(options[0], { exact: true }).check();
		await page.getByRole('button', { name: 'Continue' }).click();
	}
	await page.getByRole('button', { name: 'Copy and open email' }).click();
	await expect(page.getByLabel('Your details')).toHaveValue(/^Site visit request\nSite:/);
	await expect(page).toHaveURL('/site-visit?service=unknown');
});

test('without scripts the request page gives the questions and the numbers', async ({
	browser,
	baseURL
}) => {
	const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
	const page = await context.newPage();
	await page.goto('/site-visit');
	await expect(page.getByText('When should it start?')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Continue' })).toBeHidden();
	await expect(page.getByRole('link', { name: content.contact.officePhone })).toBeVisible();
	await context.close();
});

test('site visit answers ignore unknown values and keep unsure on its own', () => {
	const cover = questions.find(({ id }) => id === 'cover')!;
	expect(choose(cover, ['Nights'], UNSURE, true)).toEqual([UNSURE]);
	expect(choose(cover, [UNSURE], 'Nights', true)).toEqual(['Nights']);
	expect(choose(cover, ['Nights', 'Weekends'], 'Nights', false)).toEqual(['Weekends']);
	expect(cleanAnswers(null)).toEqual({});
	expect(cleanAnswers({ area: ['Cape Town', 'West Coast', 'x'], other: ['y'] })).toEqual({
		area: ['Cape Town']
	});
	expect(summary({}, 'unknown')).not.toContain('Service:');
});

test('each industry names only known services and clients', () => {
	for (const industry of content.industries) {
		for (const id of industry.services) expect(services.map((s) => s.id)).toContain(id);
		for (const name of industry.clients) expect(content.clients.names).toContain(name);
	}
	expect(new Set(content.industries.flatMap((i) => i.clients)).size).toBe(
		content.clients.names.length
	);
});

test('reduced motion and 200% text enlargement retain usable layouts', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize({ width: 768, height: 900 });
	for (const route of publicRoutes) {
		await page.goto(route);
		expect(
			await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior)
		).toBe('auto');
		await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
		).toBeLessThanOrEqual(1);
	}
});

for (const route of publicRoutes) {
	for (const width of [375, 1440]) {
		test(`accessibility scan of ${route} at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto(route);
			const results = await new AxeBuilder({ page })
				.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
				.analyze();
			expect(
				results.violations.map(({ id, nodes }) => ({
					id,
					nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary }))
				}))
			).toEqual([]);
			if (width === 375) {
				await page.getByRole('button', { name: 'Open menu' }).click();
				const openResults = await new AxeBuilder({ page })
					.withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
					.analyze();
				expect(
					openResults.violations.map(({ id, nodes }) => ({
						id,
						nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary }))
					}))
				).toEqual([]);
			}
		});
	}
}

test('save desktop and narrow layout review images', async ({ page }, testInfo) => {
	for (const width of [375, 1440]) {
		await page.setViewportSize({ width, height: 1000 });
		for (const route of publicRoutes) {
			await page.goto(route);
			await page
				.locator('main img')
				.evaluateAll((images) => images.forEach((image) => image.setAttribute('loading', 'eager')));
			await page.locator('main img').evaluateAll(async (images) => {
				await Promise.all(images.map((image) => (image as HTMLImageElement).decode()));
			});
			await page.screenshot({
				path: testInfo.outputPath(`${route.slice(1).replaceAll('/', '-') || 'home'}-${width}.png`),
				fullPage: true
			});
		}
	}
});

test('contact activation requires a live status and usable destinations', () => {
	const live = {
		...content.contact,
		status: 'live',
		phoneE164: '+27210000000',
		email: 'owner@approved-business.co.za'
	};
	expect(contactIsReady(live)).toBe(true);
	expect(contactIsReady({ ...live, status: 'placeholder' })).toBe(false);
	for (const email of [
		'security@example.com',
		'contact@company.invalid',
		'contact@demo.test',
		'contact@demo.example',
		'invalid'
	]) {
		expect(contactIsReady({ ...live, email })).toBe(false);
	}
	expect(contactIsReady({ ...live, phoneE164: '021 000 0000' })).toBe(false);
	expect(whatsappHref({ ...live, whatsappE164: '' })).toBeUndefined();
	expect(whatsappHref({ ...live, whatsappE164: '+27820000000' })).toBe('https://wa.me/27820000000');
	const draft = new URL(emailHref(services[0]));
	expect(draft.searchParams.get('subject')).toBe(`Security enquiry: ${services[0].title}`);
});

test('missing pages provide a usable return path', async ({ page }) => {
	const response = await page.goto('/not-a-real-page');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Let’s find your way back.');
	await page.getByRole('link', { name: 'Back to home', exact: true }).click();
	await expect(page).toHaveURL('/');
});

test('the draft stays out of search until the owner approves it', async ({ page, request }) => {
	test.skip(
		content.release.contentApproved && content.release.imageRightsConfirmed,
		'The release is approved.'
	);
	await page.goto('/');
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
	await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
	const robots = await request.get('/robots.txt');
	expect(await robots.text()).toBe('User-agent: *\nDisallow: /\n');
	expect((await request.get('/sitemap.xml')).status()).toBe(404);
	expect((await request.get('/social-card.png')).status()).toBe(200);
	expect((await request.get('/industries/unknown')).status()).toBe(404);
});
