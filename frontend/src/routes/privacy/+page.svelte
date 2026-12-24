<script lang="ts">
	import { site, emailHref, contactIsReady } from '$lib/content';
</script>

<svelte:head>
	<title>{site.seo.privacyTitle}</title>
	<meta name="description" content={site.seo.privacyDescription} />
	<meta property="og:title" content={site.seo.privacyTitle} />
	<meta property="og:description" content={site.seo.privacyDescription} />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="container section">
	<h1>Privacy</h1>
	<h2>This website</h2>
	<p>
		It has no visitor tracking and sets no cookies. We do not see your answers when you request a
		site visit. They stay in your browser until you close the tab, unless you copy and send them
		yourself.
	</p>
	<p>
		The company that hosts the website may keep technical records, such as your internet address, to
		keep it running and secure.
	</p>
	<h2>When you call or write to us</h2>
	<p>
		We receive your number or email address and whatever you tell us. We use it to answer you and to
		prepare a visit or a quote.
	</p>
	<h2>Your choices</h2>
	<p>
		You can ask what we keep about you, and ask us to correct or delete it.
		{#if contactIsReady()}Write to
			<a href={emailHref()}>{site.contact.email}</a>.{/if}
	</p>
	<p>{site.company.legalName}, {site.contact.address}</p>
</div>

<style>
	h1 {
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		line-height: 1.1;
	}
	h2 {
		font-size: 1.4rem;
		letter-spacing: -0.03em;
		margin-top: 36px;
	}
	p {
		max-width: 660px;
		margin-top: 12px;
	}
</style>
