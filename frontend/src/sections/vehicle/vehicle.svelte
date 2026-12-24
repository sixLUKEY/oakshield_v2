<script lang="ts">
	import { Check } from 'lucide-svelte';
	import { site } from '$lib/content';
	import front from '$lib/images/vehicle-front.webp';
	import frontSmall from '$lib/images/vehicle-front-480.webp';
</script>

<section class="livery dark-section" aria-labelledby="vehicle-heading">
	<div class="container">
		<div class="livery-copy">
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
			sizes="(max-width: 900px) 100vw, 50vw"
			width="900"
			height="600"
			loading="lazy"
			alt="Bonnet of an Oakshield vehicle with the oak tree shield, gold stripes and the company name"
		/>
	</div>
</section>

<style>
	h2 {
		margin-top: 16px;
	}
	p {
		margin-top: 20px;
		color: var(--on-dark);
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
		color: var(--gold);
		flex-shrink: 0;
	}
	/* A taller photo and a flatter edge keep the whole shield in view. */
	@media (max-width: 900px) {
		.livery img {
			aspect-ratio: 1.4;
			clip-path: polygon(0 0, 100% 0, 100% 91%, 0 100%);
		}
	}
</style>
