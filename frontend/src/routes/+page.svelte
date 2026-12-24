<script lang="ts">
	import About from '../sections/about/about.svelte';
	import Contact from '../sections/contact/contact.svelte';
	import Hero from '../sections/hero/Hero.svelte';
	import ServicesHighlight from '../sections/services-hightlight/services-highlight.svelte';
	import Clients from '../sections/clients/clients.svelte';
	import Industries from '../sections/industries/industries.svelte';
	import Vehicle from '../sections/vehicle/vehicle.svelte';
	import { site } from '$lib/content';
</script>

<svelte:head>
	<title>{site.seo.homeTitle}</title>
	<meta name="description" content={site.seo.homeDescription} />
	<meta property="og:title" content={site.seo.homeTitle} />
	<meta property="og:description" content={site.seo.homeDescription} />
	<meta property="og:type" content="website" />
</svelte:head>

<Hero />
<Clients />
<Industries />
<Vehicle />
<ServicesHighlight />
<About />
<Contact />
