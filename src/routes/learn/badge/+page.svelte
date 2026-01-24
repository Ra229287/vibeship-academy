<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';

	const module = MODULES.find(m => m.id === 'badge')!;

	const objectives = [
		'Review your journey through the Academy',
		'Claim your official Vibeship Academy badge',
		'Share your achievement',
		'Discover next steps'
	];

	const totalModules = MODULES.length - 1; // Exclude badge module itself
	const completedModules = $derived(
		MODULES.filter(m => m.id !== 'badge' && progressStore.isModuleCompleted(m.id)).length
	);
	const isEligible = $derived(completedModules >= totalModules);

	let badgeClaimed = $state(false);
	let userName = $state('');

	function claimBadge() {
		if (isEligible && userName.trim()) {
			badgeClaimed = true;
			progressStore.addXp(XP_REWARDS.completeAcademy);
			progressStore.unlockAchievement('academy-complete');
			progressStore.completeModule('badge');
		}
	}

	const completionDate = new Date().toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Your Journey" sectionId="journey">
		<p class="text-text-secondary mb-4">
			You've come a long way. Let's look at what you've accomplished:
		</p>

		<div class="p-6 bg-surface-card border border-surface-border">
			<div class="flex items-center justify-between mb-6">
				<div>
					<div class="text-4xl font-bold text-accent-primary">{completedModules}/{totalModules}</div>
					<div class="text-text-muted">Modules Completed</div>
				</div>
				<div class="text-right">
					<div class="text-4xl font-bold text-text-primary">{progressStore.xp}</div>
					<div class="text-text-muted">Total XP Earned</div>
				</div>
			</div>

			<div class="h-4 bg-surface-elevated mb-4">
				<div
					class="h-full bg-accent-primary transition-all duration-500"
					style="width: {(completedModules / totalModules) * 100}%"
				></div>
			</div>

			<div class="grid grid-cols-3 gap-4 text-center text-sm">
				<div class="p-3 bg-surface-elevated">
					<div class="text-2xl text-text-primary">{progressStore.level}</div>
					<div class="text-text-muted">Level</div>
				</div>
				<div class="p-3 bg-surface-elevated">
					<div class="text-2xl text-text-primary">{progressStore.levelInfo.title}</div>
					<div class="text-text-muted">Rank</div>
				</div>
				<div class="p-3 bg-surface-elevated">
					<div class="text-2xl text-text-primary">{progressStore.achievements.length}</div>
					<div class="text-text-muted">Achievements</div>
				</div>
			</div>
		</div>
	</ModuleSection>

	{#if !isEligible}
		<ModuleSection title="Complete All Modules First" sectionId="not-eligible">
			<div class="p-6 bg-surface-card border border-surface-border text-center">
				<div class="w-20 h-20 mx-auto mb-4 bg-surface-elevated flex items-center justify-center">
					<svg class="w-10 h-10 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
					</svg>
				</div>
				<h3 class="text-xl font-semibold text-text-primary mb-2">Almost There!</h3>
				<p class="text-text-secondary mb-4">
					Complete all {totalModules} modules to claim your badge.
					You've finished {completedModules} so far.
				</p>
				<a href="/learn" class="btn-primary">
					Continue Learning
				</a>
			</div>
		</ModuleSection>
	{:else if !badgeClaimed}
		<ModuleSection title="Claim Your Badge" sectionId="claim">
			<div class="p-6 bg-gradient-to-r from-accent-primary/20 to-accent-secondary/20 border border-accent-primary/30 text-center">
				<div class="w-24 h-24 mx-auto mb-4 bg-accent-primary flex items-center justify-center">
					<svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
					</svg>
				</div>

				<h3 class="text-2xl font-bold text-text-primary mb-2">Congratulations!</h3>
				<p class="text-text-secondary mb-6">
					You've completed the Vibeship Academy. Enter your name to claim your badge.
				</p>

				<div class="max-w-xs mx-auto mb-4">
					<input
						type="text"
						bind:value={userName}
						placeholder="Your Name"
						class="w-full p-3 bg-surface-bg border border-surface-border text-text-primary text-center focus:border-accent-primary focus:outline-none"
					/>
				</div>

				<button
					onclick={claimBadge}
					class="btn-primary text-lg px-8 py-3"
					disabled={!userName.trim()}
				>
					Claim My Badge
				</button>
			</div>
		</ModuleSection>
	{:else}
		<ModuleSection title="Your Certificate" sectionId="certificate">
			<div class="p-8 bg-surface-card border-4 border-accent-primary text-center">
				<div class="text-accent-primary text-sm font-medium tracking-wider mb-4">
					VIBESHIP ACADEMY
				</div>

				<div class="w-24 h-24 mx-auto mb-4 bg-accent-primary flex items-center justify-center">
					<svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
					</svg>
				</div>

				<h2 class="text-3xl font-bold text-text-primary mb-2">Certificate of Completion</h2>

				<p class="text-text-secondary mb-4">This certifies that</p>

				<div class="text-2xl font-bold text-accent-primary mb-4">{userName}</div>

				<p class="text-text-secondary mb-4">
					has successfully completed the Vibeship Academy curriculum,<br />
					demonstrating proficiency in vibe coding fundamentals.
				</p>

				<div class="text-text-muted text-sm mb-6">{completionDate}</div>

				<div class="badge badge-success text-lg">+{XP_REWARDS.completeAcademy} XP Earned!</div>
			</div>
		</ModuleSection>

		<ModuleSection title="What's Next?" sectionId="next-steps">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">Build Your Project</h4>
					<p class="text-text-secondary text-sm">
						Use your PRD to build something real. Claude Code is ready to help.
					</p>
				</div>

				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">Join the Community</h4>
					<p class="text-text-secondary text-sm">
						Connect with other vibe coders at vibeship.co
					</p>
				</div>

				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">Try Deep Dives</h4>
					<p class="text-text-secondary text-sm">
						Explore optional modules on clean code, maintainability, and security.
					</p>
				</div>

				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">Share Your Win</h4>
					<p class="text-text-secondary text-sm">
						Post your certificate and deployed project on social media!
					</p>
				</div>
			</div>
		</ModuleSection>
	{/if}

	<ModuleNavigation currentModuleId="badge" />
</ModuleLayout>
