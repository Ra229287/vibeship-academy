<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		description?: string;
		children: Snippet;
	}

	let { title, description, children }: Props = $props();
</script>

<section class="card">
	<h2 class="text-xl font-semibold text-text-primary mb-2">{title}</h2>
	{#if description}
		<p class="text-text-secondary mb-4">{description}</p>
	{/if}
	<div class="prose prose-invert max-w-none">
		{@render children()}
	</div>
</section>
