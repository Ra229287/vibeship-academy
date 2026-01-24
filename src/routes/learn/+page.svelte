<script lang="ts">
	import { MODULES } from '$lib/types/modules';
</script>

<svelte:head>
	<title>Learn | Vibeship Academy</title>
</svelte:head>

<div class="max-w-4xl">
	<h1 class="text-3xl font-bold mb-4">Your Learning Journey</h1>
	<p class="text-text-secondary mb-8">
		Master vibe coding from zero to shipped. Complete the modules below to earn your Vibeship Academy badge.
	</p>

	<div class="space-y-4">
		{#each MODULES as module}
			<a
				href={`/learn/${module.id}`}
				class="card block hover:bg-surface-hover transition-colors"
			>
				<div class="flex items-start gap-4">
					<div class="w-10 h-10 bg-surface-bg border border-surface-border flex items-center justify-center flex-shrink-0">
						<span class="text-lg font-semibold text-text-secondary">{module.number}</span>
					</div>
					<div class="flex-1">
						<h3 class="font-semibold text-text-primary mb-1">{module.title}</h3>
						<p class="text-sm text-text-secondary mb-2">{module.description}</p>
						<span class="text-xs text-text-muted">{module.duration}</span>
					</div>
				</div>
			</a>
		{/each}
	</div>
</div>
