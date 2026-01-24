<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'tools')!;

	const objectives = [
		'Understand the essential tools for vibe coding',
		'Know the difference between code editors and IDEs',
		'Choose the right tools for your needs',
		'Understand how AI tools integrate with development'
	];

	const tools = [
		{
			name: 'VS Code',
			category: 'Code Editor',
			description: 'Free, powerful, extensible. The most popular editor for web development.',
			recommendation: 'Recommended for beginners',
			link: 'https://code.visualstudio.com'
		},
		{
			name: 'Cursor',
			category: 'AI-Native Editor',
			description: 'VS Code fork with built-in AI. Great for vibe coding.',
			recommendation: 'Best for AI-first workflow',
			link: 'https://cursor.sh'
		},
		{
			name: 'Claude Code',
			category: 'AI CLI',
			description: 'Anthropic\'s CLI tool. Works alongside any editor.',
			recommendation: 'Required for this academy',
			link: 'https://claude.ai/code'
		},
		{
			name: 'Node.js',
			category: 'Runtime',
			description: 'Runs JavaScript outside the browser. Required for modern web dev.',
			recommendation: 'Required',
			link: 'https://nodejs.org'
		},
		{
			name: 'Git',
			category: 'Version Control',
			description: 'Tracks changes to your code. Essential for any project.',
			recommendation: 'Required',
			link: 'https://git-scm.com'
		}
	];

	let toolsExplored = $state(false);

	function markToolsExplored() {
		toolsExplored = true;
		progressStore.completeSection('tools', 'explored');
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What is VS Code?',
			options: [
				{ id: 'a', text: 'A programming language', isCorrect: false },
				{ id: 'b', text: 'A code editor where you write code', isCorrect: true },
				{ id: 'c', text: 'A hosting service', isCorrect: false },
				{ id: 'd', text: 'A database', isCorrect: false }
			],
			explanation: 'VS Code is a code editor - the application where you write and edit your code.'
		},
		{
			id: 'q2',
			question: 'What makes Cursor different from VS Code?',
			options: [
				{ id: 'a', text: 'It\'s more colorful', isCorrect: false },
				{ id: 'b', text: 'It has built-in AI features', isCorrect: true },
				{ id: 'c', text: 'It\'s faster', isCorrect: false },
				{ id: 'd', text: 'It only works on Mac', isCorrect: false }
			],
			explanation: 'Cursor is built on VS Code but adds native AI features, making it ideal for vibe coding.'
		},
		{
			id: 'q3',
			question: 'What is Node.js used for?',
			options: [
				{ id: 'a', text: 'Designing websites', isCorrect: false },
				{ id: 'b', text: 'Running JavaScript outside the browser', isCorrect: true },
				{ id: 'c', text: 'Storing data', isCorrect: false },
				{ id: 'd', text: 'Sending emails', isCorrect: false }
			],
			explanation: 'Node.js lets you run JavaScript on your computer (not just in a browser), which is needed for modern web development tools.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('tools');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="The Vibe Coding Toolkit" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Before you can build, you need tools. The good news: all the essential tools are free.
			Here's what you'll need and why.
		</p>

		<div class="p-4 bg-accent-muted border border-accent-primary/30 mb-4">
			<h4 class="font-semibold text-accent-primary mb-2">Keep It Simple</h4>
			<p class="text-text-secondary text-sm">
				You don't need every tool on this list. Start with the essentials (VS Code, Node.js, Git)
				and add more as you need them.
			</p>
		</div>
	</ModuleSection>

	<ModuleSection title="Essential Tools" sectionId="tools">
		<div class="space-y-4">
			{#each tools as tool}
				<div class="p-4 bg-surface-card border border-surface-border">
					<div class="flex items-start justify-between mb-2">
						<div>
							<h4 class="font-semibold text-text-primary">{tool.name}</h4>
							<span class="text-xs text-text-muted">{tool.category}</span>
						</div>
						<span class="text-xs px-2 py-1 bg-accent-muted text-accent-primary">
							{tool.recommendation}
						</span>
					</div>
					<p class="text-text-secondary text-sm mb-2">{tool.description}</p>
					<a
						href={tool.link}
						target="_blank"
						rel="noopener noreferrer"
						class="text-accent-primary text-sm hover:underline"
					>
						{tool.link} →
					</a>
				</div>
			{/each}
		</div>

		{#if !toolsExplored}
			<button onclick={markToolsExplored} class="btn-primary mt-4">
				I've Reviewed the Tools
			</button>
		{:else}
			<div class="mt-4 flex items-center gap-2 text-status-success">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span>Tools explored! +{XP_REWARDS.completeSection} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Editor vs IDE vs CLI" sectionId="comparison">
		<p class="text-text-secondary mb-4">
			You'll hear these terms a lot. Here's what they mean:
		</p>

		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Code Editor</h4>
				<p class="text-text-secondary text-sm">
					A lightweight app for writing code. Think of it like a word processor for code.
					<strong class="text-text-primary">Examples:</strong> VS Code, Sublime Text, Notepad++
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">IDE (Integrated Development Environment)</h4>
				<p class="text-text-secondary text-sm">
					An editor plus lots of built-in tools for debugging, testing, deployment, etc.
					Heavier but more features.
					<strong class="text-text-primary">Examples:</strong> WebStorm, Visual Studio
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">CLI (Command Line Interface)</h4>
				<p class="text-text-secondary text-sm">
					A tool you use by typing commands in the terminal. Claude Code is a CLI.
					<strong class="text-text-primary">Examples:</strong> Claude Code, npm, git
				</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Our Recommended Setup" sectionId="recommendation">
		<div class="p-6 bg-surface-card border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-4">For This Academy</h4>

			<div class="space-y-3">
				<div class="flex items-center gap-3">
					<div class="w-8 h-8 bg-status-success flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">1</span>
					</div>
					<div>
						<div class="font-medium text-text-primary">VS Code or Cursor</div>
						<div class="text-text-muted text-sm">Your code editor</div>
					</div>
				</div>

				<div class="flex items-center gap-3">
					<div class="w-8 h-8 bg-status-success flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">2</span>
					</div>
					<div>
						<div class="font-medium text-text-primary">Claude Code</div>
						<div class="text-text-muted text-sm">Your AI assistant in the terminal</div>
					</div>
				</div>

				<div class="flex items-center gap-3">
					<div class="w-8 h-8 bg-status-success flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">3</span>
					</div>
					<div>
						<div class="font-medium text-text-primary">Node.js (LTS version)</div>
						<div class="text-text-muted text-sm">Required for running JavaScript tools</div>
					</div>
				</div>

				<div class="flex items-center gap-3">
					<div class="w-8 h-8 bg-status-success flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">4</span>
					</div>
					<div>
						<div class="font-medium text-text-primary">Git</div>
						<div class="text-text-muted text-sm">For version control and GitHub</div>
					</div>
				</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="tools" />
</ModuleLayout>
