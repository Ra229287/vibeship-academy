<script lang="ts">
	import XpDisplay from '$lib/components/XpDisplay.svelte';
	import { progressStore } from '$lib/stores';

	interface Props {
		onMenuToggle?: () => void;
		showMenuButton?: boolean;
	}

	let { onMenuToggle, showMenuButton = false }: Props = $props();

	const hasProgress = $derived(progressStore.xp > 0 || progressStore.assessmentComplete);
</script>

<header class="fixed top-0 left-0 right-0 z-50 h-16 bg-surface-card border-b border-surface-border">
	<div class="flex items-center justify-between h-full px-4 lg:px-6">
		<div class="flex items-center gap-4">
			{#if showMenuButton}
				<button
					onclick={onMenuToggle}
					class="lg:hidden p-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
					aria-label="Toggle menu"
				>
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				</button>
			{/if}

			<a href="/" class="flex items-center gap-3">
				<div class="w-8 h-8 bg-accent-primary flex items-center justify-center">
					<span class="text-text-inverse font-bold text-lg">V</span>
				</div>
				<span class="font-semibold text-text-primary hidden sm:inline">Vibeship Academy</span>
			</a>
		</div>

		<!-- XP Display (shown when user has progress) -->
		{#if hasProgress}
			<div class="flex-1 flex justify-center">
				<XpDisplay />
			</div>
		{/if}

		<nav class="hidden md:flex items-center gap-6">
			<a href="/learn" class="text-text-secondary hover:text-text-primary transition-colors">
				Learn
			</a>
			<a href="/progress" class="text-text-secondary hover:text-text-primary transition-colors">
				Progress
			</a>
			<a
				href="https://vibeship.co"
				target="_blank"
				rel="noopener noreferrer"
				class="text-text-secondary hover:text-text-primary transition-colors"
			>
				Vibeship
			</a>
		</nav>

		<div class="flex items-center gap-3">
			{#if !hasProgress}
				<a href="/learn" class="btn-primary hidden sm:inline-flex">
					Start Learning
				</a>
			{:else}
				<a href="/learn" class="btn-primary hidden sm:inline-flex">
					Continue
				</a>
			{/if}
		</div>
	</div>
</header>
