<script lang="ts">
	import Brand from './brand.svelte';
	import { site, industries, contactIsReady, emailHref } from '$lib/content';
</script>

<footer class="site-footer">
	<div class="container">
		<div class="footer-top">
			<div>
				<Brand lettersOnly />
				<p>{site.company.tagline}<br />{site.company.region}</p>
			</div>
			<nav class="footer-links" aria-label="Footer navigation">
				<a href="/services">Services</a>
				{#each industries as industry}<a href={`/industries/${industry.id}`}>{industry.name}</a
					>{/each}
				<a href="/#about">About Oakshield</a><a href="/#contact">Contact</a><a href="/privacy"
					>Privacy</a
				>
			</nav>
		</div>
		<div class="footer-bottom">
			<span
				>{site.company.legalName}{#if site.proof.psiraNumber}
					· PSiRA {site.proof.psiraNumber}{/if}</span
			>
			{#if contactIsReady()}<a href={emailHref()}>{site.contact.email}</a>{:else}<span
					>Contact details coming soon</span
				>{/if}
			<a href="#main-content">Back to top ↑</a>
		</div>
	</div>
</footer>
