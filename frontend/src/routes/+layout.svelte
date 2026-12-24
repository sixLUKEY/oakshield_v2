<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { Menu, X } from 'lucide-svelte';
	import Brand from '../components/brand.svelte';
	import ContactBar from '../components/contact-bar.svelte';
	import Footer from '../components/footer.svelte';
	import { site, publicRoutes } from '$lib/content';
	import { productionOrigin, releaseIssues } from '$lib/content/readiness.js';

	let { children } = $props();

	let menuOpen = $state(false);
	let menuButton: HTMLButtonElement;
	const origin = productionOrigin(site.release.productionUrl);
	const releaseReady = releaseIssues(site).length === 0;
	const routes = [
		{ name: 'Services', path: '/services', section: 'services' },
		{ name: 'Industries', path: '/#industries', section: 'industries' },
		{ name: 'About', path: '/#about', section: 'about' },
		{ name: 'Contact', path: '/#contact', section: 'contact' }
	];
	/** The homepage section being read. Empty at the top of the page and on other pages. */
	let section = $state('');
	const business = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: site.company.name,
		legalName: site.company.legalName,
		slogan: site.company.tagline,
		url: origin,
		image: `${origin}/social-card.png`,
		telephone: site.contact.phoneE164,
		email: site.contact.email,
		address: site.contact.address,
		areaServed: site.company.region
	}).replaceAll('<', '\\u003c');

	function closeMenu(returnFocus = false) {
		menuOpen = false;
		if (returnFocus) menuButton?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) closeMenu(true);
	}

	/** Finds the last menu section that starts above a line a third of the way down the window. */
	function followSection() {
		if (page.url.pathname !== '/') {
			section = '';
			return;
		}
		const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
		const line = atEnd ? window.innerHeight : window.innerHeight / 3;
		let start = -Infinity;
		let current = '';
		for (const route of routes) {
			const top = document.getElementById(route.section)?.getBoundingClientRect().top;
			if (top !== undefined && top <= line && top > start) {
				start = top;
				current = route.section;
			}
		}
		section = current;
	}

	function currentLink(route: (typeof routes)[number]) {
		const path = page.url.pathname;
		if (path === '/') return section === route.section ? 'location' : undefined;
		if (path === route.path) return 'page';
		return path.startsWith(`/${route.section}/`) ? 'true' : undefined;
	}

	afterNavigate(() => {
		closeMenu();
		followSection();
	});
</script>

<svelte:head>
	<meta property="og:site_name" content={site.company.name} />
	<meta property="og:locale" content="en_ZA" />
	<meta name="robots" content={releaseReady ? 'index, follow' : 'noindex, nofollow'} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if origin && publicRoutes.includes(page.url.pathname)}
		<link rel="canonical" href={`${origin}${page.url.pathname}`} />
		<meta property="og:url" content={`${origin}${page.url.pathname}`} />
		<meta property="og:image" content={`${origin}/social-card.png`} />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={`${site.company.name}: ${site.company.tagline}`} />
	{/if}
	{#if releaseReady && page.url.pathname === '/'}
		{@html `<script type="application/ld+json">${business}<` + '/script>'}
	{/if}
</svelte:head>

<svelte:window
	onkeydown={handleKeydown}
	onscroll={followSection}
	onresize={() => {
		closeMenu();
		followSection();
	}}
/>

<a class="skip-link" href="#main-content">Skip to content</a>
<header class="site-header">
	<div class="container header-inner">
		<Brand />
		<button
			class="menu-toggle"
			bind:this={menuButton}
			type="button"
			aria-expanded={menuOpen}
			aria-controls="primary-navigation"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}<X size={22} aria-hidden="true" />{:else}<Menu
					size={22}
					aria-hidden="true"
				/>{/if}
			<span>{menuOpen ? 'Close menu' : 'Open menu'}</span>
		</button>
		<nav id="primary-navigation" aria-label="Main navigation" class:menu-open={menuOpen}>
			<a
				class="home-link"
				href="/"
				aria-current={page.url.pathname === '/' && !section ? 'page' : undefined}>Home</a
			>
			{#each routes as route}
				<a href={route.path} aria-current={currentLink(route)} onclick={() => closeMenu()}
					>{route.name}</a
				>
			{/each}
			<a class="button button-gold header-cta" href="/site-visit" onclick={() => closeMenu()}>
				Request a site visit
			</a>
		</nav>
	</div>
</header>

<main id="main-content" tabindex="-1">{@render children()}</main>
<Footer />
{#if page.url.pathname !== '/site-visit'}<ContactBar />{/if}
