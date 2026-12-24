<script lang="ts">
	import { Building2, UsersRound, BellRing, Cctv, Radio, ScanLine, Shield } from 'lucide-svelte';
	let { name, size = 26 }: { name: string; size?: number } = $props();
	const icons: Record<string, typeof Building2> = {
		building: Building2,
		event: UsersRound,
		alarm: BellRing,
		camera: Cctv,
		monitoring: Radio,
		drone: ScanLine
	};
	const Icon = $derived(icons[name] ?? Shield);
</script>

<Icon {size} strokeWidth={1.5} aria-hidden="true" />
