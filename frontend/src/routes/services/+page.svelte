<script lang="ts">
	import { ArrowDown, ArrowRight, Check } from 'lucide-svelte';
	import { services, site, enquiryHref } from '$lib/content';
	import { serviceImages } from '$lib/images/services';
	import ServiceIcon from '../../components/service-icon.svelte';
</script>

<svelte:head>
	<title>{site.seo.servicesTitle}</title>
	<meta name="description" content={site.seo.servicesDescription} />
	<meta property="og:title" content={site.seo.servicesTitle} />
	<meta property="og:description" content={site.seo.servicesDescription} />
	<meta property="og:type" content="website" />
</svelte:head>

<section class="services-intro dark-section">
	<div class="container">
		<span class="eyebrow">{site.company.name}</span>
		<h1>Our <span>services</span></h1>
		<p>Explore security options for your site or event in {site.company.region}.</p>
	</div>
</section>

<div class="container services-content">
	<nav class="service-index" aria-label="Choose a service">
		{#each services as service}
			<a href={`#${service.id}`}>
				<ServiceIcon name={service.icon} size={24} />
				{service.title}
				<ArrowDown size={16} aria-hidden="true" />
			</a>
		{/each}
	</nav>
	{#each services as service}
		<section id={service.id} class="service-detail" aria-labelledby={`${service.id}-heading`}>
			<img
				{...serviceImages[service.id]}
				sizes="(max-width: 800px) 100vw, 45vw"
				width="764"
				height="508"
				loading="lazy"
				alt=""
			/>
			<div class="detail-copy">
				<h2 id={`${service.id}-heading`}>{service.title}</h2>
				<p>{service.description}</p>
				<ul>
					{#each service.bullets as bullet}<li>
							<Check size={16} aria-hidden="true" />{bullet}
						</li>{/each}
				</ul>
				<a
					class="text-link"
					href={enquiryHref(service)}
					aria-label={`Request a site visit about ${service.title}`}
					>Request a site visit <ArrowRight size={18} aria-hidden="true" /></a
				>
			</div>
		</section>
	{/each}
	<div class="service-callout dark-section">
		<div>
			<span class="eyebrow">Start with a conversation</span>
			<h2>Not sure where to begin?</h2>
			<p>Tell us what you need to protect. You do not need to know which service fits.</p>
		</div>
		<a class="button button-gold" href="/site-visit"
			>Request a site visit <ArrowRight size={18} aria-hidden="true" /></a
		>
	</div>
</div>

<style>
	.services-intro {
		background: var(--black);
		overflow: hidden;
	}
	.services-intro .container {
		position: relative;
		isolation: isolate;
		padding-block: clamp(52px, 5vw, 84px);
	}
	.services-intro .container::before {
		content: '';
		position: absolute;
		inset: 0 0 0 auto;
		width: 46%;
		background: url('$lib/brand/shield.svg') right center / auto 84% no-repeat;
		opacity: 1;
		z-index: -1;
	}
	h1 {
		font-size: clamp(3rem, 6vw, 5rem);
		line-height: 1.08;
		margin-top: 16px;
	}
	h1 span {
		color: var(--gold);
	}
	.services-intro p {
		margin-top: 20px;
		max-width: 490px;
		color: var(--on-dark);
		font-size: 1.05rem;
	}
	.services-content {
		padding-bottom: 80px;
	}
	.service-index {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0 36px;
		padding: 24px 0;
	}
	.service-index a {
		display: flex;
		gap: 14px;
		align-items: center;
		padding: 20px 0;
		border-bottom: 1px solid var(--line);
		font-size: 0.94rem;
		font-weight: 570;
	}
	.service-index :global(svg) {
		color: var(--gold-ink);
		flex-shrink: 0;
	}
	.service-index :global(svg:last-child) {
		margin-left: auto;
		color: var(--ink);
	}
	.service-index a:hover {
		color: var(--gold-ink);
		border-color: var(--bronze);
	}
	.service-detail {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 7%;
		padding: 64px 0;
	}
	.service-detail + .service-detail {
		border-top: 1px solid var(--line);
	}
	.service-detail img {
		width: 100%;
		aspect-ratio: 1.45;
		object-fit: cover;
		object-position: center top;
		border-radius: 6px;
	}
	.detail-copy h2 {
		font-size: clamp(1.9rem, 3vw, 2.75rem);
		line-height: 1.13;
		margin: 0 0 16px;
	}
	.detail-copy p {
		color: var(--muted);
	}
	ul {
		display: grid;
		gap: 8px;
		margin: 20px 0 28px;
	}
	li {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 0.92rem;
	}
	li :global(svg) {
		color: var(--gold-ink);
		flex-shrink: 0;
	}
	.text-link {
		border-bottom: 2px solid var(--gold);
		padding-bottom: 5px;
	}
	.service-callout {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 40px;
		padding: 48px;
		margin-top: 24px;
		border-radius: 6px;
	}
	.service-callout h2 {
		font-size: clamp(2rem, 3vw, 2.6rem);
		margin: 16px 0;
	}
	.service-callout p {
		color: var(--on-dark);
	}
	.service-callout .button {
		flex-shrink: 0;
	}
	@media (max-width: 1000px) {
		.service-index {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0 22px;
		}
		.service-detail {
			gap: 32px;
		}
		.service-callout {
			padding: 32px;
		}
	}
	@media (max-width: 800px) {
		.service-detail {
			grid-template-columns: 1fr;
			gap: 28px;
			padding: 40px 0;
		}
		.service-callout {
			align-items: start;
			flex-direction: column;
			gap: 24px;
			padding: 28px 24px;
		}
		.service-callout .button {
			width: 100%;
		}
		.services-intro .container::before {
			width: 70%;
			right: -18%;
			opacity: 0.36;
		}
	}
	@media (max-width: 620px) {
		.service-index {
			grid-template-columns: 1fr;
			padding-bottom: 4px;
		}
		.service-index a {
			padding: 16px 0;
		}
	}
</style>
