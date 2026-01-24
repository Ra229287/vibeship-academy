<script lang="ts">
	import { MODULES, type Module } from '$lib/types/modules';
	import { progressStore } from '$lib/stores';

	interface Props {
		compact?: boolean;
	}

	let { compact = false }: Props = $props();

	function getModuleStatus(module: Module): 'completed' | 'in-progress' | 'available' | 'locked' {
		const progress = progressStore.getModuleProgress(module.id);
		if (progress?.completed) return 'completed';
		if (progress && progress.progress > 0) return 'in-progress';

		if (module.number === 1) return 'available';

		const prevModule = MODULES.find(m => m.number === module.number - 1);
		if (prevModule) {
			const prevProgress = progressStore.getModuleProgress(prevModule.id);
			if (prevProgress?.completed) return 'available';
		}

		return 'locked';
	}
</script>

<div class="journey-map">
	{#if compact}
		<!-- Compact horizontal view -->
		<div class="flex items-center justify-between gap-1">
			{#each MODULES as module}
				{@const status = getModuleStatus(module)}
				<a
					href={status === 'locked' ? '#' : `/learn/${module.id}`}
					class="relative group"
					class:cursor-not-allowed={status === 'locked'}
					onclick={(e) => status === 'locked' && e.preventDefault()}
				>
					<div
						class="w-8 h-8 flex items-center justify-center transition-all"
						class:bg-status-success={status === 'completed'}
						class:bg-accent-primary={status === 'in-progress'}
						class:bg-surface-card={status === 'available'}
						class:bg-surface-bg={status === 'locked'}
						class:border={status !== 'completed' && status !== 'in-progress'}
						class:border-surface-border={status === 'available' || status === 'locked'}
						class:border-dashed={status === 'locked'}
					>
						{#if status === 'completed'}
							<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{:else}
							<span class="text-xs font-medium" class:text-white={status === 'in-progress'} class:text-text-muted={status !== 'in-progress'}>
								{module.number}
							</span>
						{/if}
					</div>

					<!-- Tooltip -->
					<div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-surface-elevated border border-surface-border text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
						{module.shortTitle}
					</div>
				</a>

				{#if module.number < MODULES.length}
					<div class="flex-1 h-px bg-surface-border max-w-4"></div>
				{/if}
			{/each}
		</div>
	{:else}
		<!-- Full vertical view -->
		<div class="relative">
			<!-- Vertical line -->
			<div class="absolute left-5 top-0 bottom-0 w-0.5 bg-surface-border"></div>

			<div class="space-y-4">
				{#each MODULES as module}
					{@const status = getModuleStatus(module)}
					{@const progress = progressStore.getModuleProgress(module.id)}

					<a
						href={status === 'locked' ? '#' : `/learn/${module.id}`}
						class="relative flex items-start gap-4 group"
						class:cursor-not-allowed={status === 'locked'}
						onclick={(e) => status === 'locked' && e.preventDefault()}
					>
						<!-- Node -->
						<div
							class="relative z-10 w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all"
							class:bg-status-success={status === 'completed'}
							class:bg-accent-primary={status === 'in-progress'}
							class:bg-surface-card={status === 'available'}
							class:bg-surface-bg={status === 'locked'}
							class:border-2={status !== 'completed' && status !== 'in-progress'}
							class:border-surface-border={status === 'available'}
							class:border-dashed={status === 'locked'}
							class:group-hover:border-accent-primary={status === 'available'}
						>
							{#if status === 'completed'}
								<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
								</svg>
							{:else if status === 'locked'}
								<svg class="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
								</svg>
							{:else}
								<span class="text-sm font-bold" class:text-white={status === 'in-progress'} class:text-text-secondary={status === 'available'}>
									{module.number}
								</span>
							{/if}
						</div>

						<!-- Content -->
						<div class="flex-1 pt-1">
							<div class="flex items-center gap-2">
								<h3 class="font-semibold" class:text-text-primary={status !== 'locked'} class:text-text-muted={status === 'locked'}>
									{module.title}
								</h3>
								{#if status === 'in-progress'}
									<span class="badge badge-accent">In Progress</span>
								{/if}
							</div>
							<p class="text-sm text-text-secondary mt-0.5">{module.description}</p>
							<div class="flex items-center gap-4 mt-1 text-xs text-text-muted">
								<span>{module.duration}</span>
								{#if status === 'in-progress' && progress}
									<span class="text-accent-primary">{progress.progress}% complete</span>
								{/if}
							</div>
						</div>
					</a>
				{/each}
			</div>
		</div>
	{/if}
</div>
