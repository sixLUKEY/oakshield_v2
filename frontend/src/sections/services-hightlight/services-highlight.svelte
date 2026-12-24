<script lang="ts">
	import { ArrowRight, ArrowUpRight } from 'lucide-svelte';
	import { services } from '$lib/content';
	import { serviceImages } from '$lib/images/services';
</script>

<section class="section" id="services" aria-labelledby="services-heading">
	<div class="container">
		<div class="section-heading">
			<div>
				<span class="eyebrow">What we do</span>
				<h2 id="services-heading">Our services</h2>
			</div>
			<a class="text-link" href="/services"
				>View all services <ArrowRight size={19} aria-hidden="true" /></a
			>
		</div>
		<div class="service-grid">
			{#each services as service}
				<a class="service-card" href={`/services#${service.id}`}>
					<img
						{...serviceImages[service.id]}
						sizes="(max-width: 620px) 100vw, 50vw"
						width="764"
						height="508"
						loading="lazy"
						alt=""
					/>
					<h3>{service.title}</h3>
					<span><ArrowUpRight size={21} aria-hidden="true" /></span>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.section {
		padding-top: clamp(52px, 4.6vw, 80px);
	}
	.section-heading {
		display: flex;
		justify-content: space-between;
		align-items: end;
		gap: 18px;
		flex-wrap: wrap;
		margin-bottom: 32px;
	}
	h2 {
		margin-top: 12px;
	}
	.text-link {
		padding-bottom: 6px;
		border-bottom: 2px solid var(--gold);
		margin-bottom: 4px;
	}
	.text-link:hover {
		text-decoration: none;
		border-color: var(--ink);
	}
	.service-grid {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 24px;
	}
	.service-card {
		grid-column: span 2;
	}
	.service-card:nth-child(-n + 2) {
		grid-column: span 3;
	}
	.service-card {
		isolation: isolate;
		position: relative;
		overflow: hidden;
		background: var(--ink-soft);
		color: white;
		border-radius: 6px;
		display: flex;
		align-items: end;
		justify-content: space-between;
		min-height: clamp(240px, 20vw, 308px);
		padding: clamp(18px, 1.85vw, 30px);
		gap: 12px;
	}
	img,
	.service-card::before {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: -2;
	}
	img {
		object-fit: cover;
		object-position: center top;
		transition: transform 0.45s ease;
	}
	.service-card::before {
		content: '';
		background: linear-gradient(0deg, #090909f5, #090909b3 26%, transparent 68%);
		z-index: -1;
	}
	.service-card:hover img,
	.service-card:focus-visible img {
		transform: scale(1.045);
	}
	h3 {
		font-size: clamp(1.18rem, 1.6vw, 1.52rem);
		font-weight: 600;
		letter-spacing: -0.035em;
		line-height: 1.2;
		margin-block: 6px;
		overflow-wrap: anywhere;
	}
	.service-card span {
		display: grid;
		place-items: center;
		border: 1px solid #ffffff80;
		border-radius: 50%;
		flex: none;
		width: 40px;
		height: 40px;
		color: var(--gold);
		transition:
			background 0.2s,
			color 0.2s;
	}
	.service-card:is(:hover, :focus-visible) span {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--ink);
	}
	@media (max-width: 1000px) {
		.service-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 18px;
		}
		.service-card,
		.service-card:nth-child(-n + 2) {
			grid-column: auto;
		}
		.service-card:first-child {
			grid-column: 1 / -1;
		}
	}
	@media (max-width: 620px) {
		.service-grid {
			grid-template-columns: 1fr;
			gap: 16px;
		}
		.service-card {
			min-height: 225px;
			padding: 20px;
		}
		.section-heading {
			margin-bottom: 24px;
		}
		.text-link {
			font-size: 0.78rem;
			gap: 6px;
			margin-bottom: 0;
		}
	}
</style>
