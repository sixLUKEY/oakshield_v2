<script lang="ts">
	import { Pause, Play } from 'lucide-svelte';
	import { site } from '$lib/content';

	let paused = $state(false);
</script>

<section class="clients dark-section" aria-labelledby="clients-heading">
	<div class="container top">
		<h2 id="clients-heading">{site.clients.title}</h2>
		<button type="button" onclick={() => (paused = !paused)}>
			{#if paused}<Play size={16} aria-hidden="true" />{:else}<Pause
					size={16}
					aria-hidden="true"
				/>{/if}
			<span class="sr-only">{paused ? 'Move client names' : 'Pause client names'}</span>
		</button>
	</div>
	<div class="window">
		<div class="track" class:paused>
			<!-- The copies fill the space behind the first list, so that the loop has no gap. -->
			{#each [0, 1, 2, 3] as copy}
				<ul aria-hidden={copy > 0 ? 'true' : undefined}>
					{#each site.clients.names as name}<li>{name}</li>{/each}
				</ul>
			{/each}
		</div>
	</div>
</section>

<style>
	.clients {
		background: var(--black);
		border-top: 1px solid #ffffff1f;
		padding-block: 22px 30px;
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}
	h2 {
		font-size: 0.95rem;
		letter-spacing: 0;
		line-height: 1.5;
		color: var(--gold);
	}
	button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-right: -14px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--on-dark);
		cursor: pointer;
	}
	button:hover {
		color: var(--gold);
	}
	.window {
		overflow: hidden;
		margin-top: 6px;
		mask-image: linear-gradient(90deg, transparent, #000 8% 92%, transparent);
	}
	.track {
		display: flex;
		width: max-content;
		animation: slide 45s linear infinite;
	}
	.track.paused,
	.window:hover .track {
		animation-play-state: paused;
	}
	ul {
		display: flex;
		flex: none;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: flex;
		align-items: center;
		font-size: clamp(0.95rem, 1.2vw, 1.1rem);
		font-weight: 650;
		letter-spacing: -0.01em;
		line-height: 1.4;
		white-space: nowrap;
	}
	li::after {
		content: '';
		width: 5px;
		height: 5px;
		margin-inline: clamp(20px, 2.4vw, 34px);
		background: var(--gold);
		transform: rotate(45deg);
	}
	/* Four equal lists: moving by one of them lands on an identical picture. */
	@keyframes slide {
		to {
			transform: translateX(-25%);
		}
	}
	/* Without movement the names simply wrap, so all of them can be read. */
	@media (prefers-reduced-motion: reduce) {
		button,
		ul[aria-hidden] {
			display: none;
		}
		.window {
			mask-image: none;
			width: min(86%, 1240px);
			margin: 12px auto 0;
		}
		.track {
			width: auto;
			animation: none;
		}
		ul {
			flex: 1;
			flex-wrap: wrap;
			gap: 4px 32px;
		}
		li::after {
			display: none;
		}
	}
</style>
