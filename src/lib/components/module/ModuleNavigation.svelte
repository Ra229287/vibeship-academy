<script lang="ts">
	import { MODULES, type Module } from '$lib/types/modules';

	interface Props {
		currentModule: Module;
		onComplete?: () => void;
	}

	let { currentModule, onComplete }: Props = $props();

	const currentIndex = $derived(MODULES.findIndex(m => m.id === currentModule.id));
	const prevModule = $derived(currentIndex > 0 ? MODULES[currentIndex - 1] : null);
	const nextModule = $derived(currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null);
</script>

<nav class="flex justify-between items-center pt-8 border-t border-surface-border mt-8">
	{#if prevModule}
		<a href={`/learn/${prevModule.id}`} class="btn-ghost">
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
			</svg>
			Previous: {prevModule.shortTitle}
		</a>
	{:else}
		<div></div>
	{/if}

	{#if nextModule}
		<button onclick={onComplete} class="btn-primary">
			Complete & Continue
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
			</svg>
		</button>
	{:else}
		<button onclick={onComplete} class="btn-primary">
			Complete Module
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
			</svg>
		</button>
	{/if}
</nav>
