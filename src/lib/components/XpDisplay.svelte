<script lang="ts">
	import { progressStore, LEVELS } from '$lib/stores';

	const levelInfo = $derived(progressStore.levelInfo);
	const nextLevelInfo = $derived(progressStore.nextLevelInfo);
	const xp = $derived(progressStore.xp);
	const xpToNextLevel = $derived(progressStore.xpToNextLevel);

	const progressPercent = $derived(() => {
		if (!nextLevelInfo) return 100;
		const currentLevelXp = levelInfo.minXp;
		const nextLevelXp = nextLevelInfo.minXp;
		const xpInLevel = xp - currentLevelXp;
		const xpNeeded = nextLevelXp - currentLevelXp;
		return Math.round((xpInLevel / xpNeeded) * 100);
	});
</script>

<div class="xp-display flex items-center gap-3">
	<!-- Level Badge -->
	<div class="flex items-center gap-2">
		<div class="w-8 h-8 bg-accent-primary flex items-center justify-center">
			<span class="text-sm font-bold text-white">{levelInfo.level}</span>
		</div>
		<div class="hidden sm:block">
			<div class="text-xs text-text-muted">Level {levelInfo.level}</div>
			<div class="text-sm font-medium text-text-primary">{levelInfo.title}</div>
		</div>
	</div>

	<!-- XP Bar -->
	<div class="flex-1 max-w-32">
		<div class="flex items-center justify-between text-xs mb-1">
			<span class="text-accent-primary font-medium">{xp} XP</span>
			{#if nextLevelInfo}
				<span class="text-text-muted">{xpToNextLevel} to next</span>
			{/if}
		</div>
		<div class="h-1.5 bg-surface-elevated">
			<div
				class="h-full bg-accent-primary transition-all duration-300"
				style="width: {progressPercent()}%"
			></div>
		</div>
	</div>
</div>
