<script lang="ts">
	import { Check } from 'lucide-svelte';
	import { site } from '$lib/content';
	import front from '$lib/images/vehicle-front.webp';
	import frontSmall from '$lib/images/vehicle-front-480.webp';
</script>

<section class="vehicle" aria-labelledby="vehicle-heading">
	<div class="container">
		<div class="copy">
			<span class="eyebrow">{site.vehicle.eyebrow}</span>
			<h2 id="vehicle-heading">{site.vehicle.title}</h2>
			<p>{site.vehicle.description}</p>
			<ul>
				{#each site.vehicle.facts as fact}
					<li><Check size={18} aria-hidden="true" />{fact}</li>
				{/each}
			</ul>
		</div>
		<img
			src={front}
			srcset={`${frontSmall} 480w, ${front} 900w`}
			sizes="(max-width: 800px) 100vw, 50vw"
			width="900"
			height="600"
			loading="lazy"
			alt="Bonnet of an Oakshield vehicle with the oak tree shield, gold stripes and the company name"
		/>
	</div>
</section>

<style>
	/* A faint echo of the stripe on the doors. It shows only above and below the photo. */
	.vehicle {
		background: linear-gradient(
			118deg,
			var(--paper) 64%,
			#f0dfbd 64% 64.4%,
			var(--paper-deep) 64.4%
		);
		overflow: hidden;
		border-block: 1px solid var(--line);
	}
	.container {
		display: grid;
		grid-template-columns: 5fr 7fr;
		align-items: center;
		gap: 7%;
		padding-block: clamp(56px, 6vw, 96px);
	}
	h2 {
		margin-top: 16px;
	}
	p {
		margin-top: 20px;
		color: var(--muted);
	}
	ul {
		display: grid;
		gap: 10px;
		list-style: none;
		margin: 24px 0 0;
		padding: 0;
	}
	li {
		display: flex;
		gap: 12px;
		align-items: center;
		font-weight: 600;
	}
	li :global(svg) {
		color: var(--gold-ink);
		flex-shrink: 0;
	}
	img {
		width: 100%;
		height: auto;
		border-bottom: 5px solid var(--gold);
	}
	@media (max-width: 800px) {
		.vehicle {
			background: var(--paper);
		}
		.container {
			grid-template-columns: 1fr;
			gap: 32px;
			padding-top: 0;
		}
		img {
			order: -1;
			width: 100vw;
			max-width: none;
			margin-inline: calc(50% - 50vw);
		}
	}
</style>
