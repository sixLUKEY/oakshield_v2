<script lang="ts">
	import shield from '$lib/brand/shield-small.svg';
	import oakshield from '$lib/brand/oakshield.svg';
	import security from '$lib/brand/security.svg';

	let { lettersOnly = false }: { lettersOnly?: boolean } = $props();
</script>

<a class="brand" class:letters-only={lettersOnly} href="/" aria-label="Oakshield Security home">
	{#if !lettersOnly}<img class="mark" src={shield} alt="" width="1048" height="1207" />{/if}
	<span>
		<img src={oakshield} alt="" width="701" height="60" />
		<img src={security} alt="" width="613" height="60" />
	</span>
</a>

<style>
	.brand {
		display: flex;
		align-items: center;
		gap: 14px;
	}
	.mark {
		width: 42px;
		height: auto;
	}
	span {
		display: flex;
		gap: 10px;
	}
	span img {
		width: auto;
		height: 13px;
	}
	@media (max-width: 1120px) {
		.brand {
			gap: 11px;
		}
		.mark {
			width: 36px;
		}
		span {
			flex-direction: column;
			gap: 7px;
		}
		span img {
			height: 11px;
		}
		.letters-only span {
			flex-direction: row;
			gap: 9px;
		}
	}
</style>
