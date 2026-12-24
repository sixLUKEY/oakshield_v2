<script lang="ts">
	import { Check } from 'lucide-svelte';
	import { site } from '$lib/content';
	import photo from '$lib/images/vehicle-landscape.webp';
	import photoMedium from '$lib/images/vehicle-landscape-960.webp';
	import photoSmall from '$lib/images/vehicle-landscape-640.webp';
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
			src={photo}
			srcset={`${photoSmall} 640w, ${photoMedium} 960w, ${photo} 1280w`}
			sizes="(max-width: 900px) 100vw, 50vw"
			width="1280"
			height="960"
			loading="lazy"
			alt="Oakshield response vehicle with the oak tree shield, company name and response number on its side"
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
	/* The shield is at the left of this photo, so the photo stands left and slants on the right. */
	@media (min-width: 901px) {
		.livery img {
			order: -1;
			margin-left: calc((min(86vw, 1240px) - 100vw) / 2);
			object-position: 0 75%;
			clip-path: polygon(0 0, 100% 0, 80% 100%, 0 100%);
		}
	}
	@media (max-width: 900px) {
		.livery img {
			aspect-ratio: 1.4;
			object-position: 0 70%;
			clip-path: polygon(0 0, 100% 0, 100% 91%, 0 100%);
		}
	}
</style>
