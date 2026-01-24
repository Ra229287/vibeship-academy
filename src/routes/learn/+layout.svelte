<script lang="ts">
	import { Shell } from '$lib/components';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<Shell showSidebar={true}>
	{@render children()}
</Shell>
