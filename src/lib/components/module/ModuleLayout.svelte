<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Module } from '$lib/types/modules';
	import { progressStore } from '$lib/stores';

	interface Props {
		module: Module;
		children: Snippet;
	}

	let { module, children }: Props = $props();

	const progress = $derived(progressStore.getModuleProgress(module.id));
	const isCompleted = $derived(progress?.completed ?? false);
</script>

<div class="max-w-4xl">
	<!-- Module Header -->
	<header class="mb-8">
		<div class="flex items-center gap-3 mb-4">
			<div class="w-10 h-10 flex items-center justify-center flex-shrink-0"
				class:bg-status-success={isCompleted}
				class:bg-surface-bg={!isCompleted}
				class:border={!isCompleted}
				class:border-surface-border={!isCompleted}
			>
				{#if isCompleted}
					<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
				{:else}
					<span class="text-lg font-bold text-text-secondary">{module.number}</span>
				{/if}
			</div>
			<div>
				<span class="text-sm text-text-muted">Module {module.number}</span>
				{#if module.isOptional}
					<span class="badge badge-accent ml-2">Optional</span>
				{/if}
			</div>
		</div>

		<h1 class="text-3xl font-bold text-text-primary mb-2">{module.title}</h1>
		<p class="text-text-secondary text-lg">{module.description}</p>

		<div class="flex items-center gap-6 mt-4 text-sm text-text-muted">
			<span>{module.duration}</span>
			{#if progress && !isCompleted}
				<span class="text-accent-primary">{progress.progress}% complete</span>
			{/if}
		</div>
	</header>

	<!-- Progress Bar -->
	{#if progress && !isCompleted}
		<div class="progress-bar mb-8">
			<div class="progress-bar-fill" style="width: {progress.progress}%"></div>
		</div>
	{/if}

	<!-- Module Content -->
	<div class="space-y-8">
		{@render children()}
	</div>
</div>
