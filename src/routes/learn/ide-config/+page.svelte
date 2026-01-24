<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'ide-config')!;

	const objectives = [
		'Install and configure VS Code for web development',
		'Set up essential extensions',
		'Configure your terminal',
		'Create your first project folder'
	];

	let vscodeInstalled = $state(false);
	let extensionsInstalled = $state(false);
	let projectCreated = $state(false);

	const extensions = [
		{ name: 'Svelte for VS Code', id: 'svelte.svelte-vscode', description: 'Syntax highlighting and IntelliSense for Svelte' },
		{ name: 'Prettier', id: 'esbenp.prettier-vscode', description: 'Auto-formats your code to be consistent' },
		{ name: 'ESLint', id: 'dbaeumer.vscode-eslint', description: 'Finds and fixes problems in your code' },
		{ name: 'GitLens', id: 'eamodio.gitlens', description: 'Enhanced Git features in VS Code' },
		{ name: 'Error Lens', id: 'usernamehw.errorlens', description: 'Shows errors inline in your code' }
	];

	function markVSCodeInstalled() {
		vscodeInstalled = true;
		progressStore.completeSection('ide-config', 'vscode');
	}

	function markExtensionsInstalled() {
		extensionsInstalled = true;
		progressStore.completeSection('ide-config', 'extensions');
	}

	function markProjectCreated() {
		projectCreated = true;
		progressStore.completeSection('ide-config', 'project');
		progressStore.addXp(XP_REWARDS.completeChallenge);
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What is an extension in VS Code?',
			options: [
				{ id: 'a', text: 'A file type', isCorrect: false },
				{ id: 'b', text: 'An add-on that adds new features', isCorrect: true },
				{ id: 'c', text: 'A folder structure', isCorrect: false },
				{ id: 'd', text: 'A programming language', isCorrect: false }
			],
			explanation: 'Extensions are add-ons that extend VS Code\'s functionality - like apps for your editor.'
		},
		{
			id: 'q2',
			question: 'What does Prettier do?',
			options: [
				{ id: 'a', text: 'Makes your code run faster', isCorrect: false },
				{ id: 'b', text: 'Automatically formats your code style', isCorrect: true },
				{ id: 'c', text: 'Finds bugs in your code', isCorrect: false },
				{ id: 'd', text: 'Deploys your website', isCorrect: false }
			],
			explanation: 'Prettier is a code formatter - it automatically adjusts spacing, indentation, and style so your code looks consistent.'
		},
		{
			id: 'q3',
			question: 'What is the terminal in VS Code?',
			options: [
				{ id: 'a', text: 'Where you write code', isCorrect: false },
				{ id: 'b', text: 'A command line interface built into the editor', isCorrect: true },
				{ id: 'c', text: 'Where you see your website preview', isCorrect: false },
				{ id: 'd', text: 'A settings panel', isCorrect: false }
			],
			explanation: 'VS Code has a built-in terminal where you can run commands without leaving your editor.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('ide-config');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Installing VS Code" sectionId="install">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">1</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Download VS Code</h4>
						<p class="text-text-secondary text-sm">
							Go to <a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer" class="text-accent-primary hover:underline">code.visualstudio.com</a> and download for your operating system
						</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">2</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Run the installer</h4>
						<p class="text-text-secondary text-sm">Accept the defaults, but make sure to check "Add to PATH"</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">3</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Open VS Code</h4>
						<p class="text-text-secondary text-sm">Launch the application. You should see the welcome screen.</p>
					</div>
				</div>
			</div>

			{#if !vscodeInstalled}
				<button onclick={markVSCodeInstalled} class="btn-primary">
					I've Installed VS Code
				</button>
			{:else}
				<div class="flex items-center gap-2 text-status-success">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span>VS Code installed! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{/if}
		</div>
	</ModuleSection>

	<ModuleSection title="Essential Extensions" sectionId="extensions">
		<p class="text-text-secondary mb-4">
			Extensions supercharge VS Code. Here are the must-haves for web development:
		</p>

		<div class="space-y-3 mb-4">
			{#each extensions as ext}
				<div class="p-3 bg-surface-elevated border border-surface-border flex items-start gap-3">
					<div class="flex-1">
						<div class="font-medium text-text-primary">{ext.name}</div>
						<div class="text-text-secondary text-sm">{ext.description}</div>
						<code class="text-xs text-text-muted">{ext.id}</code>
					</div>
				</div>
			{/each}
		</div>

		<div class="p-4 bg-surface-card border border-surface-border mb-4">
			<h4 class="font-semibold text-text-primary mb-2">How to Install Extensions</h4>
			<ol class="text-text-secondary text-sm space-y-1 list-decimal list-inside">
				<li>Click the Extensions icon in the left sidebar (or press Ctrl/Cmd + Shift + X)</li>
				<li>Search for the extension name</li>
				<li>Click "Install"</li>
			</ol>
		</div>

		{#if !extensionsInstalled}
			<button onclick={markExtensionsInstalled} class="btn-primary">
				I've Installed the Extensions
			</button>
		{:else}
			<div class="flex items-center gap-2 text-status-success">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span>Extensions installed! +{XP_REWARDS.completeSection} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Terminal Setup" sectionId="terminal">
		<p class="text-text-secondary mb-4">
			VS Code has a built-in terminal. Here's how to use it:
		</p>

		<div class="p-4 bg-surface-card border border-surface-border mb-4">
			<h4 class="font-semibold text-text-primary mb-3">Open the Terminal</h4>
			<div class="space-y-2 text-text-secondary text-sm">
				<p><strong>Keyboard shortcut:</strong> <code class="bg-surface-elevated px-1">Ctrl + `</code> (backtick, below Esc)</p>
				<p><strong>Or:</strong> Menu → View → Terminal</p>
			</div>
		</div>

		<div class="p-3 bg-black font-mono text-sm text-text-secondary mb-4">
			<div class="text-text-muted"># Try these commands in your terminal:</div>
			<div class="text-accent-primary mt-2">pwd</div>
			<div class="text-text-muted text-xs">Shows your current directory</div>
			<div class="text-accent-primary mt-2">node --version</div>
			<div class="text-text-muted text-xs">Checks if Node.js is installed</div>
			<div class="text-accent-primary mt-2">git --version</div>
			<div class="text-text-muted text-xs">Checks if Git is installed</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Create Your Projects Folder" sectionId="project-folder">
		<p class="text-text-secondary mb-4">
			Every project needs a home. Let's create an organized folder structure for your work.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border mb-4">
			<h4 class="font-semibold text-text-primary mb-3">Recommended Structure</h4>
			<div class="font-mono text-sm text-text-secondary">
				<div>~/projects/</div>
				<div class="ml-4">├── vibeship-academy/</div>
				<div class="ml-4">├── my-first-app/</div>
				<div class="ml-4">└── experiments/</div>
			</div>
		</div>

		<div class="p-3 bg-black font-mono text-sm mb-4">
			<div class="text-text-muted"># Create your projects folder:</div>
			<div class="text-accent-primary">mkdir -p ~/projects</div>
			<div class="text-accent-primary">cd ~/projects</div>
		</div>

		{#if !projectCreated}
			<button onclick={markProjectCreated} class="btn-primary">
				I've Created My Projects Folder
			</button>
		{:else}
			<div class="p-4 bg-status-success/10 border border-status-success/20">
				<div class="flex items-center gap-2 text-status-success">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-semibold">Development environment ready! +{XP_REWARDS.completeChallenge} XP</span>
				</div>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="ide-config" />
</ModuleLayout>
