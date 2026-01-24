<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import CodePlayground from '$lib/components/interactive/CodePlayground.svelte';

	const module = MODULES.find(m => m.id === 'welcome')!;

	const objectives = [
		'Understand what vibe coding is and why it matters',
		'Experience your first AI-assisted code generation',
		'Build confidence that you can ship real projects',
		'Get excited about what\'s possible'
	];

	let firstWinComplete = $state(false);
	let showConfetti = $state(false);

	const sampleCode = `// Your first vibe coding win!
// This code was described, not typed

function greetUser(name) {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  return greeting + ", " + name + "!";
}

// Try it out
console.log(greetUser("Vibe Coder"));`;

	function handleCodeRun(code: string) {
		if (!firstWinComplete) {
			firstWinComplete = true;
			showConfetti = true;
			progressStore.completeSection('welcome', 'first-win');
			progressStore.addXp(XP_REWARDS.completeChallenge);

			setTimeout(() => {
				showConfetti = false;
			}, 3000);
		}
	}

	function completeModule() {
		progressStore.completeModule('welcome');
	}
</script>

<ModuleLayout {module}>
	{#if showConfetti}
		<div class="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
			<div class="text-6xl animate-bounce">
				+{XP_REWARDS.completeChallenge} XP
			</div>
		</div>
	{/if}

	<LearningObjectives {objectives} />

	<ModuleSection title="Welcome to Vibeship Academy" sectionId="intro">
		<div class="p-6 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/20 mb-6">
			<h3 class="text-xl font-bold text-text-primary mb-2">
				You're about to change how you build software.
			</h3>
			<p class="text-text-secondary">
				In the next 5 minutes, you'll experience something that would have been science fiction just a few years ago:
				you'll describe what you want in plain English, and working code will appear.
			</p>
		</div>

		<p class="text-text-secondary mb-4">
			This is <strong class="text-text-primary">vibe coding</strong> - a new way to build where your ideas,
			not your typing speed, determine how fast you ship.
		</p>
	</ModuleSection>

	<ModuleSection title="What is Vibe Coding?" sectionId="what-is-vibe">
		<div class="space-y-4">
			<p class="text-text-secondary">
				Vibe coding is the practice of building software by describing what you want to an AI assistant.
				Instead of memorizing syntax or debugging typos, you focus on <em>what</em> you want to create.
			</p>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div class="p-4 bg-surface-card border border-surface-border">
					<div class="text-2xl mb-2">1</div>
					<h4 class="font-semibold text-text-primary mb-1">Describe</h4>
					<p class="text-text-secondary text-sm">Tell Claude what you want in plain English</p>
				</div>

				<div class="p-4 bg-surface-card border border-surface-border">
					<div class="text-2xl mb-2">2</div>
					<h4 class="font-semibold text-text-primary mb-1">Review</h4>
					<p class="text-text-secondary text-sm">Claude generates code and explains it</p>
				</div>

				<div class="p-4 bg-surface-card border border-surface-border">
					<div class="text-2xl mb-2">3</div>
					<h4 class="font-semibold text-text-primary mb-1">Refine</h4>
					<p class="text-text-secondary text-sm">Iterate until it's exactly what you need</p>
				</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Who is This For?" sectionId="who">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-accent-primary mb-2">Complete Beginners</h4>
				<p class="text-text-secondary text-sm">
					Never written code before? Perfect. You'll learn to build while learning how software works.
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-accent-primary mb-2">Entrepreneurs & Founders</h4>
				<p class="text-text-secondary text-sm">
					Have ideas but no technical co-founder? Ship your MVP yourself.
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-accent-primary mb-2">Experienced Developers</h4>
				<p class="text-text-secondary text-sm">
					Already code? Multiply your output by 10x with AI assistance.
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-accent-primary mb-2">Anyone with Ideas</h4>
				<p class="text-text-secondary text-sm">
					The only requirement is curiosity and a willingness to try.
				</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Your First Win" sectionId="first-win">
		<p class="text-text-secondary mb-4">
			Below is code that was generated by describing what we wanted. Click <strong>Run</strong> to see it work.
			This is your first taste of vibe coding - code that came from an idea, not from memorizing syntax.
		</p>

		<div class="mb-4">
			<div class="text-sm text-text-muted mb-2 p-3 bg-surface-elevated border border-surface-border">
				<strong>Prompt used:</strong> "Create a JavaScript function that greets a user with Good morning/afternoon/evening based on the current time"
			</div>
		</div>

		<CodePlayground initialCode={sampleCode} onRun={handleCodeRun} />

		{#if firstWinComplete}
			<div class="mt-4 p-4 bg-status-success/10 border border-status-success/20">
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-semibold">First Win Complete!</span>
				</div>
				<p class="text-text-secondary text-sm">
					You just ran code that was described, not typed. Imagine doing this for entire applications.
					That's what you'll learn in this academy.
				</p>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="What You'll Build" sectionId="what-youll-build">
		<p class="text-text-secondary mb-4">
			By the end of this academy, you'll have shipped a real project to the internet.
			Not a tutorial project that sits on your computer - a live application with a real URL.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-3">Your Journey</h4>
			<ul class="space-y-2">
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Set up your development environment with AI tools</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Learn to navigate your computer like a developer</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Master prompting Claude Code for maximum productivity</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Write a PRD that Claude can turn into code</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Build and deploy a real application</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary">
					<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
					</svg>
					<span>Earn your Vibeship Academy badge</span>
				</li>
			</ul>
		</div>
	</ModuleSection>

	<ModuleSection title="Ready to Start?" sectionId="ready">
		<div class="text-center p-6 bg-surface-card border border-surface-border">
			<h3 class="text-xl font-bold text-text-primary mb-2">
				Your journey begins now.
			</h3>
			<p class="text-text-secondary mb-6">
				In the next module, you'll set up your cloud account - the foundation for deploying your projects.
			</p>

			<button onclick={completeModule} class="btn-primary text-lg px-8 py-3">
				Complete Module & Continue
			</button>
		</div>
	</ModuleSection>

	<ModuleNavigation currentModuleId="welcome" />
</ModuleLayout>
