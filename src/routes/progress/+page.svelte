<script lang="ts">
	import { progressStore, LEVELS, XP_REWARDS } from '$lib/stores';
	import { MODULES, DEEP_DIVES } from '$lib/types/modules';
	import JourneyMap from '$lib/components/JourneyMap.svelte';

	const xp = $derived(progressStore.xp);
	const level = $derived(progressStore.level);
	const levelInfo = $derived(progressStore.levelInfo);
	const nextLevelInfo = $derived(progressStore.nextLevelInfo);
	const totalCompletedModules = $derived(progressStore.totalCompletedModules);

	const progressPercent = $derived(() => {
		if (!nextLevelInfo) return 100;
		const currentLevelXp = levelInfo.minXp;
		const nextLevelXp = nextLevelInfo.minXp;
		const xpInLevel = xp - currentLevelXp;
		const xpNeeded = nextLevelXp - currentLevelXp;
		return Math.round((xpInLevel / xpNeeded) * 100);
	});

	const totalModules = MODULES.length;
	const completionPercent = $derived(Math.round((totalCompletedModules / totalModules) * 100));
</script>

<svelte:head>
	<title>Your Progress - Vibeship Academy</title>
</svelte:head>

<div class="min-h-screen bg-surface-bg pt-20 pb-12">
	<div class="max-w-4xl mx-auto px-4 sm:px-6">
		<h1 class="text-3xl font-bold text-text-primary mb-8">Your Progress</h1>

		<!-- Stats Overview -->
		<div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-3xl font-bold text-accent-primary">{xp}</div>
				<div class="text-sm text-text-muted">Total XP</div>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-3xl font-bold text-text-primary">{level}</div>
				<div class="text-sm text-text-muted">Level</div>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-3xl font-bold text-text-primary">{totalCompletedModules}</div>
				<div class="text-sm text-text-muted">Modules Complete</div>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-3xl font-bold text-text-primary">{completionPercent}%</div>
				<div class="text-sm text-text-muted">Academy Progress</div>
			</div>
		</div>

		<!-- Level Progress -->
		<div class="p-6 bg-surface-card border border-surface-border mb-8">
			<div class="flex items-center justify-between mb-4">
				<div>
					<h2 class="text-xl font-semibold text-text-primary">Level {level}: {levelInfo.title}</h2>
					{#if nextLevelInfo}
						<p class="text-text-muted text-sm">
							{progressStore.xpToNextLevel} XP to Level {nextLevelInfo.level}: {nextLevelInfo.title}
						</p>
					{:else}
						<p class="text-accent-primary text-sm">Max level reached!</p>
					{/if}
				</div>
				<div class="w-16 h-16 bg-accent-primary flex items-center justify-center">
					<span class="text-2xl font-bold text-white">{level}</span>
				</div>
			</div>

			<div class="h-4 bg-surface-elevated">
				<div
					class="h-full bg-accent-primary transition-all duration-500"
					style="width: {progressPercent()}%"
				></div>
			</div>

			<!-- Level Roadmap -->
			<div class="mt-6 flex items-center justify-between">
				{#each LEVELS as lvl}
					<div class="flex flex-col items-center">
						<div
							class="w-8 h-8 flex items-center justify-center text-sm font-medium"
							class:bg-accent-primary={lvl.level <= level}
							class:text-white={lvl.level <= level}
							class:bg-surface-elevated={lvl.level > level}
							class:text-text-muted={lvl.level > level}
						>
							{lvl.level}
						</div>
						<div class="text-xs text-text-muted mt-1 text-center hidden sm:block">
							{lvl.title}
						</div>
					</div>
					{#if lvl.level < LEVELS.length}
						<div class="flex-1 h-px mx-2"
							class:bg-accent-primary={lvl.level < level}
							class:bg-surface-border={lvl.level >= level}
						></div>
					{/if}
				{/each}
			</div>
		</div>

		<!-- Journey Map -->
		<div class="p-6 bg-surface-card border border-surface-border mb-8">
			<h2 class="text-xl font-semibold text-text-primary mb-6">Learning Journey</h2>
			<JourneyMap />
		</div>

		<!-- XP Guide -->
		<div class="p-6 bg-surface-card border border-surface-border">
			<h2 class="text-xl font-semibold text-text-primary mb-4">How to Earn XP</h2>
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Complete a section</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.completeSection} XP</span>
				</div>
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Pass a quiz</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.passQuiz} XP</span>
				</div>
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Complete a challenge</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.completeChallenge} XP</span>
				</div>
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Complete a module</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.completeModule} XP</span>
				</div>
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Deploy a project</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.deployProject} XP</span>
				</div>
				<div class="flex items-center justify-between p-3 bg-surface-elevated">
					<span class="text-text-secondary">Complete the Academy</span>
					<span class="text-accent-primary font-medium">+{XP_REWARDS.completeAcademy} XP</span>
				</div>
			</div>
		</div>
	</div>
</div>
