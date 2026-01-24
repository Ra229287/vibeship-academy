<script lang="ts">
	import { DEEP_DIVES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = DEEP_DIVES.find(m => m.id === 'clean-code')!;

	const objectives = [
		'Understand what "clean code" means in practice',
		'Learn naming conventions that communicate intent',
		'Write functions that do one thing well',
		'Recognize common code smells'
	];

	const codeSmells = [
		{
			name: 'Long Functions',
			sign: 'Functions longer than 20-30 lines',
			fix: 'Break into smaller, focused functions'
		},
		{
			name: 'Magic Numbers',
			sign: 'Unexplained numbers like `if (status === 3)`',
			fix: 'Use named constants: `if (status === STATUS_ACTIVE)`'
		},
		{
			name: 'Duplicate Code',
			sign: 'Same code appears in multiple places',
			fix: 'Extract into a reusable function'
		},
		{
			name: 'Unclear Names',
			sign: 'Variables like `x`, `temp`, `data`',
			fix: 'Use descriptive names: `userAge`, `tempFilePath`, `userData`'
		}
	];

	const namingExamples = [
		{ bad: 'x', good: 'userAge', why: 'Describes what it holds' },
		{ bad: 'fn()', good: 'calculateTotal()', why: 'Describes what it does' },
		{ bad: 'data', good: 'userProfile', why: 'Specifies what data' },
		{ bad: 'temp', good: 'temporaryFilePath', why: 'Clarifies purpose' }
	];

	let sectionComplete = $state(false);

	function markSectionComplete() {
		sectionComplete = true;
		progressStore.completeSection('clean-code', 'principles');
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What makes a good function name?',
			options: [
				{ id: 'a', text: 'Short (like `fn` or `x`)', isCorrect: false },
				{ id: 'b', text: 'Describes what the function does', isCorrect: true },
				{ id: 'c', text: 'Uses abbreviations to save typing', isCorrect: false },
				{ id: 'd', text: 'Includes the author\'s initials', isCorrect: false }
			],
			explanation: 'Good names are self-documenting. `calculateOrderTotal()` tells you exactly what it does without needing comments.'
		},
		{
			id: 'q2',
			question: 'What is a "code smell"?',
			options: [
				{ id: 'a', text: 'A syntax error', isCorrect: false },
				{ id: 'b', text: 'A pattern that suggests deeper problems', isCorrect: true },
				{ id: 'c', text: 'A security vulnerability', isCorrect: false },
				{ id: 'd', text: 'Slow-running code', isCorrect: false }
			],
			explanation: 'Code smells are patterns that, while not bugs, often indicate design problems that could cause issues later.'
		},
		{
			id: 'q3',
			question: 'What is the "Single Responsibility Principle"?',
			options: [
				{ id: 'a', text: 'Only one person should write each function', isCorrect: false },
				{ id: 'b', text: 'A function should do one thing well', isCorrect: true },
				{ id: 'c', text: 'Only one file per feature', isCorrect: false },
				{ id: 'd', text: 'One database per application', isCorrect: false }
			],
			explanation: 'Each function should have a single, clear purpose. If you can\'t describe what it does in one sentence, it\'s doing too much.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('clean-code');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="What is Clean Code?" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Clean code is code that's easy to read, understand, and modify.
			It's not about being clever - it's about being clear.
		</p>

		<div class="p-4 bg-accent-muted border border-accent-primary/30 mb-4">
			<blockquote class="text-text-primary italic">
				"Clean code reads like well-written prose."
			</blockquote>
			<cite class="text-text-muted text-sm">- Robert C. Martin</cite>
		</div>

		<p class="text-text-secondary">
			When you use Claude for vibe coding, asking for "clean code" helps generate
			more maintainable results. Understanding these principles lets you review
			and improve AI-generated code.
		</p>
	</ModuleSection>

	<ModuleSection title="Meaningful Names" sectionId="naming">
		<p class="text-text-secondary mb-4">
			Names should reveal intent. A reader should understand what something does
			without needing to read the implementation.
		</p>

		<div class="space-y-3 mb-4">
			{#each namingExamples as example}
				<div class="grid grid-cols-3 gap-3">
					<div class="p-2 bg-status-error/10 border border-status-error/20 text-center">
						<div class="text-xs text-status-error mb-1">Avoid</div>
						<code class="text-text-secondary">{example.bad}</code>
					</div>
					<div class="p-2 bg-status-success/10 border border-status-success/20 text-center">
						<div class="text-xs text-status-success mb-1">Better</div>
						<code class="text-text-secondary">{example.good}</code>
					</div>
					<div class="p-2 bg-surface-elevated border border-surface-border text-center">
						<div class="text-xs text-text-muted mb-1">Why</div>
						<span class="text-text-secondary text-xs">{example.why}</span>
					</div>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Code Smells" sectionId="smells">
		<p class="text-text-secondary mb-4">
			Code smells are patterns that suggest something might be wrong.
			They're not bugs, but they often lead to bugs.
		</p>

		<div class="space-y-4">
			{#each codeSmells as smell}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">{smell.name}</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
						<div class="text-text-secondary text-sm">
							<span class="text-status-warning font-medium">Sign:</span> {smell.sign}
						</div>
						<div class="text-text-secondary text-sm">
							<span class="text-status-success font-medium">Fix:</span> {smell.fix}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Function Principles" sectionId="functions">
		<div class="space-y-4">
			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Small Functions</h4>
				<p class="text-text-secondary text-sm mb-3">
					Functions should be small. Really small. 10-20 lines is a good target.
				</p>
				<div class="p-3 bg-surface-elevated font-mono text-xs text-text-muted">
					// Good: Small, focused functions<br/>
					function calculateSubtotal(items) {'{ }'}<br/>
					function applyDiscount(subtotal, discountCode) {'{ }'}<br/>
					function calculateTax(amount) {'{ }'}<br/>
					function calculateTotal(items, discountCode) {'{ }'}
				</div>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Do One Thing</h4>
				<p class="text-text-secondary text-sm">
					If a function does multiple things, split it up. Each function should have
					a single, clear purpose that can be described in one sentence.
				</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Limit Parameters</h4>
				<p class="text-text-secondary text-sm">
					Functions with many parameters are hard to use. If you need more than 3,
					consider passing an object instead.
				</p>
			</div>
		</div>

		{#if !sectionComplete}
			<button onclick={markSectionComplete} class="btn-primary mt-4">
				I've Learned These Principles
			</button>
		{:else}
			<div class="mt-4 flex items-center gap-2 text-status-success">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span>Principles reviewed! +{XP_REWARDS.completeSection} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="clean-code" />
</ModuleLayout>
