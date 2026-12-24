<script lang="ts">
	import { Phone, MessageCircle } from 'lucide-svelte';
	import { site, contactIsReady, whatsappHref } from '$lib/content';
	const whatsapp = whatsappHref();
</script>

<nav class="contact-bar" aria-label="Quick contact">
	{#if contactIsReady()}
		<a href={`tel:${site.contact.phoneE164}`}><Phone size={18} aria-hidden="true" />Call</a>
	{/if}
	{#if whatsapp}
		<a href={whatsapp}><MessageCircle size={18} aria-hidden="true" />WhatsApp</a>
	{/if}
	<a class="main" href="/site-visit">Request a site visit</a>
</nav>

<style>
	.contact-bar {
		display: none;
	}
	@media (max-width: 700px) {
		.contact-bar {
			position: sticky;
			bottom: 0;
			z-index: 40;
			display: flex;
			background: var(--black);
			color: var(--paper);
			border-top: 1px solid #ffffff2e;
			padding-bottom: env(safe-area-inset-bottom);
		}
		a {
			flex: 1 1 auto;
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 8px;
			min-height: 56px;
			padding: 8px 12px;
			font-size: 0.88rem;
			font-weight: 650;
			line-height: 1.25;
			text-align: center;
			text-decoration: none;
		}
		a:focus-visible {
			outline-color: var(--gold);
			outline-offset: -5px;
		}
		.main {
			background: var(--gold);
			color: var(--ink);
		}
		.main:focus-visible {
			outline-color: var(--ink);
		}
	}
</style>
