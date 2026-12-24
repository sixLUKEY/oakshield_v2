<script lang="ts">
	import { site } from '$lib/content';
</script>

<section class="clients dark-section" aria-labelledby="clients-heading">
	<div class="container">
		<h2 id="clients-heading">{site.clients.title}</h2>
		<ul>
			{#each site.clients.names as name}<li>{name}</li>{/each}
		</ul>
	</div>
</section>

<style>
	.clients {
		background: var(--black);
		border-top: 1px solid #ffffff1f;
		padding-block: 28px;
	}
	.container {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 16px 48px;
		align-items: baseline;
	}
	h2 {
		font-size: 0.95rem;
		letter-spacing: 0;
		line-height: 1.5;
		color: var(--gold);
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 32px;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		font-size: 0.95rem;
		font-weight: 550;
		line-height: 1.5;
	}
	@media (max-width: 800px) {
		.container {
			grid-template-columns: 1fr;
		}
		ul {
			gap: 6px 24px;
		}
	}
</style>
