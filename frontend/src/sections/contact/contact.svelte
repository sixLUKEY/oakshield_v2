<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { Phone, Siren, Mail, MapPin, ArrowRight } from 'lucide-svelte';
	import { site, services, contactIsReady, emailHref, enquiryHref } from '$lib/content';

	// Pages are built in advance, so the address can only be read in the browser.
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});
	const selectedService = $derived(
		mounted
			? services.find((service) => service.id === page.url.searchParams.get('service'))
			: undefined
	);
</script>

<section class="section contact-section" id="contact" aria-labelledby="contact-heading">
	<div class="container contact-grid">
		<div class="contact-copy">
			<span class="eyebrow">Get in touch</span>
			<h2 id="contact-heading">{site.contact.heading}</h2>
			<p>{site.contact.description}</p>
			{#if selectedService}
				<div class="service-context">
					<span>Enquiring about</span><strong>{selectedService.title}</strong><a href="/#contact"
						>Discuss a different service</a
					>
				</div>
			{/if}
			{#if contactIsReady()}
				<a
					class="button button-gold"
					href={selectedService ? enquiryHref(selectedService) : '/site-visit'}
					>Request a site visit <ArrowRight size={18} aria-hidden="true" /></a
				>
			{:else}
				<p class="availability-note">{site.contact.unavailableMessage}</p>
				<a class="text-link" href="/services"
					>Explore our services <ArrowRight size={18} aria-hidden="true" /></a
				>
			{/if}
		</div>
		<div class="contact-details">
			{#if !contactIsReady()}<p class="sample-label">Sample details · not for enquiries</p>{/if}
			<div class="contact-row">
				<Siren size={22} strokeWidth={1.5} aria-hidden="true" />
				<div>
					<h3>24/7 response</h3>
					{#if contactIsReady()}<a class="number" href={`tel:${site.contact.phoneE164}`}
							>{site.contact.phone}</a
						>{:else}<p>{site.contact.phone}</p>{/if}
				</div>
			</div>
			{#if contactIsReady() && site.contact.officePhoneE164}
				<div class="contact-row">
					<Phone size={22} strokeWidth={1.5} aria-hidden="true" />
					<div>
						<h3>Office</h3>
						<a href={`tel:${site.contact.officePhoneE164}`}>{site.contact.officePhone}</a>
					</div>
				</div>
			{/if}
			<div class="contact-row">
				<Mail size={22} strokeWidth={1.5} aria-hidden="true" />
				<div>
					<h3>Email us</h3>
					{#if contactIsReady()}<a href={emailHref(selectedService)}>{site.contact.email}</a
						>{:else}<p>{site.contact.email}</p>{/if}
				</div>
			</div>
			<div class="contact-row">
				<MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
				<div>
					<h3>Find us</h3>
					<p>{site.contact.address}</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.contact-section {
		background: var(--paper);
	}
	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 100px;
		align-items: start;
	}
	h2 {
		margin-top: 22px;
		max-width: 480px;
	}
	.contact-copy > p {
		margin-top: 24px;
		color: var(--muted);
		font-size: 1rem;
	}
	.contact-copy > .availability-note {
		border-left: 2px solid var(--bronze);
		padding-left: 18px;
	}
	.contact-copy > .button {
		margin-top: 28px;
	}
	.contact-row a.number {
		font-size: 1.6rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		text-decoration: none;
	}
	.contact-copy > .text-link {
		margin-top: 26px;
	}
	.contact-details {
		border-top: 3px solid var(--bronze);
		padding: 12px 32px;
		background: var(--paper-deep);
	}
	.sample-label {
		padding-top: 14px;
		padding-bottom: 5px;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--gold-ink);
	}
	.contact-row {
		display: flex;
		align-items: start;
		gap: 20px;
		padding: 24px 0;
	}
	.contact-row + .contact-row {
		border-top: 1px solid var(--line);
	}
	.contact-row :global(svg) {
		flex-shrink: 0;
		color: var(--gold-ink);
	}
	.contact-row > div {
		min-width: 0;
	}
	h3 {
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin-bottom: 12px;
		color: var(--muted);
	}
	.contact-row p,
	.contact-row a {
		font-size: 0.95rem;
		overflow-wrap: anywhere;
	}
	.service-context {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 24px;
		padding: 20px;
		background: var(--paper-deep);
	}
	.service-context > span {
		font-size: 0.65rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}
	.service-context strong {
		font-size: 1rem;
		font-weight: 500;
	}
	.service-context a {
		font-size: 0.75rem;
	}
	@media (max-width: 1000px) {
		.contact-grid {
			gap: 44px;
		}
	}
	@media (max-width: 800px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 36px;
		}
		.contact-details {
			padding-inline: 24px;
		}
	}
</style>
