<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import TerminalSandbox from '$lib/components/interactive/TerminalSandbox.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'terminal')!;

	const objectives = [
		'Navigate the filesystem using cd, ls, and pwd',
		'Create and manage files and directories',
		'Understand relative vs absolute paths',
		'Debug common terminal errors'
	];

	// Challenge tracking
	let challenge1Complete = $state(false);
	let challenge2Complete = $state(false);
	let challenge3Complete = $state(false);
	let debuggingGameScore = $state(0);

	// Debugging game scenarios
	const debugScenarios = [
		{
			id: 1,
			error: 'bash: cd: my project: No such file or directory',
			question: 'Why did this command fail?',
			options: [
				{ id: 'a', text: 'The folder does not exist', isCorrect: false },
				{ id: 'b', text: 'Spaces in the name need quotes or escaping', isCorrect: true },
				{ id: 'c', text: 'cd command is not installed', isCorrect: false },
				{ id: 'd', text: 'You need to use sudo', isCorrect: false }
			],
			explanation: 'Directory names with spaces need quotes: cd "my project" or escape: cd my\\ project'
		},
		{
			id: 2,
			error: 'permission denied: ./script.sh',
			question: 'How do you fix this error?',
			options: [
				{ id: 'a', text: 'Delete the file and recreate it', isCorrect: false },
				{ id: 'b', text: 'Run chmod +x script.sh first', isCorrect: true },
				{ id: 'c', text: 'Use Windows instead', isCorrect: false },
				{ id: 'd', text: 'Add .exe to the filename', isCorrect: false }
			],
			explanation: 'Scripts need execute permission. Run chmod +x script.sh to add it.'
		},
		{
			id: 3,
			error: 'rm: cannot remove \'node_modules\': Is a directory',
			question: 'What command removes a directory?',
			options: [
				{ id: 'a', text: 'rm -r node_modules', isCorrect: true },
				{ id: 'b', text: 'delete node_modules', isCorrect: false },
				{ id: 'c', text: 'rm --force node_modules', isCorrect: false },
				{ id: 'd', text: 'remove node_modules', isCorrect: false }
			],
			explanation: 'Use rm -r (recursive) to remove directories. rm -rf skips confirmations.'
		}
	];

	let currentDebugScenario = $state(0);
	let showDebugResult = $state(false);
	let debugAnswer = $state<string | null>(null);

	function checkDebugAnswer(optionId: string) {
		if (showDebugResult) return;
		debugAnswer = optionId;
		showDebugResult = true;

		const scenario = debugScenarios[currentDebugScenario];
		const isCorrect = scenario.options.find(o => o.id === optionId)?.isCorrect;
		if (isCorrect) {
			debuggingGameScore++;
		}
	}

	function nextDebugScenario() {
		if (currentDebugScenario < debugScenarios.length - 1) {
			currentDebugScenario++;
			showDebugResult = false;
			debugAnswer = null;
		} else {
			// Game complete - award XP
			progressStore.addXp(XP_REWARDS.completeChallenge);
		}
	}

	const debuggingGameComplete = $derived(currentDebugScenario === debugScenarios.length - 1 && showDebugResult);

	// Challenge validators
	function handleChallenge1(command: string, output: string) {
		if (command.startsWith('cd ') && command.includes('projects')) {
			challenge1Complete = true;
			progressStore.completeSection('terminal', 'challenge-1');
		}
	}

	function handleChallenge2(command: string, output: string) {
		if (command.startsWith('mkdir ')) {
			challenge2Complete = true;
			progressStore.completeSection('terminal', 'challenge-2');
		}
	}

	function handleChallenge3(command: string, output: string) {
		if (command === 'ls' && output.includes('my-app')) {
			challenge3Complete = true;
			progressStore.completeSection('terminal', 'challenge-3');
		}
	}

	// Quiz questions
	const quizQuestions = [
		{
			id: 'q1',
			question: 'What command shows your current directory?',
			options: [
				{ id: 'a', text: 'cd', isCorrect: false },
				{ id: 'b', text: 'pwd', isCorrect: true },
				{ id: 'c', text: 'ls', isCorrect: false },
				{ id: 'd', text: 'dir', isCorrect: false }
			],
			explanation: 'pwd (print working directory) shows your current location in the filesystem.'
		},
		{
			id: 'q2',
			question: 'How do you go up one directory level?',
			options: [
				{ id: 'a', text: 'cd ..', isCorrect: true },
				{ id: 'b', text: 'cd -', isCorrect: false },
				{ id: 'c', text: 'cd up', isCorrect: false },
				{ id: 'd', text: 'back', isCorrect: false }
			],
			explanation: 'Two dots (..) represents the parent directory. cd .. moves you up one level.'
		},
		{
			id: 'q3',
			question: 'Which creates an empty file?',
			options: [
				{ id: 'a', text: 'mkdir file.txt', isCorrect: false },
				{ id: 'b', text: 'create file.txt', isCorrect: false },
				{ id: 'c', text: 'touch file.txt', isCorrect: true },
				{ id: 'd', text: 'new file.txt', isCorrect: false }
			],
			explanation: 'touch creates an empty file or updates the timestamp of an existing file.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('terminal');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Why Terminal Matters" sectionId="intro">
		<p class="text-text-secondary mb-4">
			The terminal is your direct line to your computer's power. While GUIs hide complexity,
			the terminal gives you precise control. For vibe coding with Claude Code, terminal
			fluency is essential.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-2">What you'll learn:</h4>
			<ul class="space-y-1 text-text-secondary">
				<li>Navigate folders like a pro</li>
				<li>Create, move, and delete files</li>
				<li>Understand paths and permissions</li>
				<li>Debug common terminal errors</li>
			</ul>
		</div>
	</ModuleSection>

	<ModuleSection title="Navigation Basics" sectionId="navigation">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">pwd</h4>
				<p class="text-text-secondary text-sm">Print Working Directory - shows where you are</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">ls</h4>
				<p class="text-text-secondary text-sm">List - shows files and folders in current directory</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">cd [folder]</h4>
				<p class="text-text-secondary text-sm">Change Directory - move to another folder</p>
				<ul class="text-text-muted text-xs mt-2 space-y-1">
					<li><code class="bg-surface-bg px-1">cd ~</code> - go to home directory</li>
					<li><code class="bg-surface-bg px-1">cd ..</code> - go up one level</li>
					<li><code class="bg-surface-bg px-1">cd projects</code> - enter projects folder</li>
				</ul>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Challenge 1: Navigate to Projects" sectionId="challenge-1">
		<div class="mb-4">
			{#if challenge1Complete}
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-medium">Challenge Complete! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{:else}
				<p class="text-text-secondary mb-2">
					Use the terminal below to navigate into the <code class="bg-surface-elevated px-1">projects</code> folder.
				</p>
			{/if}
		</div>

		<TerminalSandbox
			challenge={{
				instruction: 'Navigate to the projects folder using cd',
				expectedCommand: 'cd projects'
			}}
			onCommandExecuted={handleChallenge1}
		/>
	</ModuleSection>

	<ModuleSection title="File Management" sectionId="files">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">mkdir [name]</h4>
				<p class="text-text-secondary text-sm">Make Directory - creates a new folder</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">touch [file]</h4>
				<p class="text-text-secondary text-sm">Creates an empty file or updates timestamp</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-mono text-accent-primary mb-2">rm [file]</h4>
				<p class="text-text-secondary text-sm">Remove - deletes a file (use -r for folders)</p>
				<div class="mt-2 p-2 bg-status-error/10 border border-status-error/20">
					<span class="text-status-error text-xs">Warning: rm is permanent! No recycle bin.</span>
				</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Challenge 2: Create a Folder" sectionId="challenge-2">
		<div class="mb-4">
			{#if challenge2Complete}
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-medium">Challenge Complete! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{:else}
				<p class="text-text-secondary mb-2">
					Create a new folder called <code class="bg-surface-elevated px-1">my-project</code> using mkdir.
				</p>
			{/if}
		</div>

		<TerminalSandbox
			challenge={{
				instruction: 'Create a folder named my-project',
				expectedCommand: 'mkdir my-project'
			}}
			onCommandExecuted={handleChallenge2}
		/>
	</ModuleSection>

	<ModuleSection title="Challenge 3: Explore Projects" sectionId="challenge-3">
		<div class="mb-4">
			{#if challenge3Complete}
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-medium">Challenge Complete! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{:else}
				<p class="text-text-secondary mb-2">
					Navigate to <code class="bg-surface-elevated px-1">~/projects</code> and list its contents to find my-app.
				</p>
			{/if}
		</div>

		<TerminalSandbox
			initialDirectory="~"
			challenge={{
				instruction: 'Navigate to ~/projects and use ls to see my-app',
				expectedCommand: 'ls'
			}}
			onCommandExecuted={handleChallenge3}
		/>
	</ModuleSection>

	<ModuleSection title="Debug the Error" sectionId="debugging-game">
		<p class="text-text-secondary mb-4">
			Real developers spend a lot of time debugging. Let's practice identifying and fixing common terminal errors.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border">
			<div class="flex items-center justify-between mb-4">
				<h4 class="font-semibold text-text-primary">Debugging Challenge</h4>
				<span class="text-sm text-text-muted">
					{currentDebugScenario + 1} / {debugScenarios.length}
				</span>
			</div>

			{#if !debuggingGameComplete}
				{@const scenario = debugScenarios[currentDebugScenario]}

				<!-- Error display -->
				<div class="p-3 bg-black font-mono text-sm text-status-error mb-4">
					{scenario.error}
				</div>

				<p class="text-text-primary font-medium mb-3">{scenario.question}</p>

				<div class="space-y-2 mb-4">
					{#each scenario.options as option}
						{@const isSelected = debugAnswer === option.id}
						{@const isCorrect = option.isCorrect}
						<button
							onclick={() => checkDebugAnswer(option.id)}
							class="w-full text-left p-3 border transition-all
								{!showDebugResult ? 'border-surface-border hover:border-accent-primary' : ''}
								{showDebugResult && isCorrect ? 'border-status-success bg-green-500/10' : ''}
								{showDebugResult && isSelected && !isCorrect ? 'border-status-error bg-red-500/10' : ''}"
							disabled={showDebugResult}
						>
							<span class="text-text-primary">{option.text}</span>
						</button>
					{/each}
				</div>

				{#if showDebugResult}
					<div class="p-3 bg-surface-elevated border border-surface-border mb-4">
						<p class="text-text-secondary text-sm">{scenario.explanation}</p>
					</div>

					<button onclick={nextDebugScenario} class="btn-primary w-full">
						{currentDebugScenario < debugScenarios.length - 1 ? 'Next Error' : 'Finish Game'}
					</button>
				{/if}
			{:else}
				<!-- Game complete -->
				<div class="text-center py-4">
					<div class="w-16 h-16 mx-auto mb-4 bg-status-success flex items-center justify-center">
						<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
						</svg>
					</div>
					<h4 class="text-xl font-semibold text-text-primary mb-2">Debugging Complete!</h4>
					<p class="text-text-secondary mb-2">
						You got {debuggingGameScore} out of {debugScenarios.length} correct
					</p>
					<div class="badge badge-success">+{XP_REWARDS.completeChallenge} XP earned!</div>
				</div>
			{/if}
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="terminal" />
</ModuleLayout>
