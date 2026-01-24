<script lang="ts">
	import { DEEP_DIVES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = DEEP_DIVES.find(m => m.id === 'maintainable-code')!;

	const objectives = [
		'Write code that your future self will thank you for',
		'Understand when and how to refactor',
		'Use comments effectively (less is more)',
		'Structure projects for long-term success'
	];

	let sectionComplete = $state(false);

	function markSectionComplete() {
		sectionComplete = true;
		progressStore.completeSection('maintainable-code', 'principles');
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'When should you add comments to your code?',
			options: [
				{ id: 'a', text: 'For every line of code', isCorrect: false },
				{ id: 'b', text: 'Only when the "why" isn\'t obvious from the code', isCorrect: true },
				{ id: 'c', text: 'Never - good code needs no comments', isCorrect: false },
				{ id: 'd', text: 'Only at the start of files', isCorrect: false }
			],
			explanation: 'Comments should explain WHY, not WHAT. If you need to explain what the code does, consider rewriting it to be clearer.'
		},
		{
			id: 'q2',
			question: 'What is refactoring?',
			options: [
				{ id: 'a', text: 'Rewriting the entire application', isCorrect: false },
				{ id: 'b', text: 'Improving code structure without changing behavior', isCorrect: true },
				{ id: 'c', text: 'Adding new features', isCorrect: false },
				{ id: 'd', text: 'Fixing bugs', isCorrect: false }
			],
			explanation: 'Refactoring improves the internal structure of code without changing what it does. It makes code easier to understand and modify.'
		},
		{
			id: 'q3',
			question: 'What is "technical debt"?',
			options: [
				{ id: 'a', text: 'Money owed for software licenses', isCorrect: false },
				{ id: 'b', text: 'Future work created by taking shortcuts now', isCorrect: true },
				{ id: 'c', text: 'Server hosting costs', isCorrect: false },
				{ id: 'd', text: 'Time spent learning new technologies', isCorrect: false }
			],
			explanation: 'Technical debt is the implied cost of future rework caused by choosing an easy solution now instead of a better approach.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('maintainable-code');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Writing for Your Future Self" sectionId="intro">
		<p class="text-text-secondary mb-4">
			You will forget what your code does. In a month, in a week, sometimes even tomorrow.
			Write code that explains itself.
		</p>

		<div class="p-4 bg-accent-muted border border-accent-primary/30">
			<blockquote class="text-text-primary italic">
				"Always code as if the person who ends up maintaining your code is a violent psychopath who knows where you live."
			</blockquote>
			<cite class="text-text-muted text-sm">- John Woods</cite>
		</div>
	</ModuleSection>

	<ModuleSection title="Comments: Less is More" sectionId="comments">
		<p class="text-text-secondary mb-4">
			Good code rarely needs comments. When you do comment, explain WHY, not WHAT.
		</p>

		<div class="space-y-4">
			<div class="p-4 bg-status-error/10 border border-status-error/20">
				<div class="text-status-error text-sm font-medium mb-2">Bad Comment</div>
				<pre class="text-text-secondary text-sm font-mono">{'// Increment i by 1\ni++;'}</pre>
				<p class="text-text-muted text-xs mt-2">This comment adds no value - the code is self-explanatory.</p>
			</div>

			<div class="p-4 bg-status-success/10 border border-status-success/20">
				<div class="text-status-success text-sm font-medium mb-2">Good Comment</div>
				<pre class="text-text-secondary text-sm font-mono">{'// Safari requires this delay due to animation timing bug\nawait delay(100);'}</pre>
				<p class="text-text-muted text-xs mt-2">This explains WHY - context that isn't obvious from the code.</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="When to Refactor" sectionId="refactoring">
		<p class="text-text-secondary mb-4">
			Refactoring is improving code without changing what it does. Here's when to do it:
		</p>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-status-success mb-2">Good Times to Refactor</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>Before adding a new feature</li>
					<li>After getting something working</li>
					<li>When you spot a pattern three times</li>
					<li>When tests are green</li>
				</ul>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-status-error mb-2">Bad Times to Refactor</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>During a deadline crunch</li>
					<li>Without tests in place</li>
					<li>When you don't understand the code</li>
					<li>Just because you feel like it</li>
				</ul>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Project Structure" sectionId="structure">
		<p class="text-text-secondary mb-4">
			A good folder structure helps you and others find code quickly.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border mb-4">
			<h4 class="font-semibold text-text-primary mb-3">Recommended SvelteKit Structure</h4>
			<div class="font-mono text-sm text-text-secondary space-y-1">
				<div>src/</div>
				<div class="ml-4">├── routes/          <span class="text-text-muted"># Pages</span></div>
				<div class="ml-4">├── lib/</div>
				<div class="ml-8">├── components/  <span class="text-text-muted"># Reusable UI</span></div>
				<div class="ml-8">├── stores/      <span class="text-text-muted"># State management</span></div>
				<div class="ml-8">├── utils/       <span class="text-text-muted"># Helper functions</span></div>
				<div class="ml-8">└── types/       <span class="text-text-muted"># TypeScript types</span></div>
			</div>
		</div>

		{#if !sectionComplete}
			<button onclick={markSectionComplete} class="btn-primary">
				I've Reviewed the Principles
			</button>
		{:else}
			<div class="flex items-center gap-2 text-status-success">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span>Section complete! +{XP_REWARDS.completeSection} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Technical Debt" sectionId="tech-debt">
		<p class="text-text-secondary mb-4">
			Technical debt is future work you create by taking shortcuts today.
			It's not always bad - sometimes shipping fast matters more.
		</p>

		<div class="p-4 bg-surface-elevated border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-2">Managing Technical Debt</h4>
			<ul class="text-text-secondary text-sm space-y-2">
				<li><strong>Track it:</strong> Leave TODO comments or use a task list</li>
				<li><strong>Pay it down:</strong> Schedule time to address it regularly</li>
				<li><strong>Be intentional:</strong> Know when you're creating it</li>
				<li><strong>Don't over-engineer:</strong> Sometimes simple is fine for now</li>
			</ul>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="maintainable-code" />
</ModuleLayout>
