<script lang="ts">
	import { ArrowRight } from 'lucide-svelte';
	import { industries } from '$lib/content';
</script>

<section class="section" id="industries" aria-labelledby="industries-heading">
	<div class="container">
		<h2 id="industries-heading">What do you need to protect?</h2>
		<div class="grid">
			{#each industries as industry}
				<a href={`/industries/${industry.id}`}>
					<h3>{industry.name}</h3>
					<p>{industry.summary}</p>
					<span aria-hidden="true"><ArrowRight size={22} /></span>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
		margin-top: 36px;
	}
	a {
		display: flex;
		flex-direction: column;
		padding: 28px;
		border: 1px solid var(--line);
		border-top: 6px solid var(--ink);
		box-shadow: inset 0 3px 0 var(--gold);
		text-decoration: none;
		transition: background 0.18s ease;
	}
	a:hover {
		background: var(--paper-deep);
	}
	h3 {
		font-size: 1.4rem;
		font-weight: 680;
		letter-spacing: -0.03em;
		line-height: 1.2;
	}
	p {
		margin: 12px 0 24px;
		color: var(--muted);
	}
	span {
		margin-top: auto;
		color: var(--gold-ink);
	}
	@media (max-width: 800px) {
		.grid {
			grid-template-columns: 1fr;
			gap: 16px;
			margin-top: 28px;
		}
		a {
			padding: 24px;
		}
		p {
			margin-bottom: 14px;
		}
	}
</style>
