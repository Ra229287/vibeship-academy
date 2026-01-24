<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import CodePlayground from '$lib/components/interactive/CodePlayground.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'claude-code')!;

	const objectives = [
		'Understand what Claude Code is and how it differs from ChatGPT',
		'Install Claude Code CLI on your system',
		'Have your first successful conversation',
		'Learn effective prompting patterns for coding'
	];

	let installStep = $state(0);
	let firstConversationComplete = $state(false);

	const installSteps = [
		{
			title: 'Install Node.js',
			description: 'Claude Code requires Node.js 18 or later',
			command: 'Download from nodejs.org or use your package manager',
			verification: 'node --version'
		},
		{
			title: 'Install Claude Code',
			description: 'Use npm to install the CLI globally',
			command: 'npm install -g @anthropic-ai/claude-code',
			verification: 'claude --version'
		},
		{
			title: 'Authenticate',
			description: 'Log in with your Anthropic account',
			command: 'claude auth login',
			verification: 'Opens browser for authentication'
		},
		{
			title: 'Start Claude Code',
			description: 'Launch Claude Code in your project directory',
			command: 'claude',
			verification: 'Interactive session starts'
		}
	];

	function nextStep() {
		if (installStep < installSteps.length - 1) {
			installStep++;
			progressStore.completeSection('claude-code', `install-step-${installStep}`);
		}
	}

	function prevStep() {
		if (installStep > 0) {
			installStep--;
		}
	}

	const promptPatterns = [
		{
			name: 'Be Specific',
			bad: 'Make it better',
			good: 'Add form validation that shows error messages inline below each input field',
			why: 'Specific prompts get specific results'
		},
		{
			name: 'Provide Context',
			bad: 'Fix the bug',
			good: 'The login form submits but shows a 401 error. The backend expects a JWT token.',
			why: 'Context helps Claude understand your codebase'
		},
		{
			name: 'Ask for Explanation',
			bad: 'Just do it',
			good: 'Implement this and explain why you chose this approach',
			why: 'Understanding helps you learn and catch issues'
		},
		{
			name: 'Iterate',
			bad: 'Perfect first try or nothing',
			good: 'Good start, but can we also handle the edge case where...',
			why: 'Vibe coding is collaborative, not one-shot'
		}
	];

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What is Claude Code?',
			options: [
				{ id: 'a', text: 'A text editor', isCorrect: false },
				{ id: 'b', text: 'An AI coding assistant that runs in your terminal', isCorrect: true },
				{ id: 'c', text: 'A programming language', isCorrect: false },
				{ id: 'd', text: 'A cloud hosting service', isCorrect: false }
			],
			explanation: 'Claude Code is an AI-powered CLI tool that helps you write, debug, and understand code directly in your terminal.'
		},
		{
			id: 'q2',
			question: 'What makes a good prompt for Claude Code?',
			options: [
				{ id: 'a', text: 'Short and vague', isCorrect: false },
				{ id: 'b', text: 'Long paragraphs with everything you know', isCorrect: false },
				{ id: 'c', text: 'Specific, with relevant context', isCorrect: true },
				{ id: 'd', text: 'Just code snippets', isCorrect: false }
			],
			explanation: 'Good prompts are specific about what you want and include relevant context like error messages, tech stack, and constraints.'
		},
		{
			id: 'q3',
			question: 'How should you approach vibe coding?',
			options: [
				{ id: 'a', text: 'Expect perfection on first try', isCorrect: false },
				{ id: 'b', text: 'Iteratively refine through conversation', isCorrect: true },
				{ id: 'c', text: 'Never ask follow-up questions', isCorrect: false },
				{ id: 'd', text: 'Only use it for simple tasks', isCorrect: false }
			],
			explanation: 'Vibe coding is collaborative. Start with a prompt, review the output, and refine through conversation.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('claude-code');
		}
	}

	function markConversationComplete() {
		firstConversationComplete = true;
		progressStore.completeSection('claude-code', 'first-conversation');
		progressStore.addXp(XP_REWARDS.completeChallenge);
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="What is Claude Code?" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Claude Code is your AI pair programmer. Unlike ChatGPT which works through a web interface,
			Claude Code runs directly in your terminal, right where you code.
		</p>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Traditional Coding</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>Write code alone</li>
					<li>Google errors one by one</li>
					<li>Copy-paste from Stack Overflow</li>
					<li>Debug through trial and error</li>
				</ul>
			</div>

			<div class="p-4 bg-accent-muted border border-accent-primary/30">
				<h4 class="font-semibold text-accent-primary mb-2">Vibe Coding with Claude</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>Describe what you want in plain English</li>
					<li>Get working code with explanations</li>
					<li>Iterate through conversation</li>
					<li>Learn patterns as you build</li>
				</ul>
			</div>
		</div>

		<div class="p-4 bg-surface-elevated border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-2">Key Capabilities</h4>
			<div class="grid grid-cols-2 gap-2 text-sm text-text-secondary">
				<div>Write new code</div>
				<div>Explain existing code</div>
				<div>Debug errors</div>
				<div>Refactor and improve</div>
				<div>Run terminal commands</div>
				<div>Edit multiple files</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Installation Guide" sectionId="installation">
		<div class="mb-4">
			<div class="flex items-center gap-2 mb-4">
				{#each installSteps as step, i}
					<div
						class="w-8 h-8 flex items-center justify-center text-sm font-medium border"
						class:bg-accent-primary={i === installStep}
						class:bg-status-success={i < installStep}
						class:text-white={i <= installStep}
						class:border-surface-border={i > installStep}
						class:text-text-muted={i > installStep}
					>
						{#if i < installStep}
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{:else}
							{i + 1}
						{/if}
					</div>
					{#if i < installSteps.length - 1}
						<div class="flex-1 h-px bg-surface-border max-w-8"></div>
					{/if}
				{/each}
			</div>
		</div>

		{@const currentStep = installSteps[installStep]}
		<div class="p-6 bg-surface-card border border-surface-border">
			<h4 class="text-lg font-semibold text-text-primary mb-2">
				Step {installStep + 1}: {currentStep.title}
			</h4>
			<p class="text-text-secondary mb-4">{currentStep.description}</p>

			<div class="p-3 bg-black font-mono text-sm text-accent-primary mb-4">
				$ {currentStep.command}
			</div>

			<div class="text-sm text-text-muted mb-4">
				<span class="font-medium">Verify:</span> {currentStep.verification}
			</div>

			<div class="flex gap-2">
				{#if installStep > 0}
					<button onclick={prevStep} class="btn-ghost">
						Previous
					</button>
				{/if}
				{#if installStep < installSteps.length - 1}
					<button onclick={nextStep} class="btn-primary">
						Next Step
					</button>
				{:else}
					<div class="flex items-center gap-2 text-status-success">
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
						</svg>
						<span>Installation Complete!</span>
					</div>
				{/if}
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Your First Conversation" sectionId="first-conversation">
		<p class="text-text-secondary mb-4">
			Once installed, start Claude Code by typing <code class="bg-surface-elevated px-1">claude</code> in your terminal.
			Here's an example first conversation:
		</p>

		<div class="p-4 bg-black font-mono text-sm mb-4">
			<div class="text-text-muted mb-2">~/my-project $</div>
			<div class="text-accent-primary mb-4">claude</div>
			<div class="text-text-secondary mb-2">Claude Code v1.0.0</div>
			<div class="text-text-muted mb-4">Type your message or /help for commands</div>

			<div class="border-l-2 border-accent-primary pl-3 mb-4">
				<div class="text-text-muted text-xs mb-1">You:</div>
				<div class="text-text-primary">Create a simple HTML page with a button that shows an alert when clicked</div>
			</div>

			<div class="border-l-2 border-status-success pl-3">
				<div class="text-text-muted text-xs mb-1">Claude:</div>
				<div class="text-text-secondary">I'll create a simple HTML page for you with a button that triggers an alert.</div>
				<div class="text-text-muted mt-2 text-xs">[Creates index.html with the requested functionality]</div>
			</div>
		</div>

		{#if !firstConversationComplete}
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Try It Yourself</h4>
				<p class="text-text-secondary text-sm mb-4">
					Open your terminal, run <code class="bg-surface-bg px-1">claude</code>, and ask it to create something simple.
					Come back and mark this complete when done!
				</p>
				<button onclick={markConversationComplete} class="btn-primary">
					I've Had My First Conversation
				</button>
			</div>
		{:else}
			<div class="flex items-center gap-2 text-status-success p-4 bg-status-success/10 border border-status-success/20">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span class="font-medium">First conversation complete! +{XP_REWARDS.completeChallenge} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Effective Prompting Patterns" sectionId="prompting">
		<p class="text-text-secondary mb-4">
			The quality of Claude's responses depends heavily on how you ask. Here are patterns that work:
		</p>

		<div class="space-y-4">
			{#each promptPatterns as pattern}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-3">{pattern.name}</h4>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
						<div class="p-3 bg-status-error/10 border border-status-error/20">
							<div class="text-xs text-status-error font-medium mb-1">Avoid</div>
							<div class="text-text-secondary text-sm">"{pattern.bad}"</div>
						</div>

						<div class="p-3 bg-status-success/10 border border-status-success/20">
							<div class="text-xs text-status-success font-medium mb-1">Better</div>
							<div class="text-text-secondary text-sm">"{pattern.good}"</div>
						</div>
					</div>

					<p class="text-text-muted text-sm">{pattern.why}</p>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Common Commands" sectionId="commands">
		<div class="space-y-3">
			<div class="p-3 bg-surface-elevated border border-surface-border">
				<code class="text-accent-primary">/help</code>
				<span class="text-text-secondary text-sm ml-2">Show all available commands</span>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border">
				<code class="text-accent-primary">/clear</code>
				<span class="text-text-secondary text-sm ml-2">Clear conversation history</span>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border">
				<code class="text-accent-primary">/compact</code>
				<span class="text-text-secondary text-sm ml-2">Summarize and compact the conversation</span>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border">
				<code class="text-accent-primary">/cost</code>
				<span class="text-text-secondary text-sm ml-2">Show token usage and cost</span>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border">
				<code class="text-accent-primary">Ctrl+C</code>
				<span class="text-text-secondary text-sm ml-2">Cancel current operation</span>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="claude-code" />
</ModuleLayout>
