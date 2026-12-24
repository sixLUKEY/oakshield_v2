<script lang="ts">
	import { ArrowRight, Phone } from 'lucide-svelte';
	import { site, services, industries, contactIsReady } from '$lib/content';
	import side from '$lib/images/vehicle-side.webp';
	import sideSmall from '$lib/images/vehicle-side-480.webp';

	let { data } = $props();
	const industry = $derived(data.industry);
	const title = $derived(`${industry.title} | ${site.company.name}`);
	const offered = $derived(services.filter(({ id }) => industry.services.includes(id)));
	const others = $derived(industries.filter(({ id }) => id !== industry.id));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={industry.seoDescription} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={industry.seoDescription} />
	<meta property="og:type" content="website" />
</svelte:head>

<section class="intro dark-section">
	<div class="container">
		<div class="intro-copy">
			<h1>{industry.title}</h1>
			<p>{industry.description}</p>
			<div class="actions">
				<a class="button button-gold" href={`/site-visit?site=${industry.id}`}
					>Request a site visit <ArrowRight size={18} aria-hidden="true" /></a
				>
				{#if contactIsReady()}
					<a class="button button-outline" href={`tel:${site.contact.phoneE164}`}
						><Phone size={17} aria-hidden="true" />Call {site.contact.phone}</a
					>
				{/if}
			</div>
		</div>
		<img
			src={side}
			srcset={`${sideSmall} 480w, ${side} 960w`}
			sizes="(max-width: 900px) 100vw, 45vw"
			width="960"
			height="700"
			alt="Side of an Oakshield vehicle with the oak tree shield, a black and gold stripe and unit number OS04"
		/>
	</div>
</section>

<section class="section" aria-labelledby="risks-heading">
	<div class="container">
		<h2 id="risks-heading">What usually goes wrong</h2>
		<div class="risks">
			{#each industry.risks as risk}
				<div>
					<h3>{risk.title}</h3>
					<p>{risk.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section tinted" aria-labelledby="offer-heading">
	<div class="container split">
		<div>
			<h2 id="offer-heading">How we can help</h2>
			<p class="references">
				<strong>{site.clients.title}</strong><br />{industry.clients.join(', ')}
			</p>
		</div>
		<ul class="offer">
			{#each offered as service}
				<li>
					<a href={`/services#${service.id}`}>
						<h3>{service.title}</h3>
						<p>{service.bullets.join(' · ')}</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="section" aria-labelledby="questions-heading">
	<div class="container split">
		<h2 id="questions-heading">Questions we expect</h2>
		<dl>
			{#each industry.questions as { q, a }}
				<div>
					<dt>{q}</dt>
					<dd>{a}</dd>
				</div>
			{/each}
			<div>
				<dt>Which areas do you cover?</dt>
				<dd>{site.company.region}. Call us if you are just outside.</dd>
			</div>
		</dl>
	</div>
</section>

<section class="more" aria-label="Other sites we protect">
	<div class="container">
		{#each others as other}
			<a class="text-link" href={`/industries/${other.id}`}
				>{other.name} <ArrowRight size={18} aria-hidden="true" /></a
			>
		{/each}
	</div>
</section>

<style>
	.intro {
		background: var(--black);
		overflow: hidden;
	}
	.intro .container {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 6%;
	}
	.intro-copy {
		padding-block: clamp(48px, 6vw, 92px);
	}
	h1 {
		font-size: clamp(2.4rem, 4.4vw, 4rem);
		line-height: 1.06;
	}
	.intro p {
		margin-top: 20px;
		max-width: 520px;
		color: var(--on-dark);
		font-size: 1.05rem;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		margin-top: 30px;
	}
	/* The slanted edge and gold line repeat the stripe on the vehicle. */
	.intro img {
		align-self: stretch;
		width: calc(100% + (100vw - min(86vw, 1240px)) / 2);
		max-width: none;
		height: 100%;
		min-height: 380px;
		object-fit: cover;
		object-position: 0 60%;
		clip-path: polygon(20% 0, 100% 0, 100% 100%, 0 100%);
	}
	.risks {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 36px;
		margin-top: 36px;
	}
	.risks > div {
		border-top: 3px solid var(--bronze);
		padding-top: 20px;
	}
	h3 {
		font-size: 1.15rem;
		font-weight: 680;
		letter-spacing: -0.02em;
		line-height: 1.35;
	}
	.risks p,
	.offer p,
	dd,
	.references {
		margin: 8px 0 0;
		color: var(--muted);
		line-height: 1.7;
	}
	.references {
		margin-top: 24px;
	}
	.references strong {
		color: var(--ink);
	}
	.tinted {
		background: var(--paper-deep);
	}
	.split {
		display: grid;
		grid-template-columns: 5fr 7fr;
		gap: 32px 7%;
		align-items: start;
	}
	.offer {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.offer a {
		display: block;
		padding: 20px 0;
		border-bottom: 1px solid var(--line);
		text-decoration: none;
	}
	.offer li:first-child a {
		padding-top: 6px;
	}
	.offer a:hover h3 {
		text-decoration: underline;
	}
	dl {
		margin: 0;
	}
	dl > div {
		padding: 20px 0;
		border-bottom: 1px solid var(--line);
	}
	dl > div:first-child {
		padding-top: 6px;
	}
	dt {
		font-weight: 680;
		line-height: 1.5;
	}
	.more {
		border-top: 1px solid var(--line);
		padding-block: 32px;
	}
	.more .container {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 48px;
	}
	@media (max-width: 900px) {
		.intro .container,
		.split,
		.risks {
			grid-template-columns: 1fr;
		}
		.risks {
			gap: 28px;
		}
		.intro img {
			order: -1;
			width: 100vw;
			height: auto;
			min-height: 0;
			aspect-ratio: 1.6;
			margin-inline: calc(50% - 50vw);
			clip-path: polygon(0 0, 100% 0, 100% 82%, 0 100%);
		}
		.intro .container {
			gap: 0;
		}
		.intro-copy {
			padding-block: 28px 48px;
		}
	}
</style>
