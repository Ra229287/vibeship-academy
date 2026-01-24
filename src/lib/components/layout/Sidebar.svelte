<script lang="ts">
	import { MODULES, DEEP_DIVES, type ModuleProgress } from '$lib/types/modules';
	import { page } from '$app/state';

	interface Props {
		isOpen?: boolean;
		onClose?: () => void;
		progress?: Map<string, ModuleProgress>;
	}

	let { isOpen = true, onClose, progress = new Map() }: Props = $props();

	function getModuleStatus(moduleId: string): 'completed' | 'in-progress' | 'locked' | 'available' {
		const moduleProgress = progress.get(moduleId);
		if (moduleProgress?.completed) return 'completed';
		if (moduleProgress && moduleProgress.progress > 0) return 'in-progress';

		// Check if previous module is completed
		const module = MODULES.find(m => m.id === moduleId);
		if (!module) return 'available';

		if (module.number === 1) return 'available';

		const prevModule = MODULES.find(m => m.number === module.number - 1);
		if (prevModule) {
			const prevProgress = progress.get(prevModule.id);
			if (prevProgress?.completed) return 'available';
		}

		return 'locked';
	}

	function getProgressPercent(moduleId: string): number {
		return progress.get(moduleId)?.progress ?? 0;
	}
</script>

<!-- Mobile overlay -->
{#if isOpen}
	<div
		class="fixed inset-0 bg-black/50 z-40 lg:hidden"
		onclick={onClose}
		onkeydown={(e) => { if (e.key === 'Enter' || e.key === 'Escape') onClose(); }}
		role="button"
		tabindex="0"
		aria-label="Close sidebar"
	></div>
{/if}

<aside
	class="fixed top-16 left-0 bottom-0 w-72 bg-surface-card border-r border-surface-border z-40 transform transition-transform duration-300 lg:translate-x-0 overflow-y-auto"
	class:translate-x-0={isOpen}
	class:-translate-x-full={!isOpen}
>
	<div class="p-4">
		<!-- Main Modules -->
		<div class="mb-6">
			<h3 class="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3 px-2">
				Main Path
			</h3>
			<nav class="space-y-1">
				{#each MODULES as module}
					{@const status = getModuleStatus(module.id)}
					{@const progressPercent = getProgressPercent(module.id)}
					{@const isActive = page.url.pathname === `/learn/${module.id}`}

					<a
						href={status === 'locked' ? '#' : `/learn/${module.id}`}
						class="flex items-center gap-3 px-3 py-2.5 transition-colors group"
						class:bg-surface-hover={isActive}
						class:text-text-primary={isActive || status !== 'locked'}
						class:text-text-muted={status === 'locked'}
						class:cursor-not-allowed={status === 'locked'}
						class:hover:bg-surface-hover={status !== 'locked'}
						onclick={(e) => status === 'locked' && e.preventDefault()}
					>
						<!-- Status indicator -->
						<div class="w-6 h-6 flex items-center justify-center flex-shrink-0">
							{#if status === 'completed'}
								<div class="w-6 h-6 bg-status-success flex items-center justify-center">
									<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
									</svg>
								</div>
							{:else if status === 'in-progress'}
								<div class="w-6 h-6 border-2 border-accent-primary flex items-center justify-center relative">
									<span class="text-xs font-medium text-accent-primary">{module.number}</span>
									<!-- Progress ring could go here -->
								</div>
							{:else if status === 'locked'}
								<div class="w-6 h-6 border border-surface-border flex items-center justify-center">
									<svg class="w-3 h-3 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
									</svg>
								</div>
							{:else}
								<div class="w-6 h-6 border border-surface-border flex items-center justify-center">
									<span class="text-xs font-medium text-text-secondary">{module.number}</span>
								</div>
							{/if}
						</div>

						<!-- Module info -->
						<div class="flex-1 min-w-0">
							<div class="text-sm font-medium truncate">{module.shortTitle}</div>
							<div class="text-xs text-text-muted">{module.duration}</div>
						</div>

						<!-- Progress indicator for in-progress modules -->
						{#if status === 'in-progress' && progressPercent > 0}
							<div class="w-8 text-xs text-accent-primary font-medium text-right">
								{progressPercent}%
							</div>
						{/if}
					</a>
				{/each}
			</nav>
		</div>

		<!-- Deep Dives -->
		<div>
			<h3 class="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3 px-2">
				Deep Dives <span class="text-text-muted font-normal">(Optional)</span>
			</h3>
			<nav class="space-y-1">
				{#each DEEP_DIVES as module}
					{@const status = getModuleStatus(module.id)}
					{@const isActive = page.url.pathname === `/learn/${module.id}`}

					<a
						href={`/learn/${module.id}`}
						class="flex items-center gap-3 px-3 py-2.5 transition-colors"
						class:bg-surface-hover={isActive}
						class:text-text-primary={isActive}
						class:text-text-secondary={!isActive}
						class:hover:bg-surface-hover={true}
					>
						<div class="w-6 h-6 flex items-center justify-center flex-shrink-0">
							{#if status === 'completed'}
								<div class="w-6 h-6 bg-status-success flex items-center justify-center">
									<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
									</svg>
								</div>
							{:else}
								<div class="w-6 h-6 border border-dashed border-surface-border flex items-center justify-center">
									<span class="text-xs text-text-muted">+</span>
								</div>
							{/if}
						</div>
						<div class="flex-1 min-w-0">
							<div class="text-sm font-medium truncate">{module.shortTitle}</div>
							<div class="text-xs text-text-muted">{module.duration}</div>
						</div>
					</a>
				{/each}
			</nav>
		</div>
	</div>
</aside>
