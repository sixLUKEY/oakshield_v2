<script lang="ts">
	import { ArrowDown, ArrowRight, MapPin, Phone } from 'lucide-svelte';
	import { site, contactIsReady } from '$lib/content';
	import panorama from '$lib/images/cape-town.webp';
	import panoramaMedium from '$lib/images/cape-town-1280.webp';
	import portrait from '$lib/images/cape-town-mobile.webp';
	import portraitSmall from '$lib/images/cape-town-750.webp';
</script>

<section class="hero dark-section" aria-labelledby="hero-heading">
	<picture>
		<source
			media="(max-width: 700px)"
			srcset={`${portraitSmall} 750w, ${portrait} 1063w`}
			sizes="100vw"
		/>
		<img
			src={panorama}
			srcset={`${panoramaMedium} 1280w, ${panorama} 1920w`}
			sizes="(max-width: 700px) 100vw, 80vw"
			width="1920"
			height="1080"
			fetchpriority="high"
			alt="Table Mountain seen across the bay at sunset"
		/>
	</picture>
	<div class="container hero-inner">
		<div class="hero-copy">
			<span class="eyebrow">{site.hero.eyebrow}</span>
			<h1 id="hero-heading">{site.hero.title} <span>{site.hero.accent}</span></h1>
			<p>{site.hero.description}</p>
			<div class="hero-actions">
				<a class="button button-gold" href="/site-visit"
					>{site.hero.primaryAction}<ArrowRight size={18} aria-hidden="true" /></a
				>
				{#if contactIsReady()}
					<a class="button button-outline" href={`tel:${site.contact.phoneE164}`}
						><Phone size={17} aria-hidden="true" />{site.hero.secondaryAction}
						{site.contact.phone}</a
					>
				{:else}
					<a class="button button-outline" href="/services">Explore services</a>
				{/if}
			</div>
		</div>
		<div class="hero-bottom">
			<span><MapPin size={17} aria-hidden="true" />{site.company.region}</span>
			<a href="#industries" aria-label="Scroll to industries"
				><ArrowDown size={20} aria-hidden="true" /></a
			>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		background: var(--black);
		isolation: isolate;
	}
	picture,
	img,
	picture::after {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	picture {
		z-index: -1;
	}
	/* On wide screens the photo fills the right side, so that the mountain stays clear of the text. */
	@media (min-width: 701px) {
		picture {
			left: auto;
			right: 0;
			width: 80%;
		}
	}
	img {
		object-fit: cover;
		object-position: center 30%;
	}
	picture::after {
		content: '';
		background: linear-gradient(
				90deg,
				var(--black) 0%,
				rgba(13, 13, 13, 0.72) 26%,
				transparent 62%
			),
			linear-gradient(0deg, rgba(8, 8, 8, 0.68), transparent 26%);
	}
	.hero-inner {
		min-height: clamp(580px, 45vw, 760px);
		display: flex;
		flex-direction: column;
	}
	.hero-copy {
		margin-block: auto;
		padding: clamp(56px, 5.6vw, 90px) 0 44px;
	}
	h1 {
		font-size: clamp(4rem, 6.75vw, 6.75rem);
		line-height: 0.99;
		margin-top: 24px;
		letter-spacing: -0.045em;
	}
	h1 span {
		display: block;
		color: var(--gold);
	}
	.hero-copy p {
		max-width: min(490px, 44vw);
		margin-top: 24px;
		color: #e5e4e1;
		font-size: clamp(1rem, 1.28vw, 1.16rem);
		line-height: 1.6;
	}
	.hero-actions {
		display: flex;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
		margin-top: 32px;
	}
	.button {
		gap: 20px;
		padding: 16px 24px;
	}
	.hero-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 30px;
	}
	.hero-bottom span {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 0.82rem;
		font-weight: 500;
		color: #e5e4e1;
	}
	.hero-bottom span :global(svg) {
		color: var(--gold);
		flex-shrink: 0;
	}
	.hero-bottom a {
		border-radius: 50%;
		width: 44px;
		height: 44px;
		border: 1px solid #ffffff80;
		display: grid;
		place-items: center;
	}
	.hero-bottom a:hover {
		color: var(--gold);
		border-color: currentColor;
	}
	@media (min-width: 701px) and (max-width: 1060px) {
		.hero-inner {
			min-height: 530px;
		}
		.hero-copy p {
			max-width: 49vw;
		}
		.button {
			gap: 12px;
			padding: 14px 16px;
		}
		.hero-actions {
			gap: 12px;
		}
	}
	@media (max-width: 700px) {
		picture {
			height: clamp(310px, 78vw, 410px);
		}
		img {
			object-position: center;
		}
		picture::after {
			background: linear-gradient(transparent 50%, var(--black) 100%);
		}
		.hero-copy {
			padding: clamp(255px, 64vw, 335px) 0 32px;
		}
		h1 {
			font-size: clamp(3.1rem, 12.6vw, 4.6rem);
			margin-top: 16px;
		}
		.hero-copy p {
			max-width: 480px;
			margin-top: 18px;
		}
		.hero-actions {
			gap: 10px;
			margin-top: 24px;
		}
		.button {
			gap: 10px;
			padding: 14px;
			font-size: 0.84rem;
		}
		.hero-bottom span {
			font-size: 0.76rem;
		}
		.hero-bottom a {
			display: none;
		}
	}
	@media (max-width: 374px) {
		.button {
			padding-inline: 10px;
			font-size: 0.77rem;
			gap: 6px;
		}
	}
</style>
