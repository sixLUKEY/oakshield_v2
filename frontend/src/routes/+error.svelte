<script lang="ts">
	import { page } from '$app/state';
	import { ArrowLeft, ArrowRight } from 'lucide-svelte';
</script>

<svelte:head
	><title
		>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | Oakshield Security</title
	><meta name="robots" content="noindex" /></svelte:head
>

<section class="section error-page">
	<div class="container">
		<span class="eyebrow">{page.status}</span>
		<h1>{page.status === 404 ? 'Let’s find your way back.' : 'Something went wrong.'}</h1>
		<p>
			{page.status === 404
				? 'We couldn’t find that page. You can return home or explore our security services.'
				: 'Please try again in a moment, or return to the homepage.'}
		</p>
		<div class="error-actions">
			<a class="text-link" href="/"><ArrowLeft size={18} aria-hidden="true" />Back to home</a><a
				class="text-link"
				href="/services">Explore services<ArrowRight size={18} aria-hidden="true" /></a
			>
		</div>
	</div>
</section>

<style>
	.error-page {
		min-height: 60vh;
	}
	h1 {
		font-size: clamp(3rem, 5vw, 5rem);
		margin-top: 24px;
		max-width: 800px;
		line-height: 1.1;
	}
	p {
		margin-top: 28px;
		max-width: 560px;
		color: var(--muted);
	}
	.error-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 32px;
		margin-top: 36px;
	}
</style>
