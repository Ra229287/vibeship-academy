<script lang="ts">
	import { onMount } from 'svelte';

	interface Command {
		command: string;
		output: string;
		isError?: boolean;
	}

	interface Props {
		initialDirectory?: string;
		allowedCommands?: string[];
		onCommandExecuted?: (command: string, output: string) => void;
		challenge?: {
			instruction: string;
			expectedCommand?: string;
			validateOutput?: (output: string) => boolean;
		};
	}

	let {
		initialDirectory = '~',
		allowedCommands = ['ls', 'cd', 'pwd', 'mkdir', 'touch', 'rm', 'cat', 'echo', 'clear', 'help'],
		onCommandExecuted,
		challenge
	}: Props = $props();

	let history = $state<Command[]>([]);
	let currentInput = $state('');
	let currentDirectory = $state(initialDirectory);
	let inputElement: HTMLInputElement;
	let terminalElement: HTMLDivElement;

	// Simple file system simulation
	let fileSystem = $state<Record<string, string[]>>({
		'~': ['projects', 'documents', '.config'],
		'~/projects': ['my-app', 'todo-app'],
		'~/documents': ['notes.txt', 'readme.md'],
		'~/projects/my-app': ['package.json', 'src', 'node_modules'],
		'~/projects/my-app/src': ['index.js', 'app.js']
	});

	const commandHandlers: Record<string, (args: string[]) => string> = {
		ls: (args) => {
			const dir = args[0] ? resolvePath(args[0]) : currentDirectory;
			const contents = fileSystem[dir];
			if (!contents) return `ls: cannot access '${args[0] || dir}': No such file or directory`;
			return contents.join('  ');
		},
		cd: (args) => {
			if (!args[0] || args[0] === '~') {
				currentDirectory = '~';
				return '';
			}
			const newPath = resolvePath(args[0]);
			if (fileSystem[newPath] || newPath === '~') {
				currentDirectory = newPath;
				return '';
			}
			return `cd: no such file or directory: ${args[0]}`;
		},
		pwd: () => currentDirectory,
		mkdir: (args) => {
			if (!args[0]) return 'mkdir: missing operand';
			const newDir = resolvePath(args[0]);
			if (fileSystem[newDir]) return `mkdir: cannot create directory '${args[0]}': File exists`;
			fileSystem[currentDirectory] = [...(fileSystem[currentDirectory] || []), args[0]];
			fileSystem[newDir] = [];
			return '';
		},
		touch: (args) => {
			if (!args[0]) return 'touch: missing file operand';
			if (!fileSystem[currentDirectory]) fileSystem[currentDirectory] = [];
			if (!fileSystem[currentDirectory].includes(args[0])) {
				fileSystem[currentDirectory] = [...fileSystem[currentDirectory], args[0]];
			}
			return '';
		},
		rm: (args) => {
			if (!args[0]) return 'rm: missing operand';
			if (!fileSystem[currentDirectory]?.includes(args[0])) {
				return `rm: cannot remove '${args[0]}': No such file or directory`;
			}
			fileSystem[currentDirectory] = fileSystem[currentDirectory].filter(f => f !== args[0]);
			return '';
		},
		cat: (args) => {
			if (!args[0]) return 'cat: missing file operand';
			if (!fileSystem[currentDirectory]?.includes(args[0])) {
				return `cat: ${args[0]}: No such file or directory`;
			}
			return `[Contents of ${args[0]}]`;
		},
		echo: (args) => args.join(' '),
		clear: () => {
			history = [];
			return '';
		},
		help: () => `Available commands: ${allowedCommands.join(', ')}\n\nThis is a simulated terminal for learning purposes.`
	};

	function resolvePath(path: string): string {
		if (path.startsWith('~')) return path;
		if (path.startsWith('/')) return path;
		if (path === '..') {
			const parts = currentDirectory.split('/');
			parts.pop();
			return parts.length ? parts.join('/') : '~';
		}
		return currentDirectory === '~' ? `~/${path}` : `${currentDirectory}/${path}`;
	}

	function executeCommand(input: string) {
		const trimmed = input.trim();
		if (!trimmed) return;

		const [cmd, ...args] = trimmed.split(' ');
		let output = '';
		let isError = false;

		if (!allowedCommands.includes(cmd)) {
			output = `${cmd}: command not found. Type 'help' for available commands.`;
			isError = true;
		} else if (commandHandlers[cmd]) {
			output = commandHandlers[cmd](args);
			if (output.includes('cannot') || output.includes('No such') || output.includes('missing')) {
				isError = true;
			}
		} else {
			output = `${cmd}: command not implemented in this sandbox`;
			isError = true;
		}

		if (cmd !== 'clear') {
			history = [...history, { command: trimmed, output, isError }];
		}

		onCommandExecuted?.(trimmed, output);
		currentInput = '';

		// Scroll to bottom
		setTimeout(() => {
			if (terminalElement) {
				terminalElement.scrollTop = terminalElement.scrollHeight;
			}
		}, 0);
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			executeCommand(currentInput);
		}
	}

	function focusInput() {
		inputElement?.focus();
	}

	onMount(() => {
		inputElement?.focus();
	});
</script>

<div class="terminal-sandbox">
	{#if challenge}
		<div class="mb-4 p-3 bg-accent-muted border border-accent-primary/20">
			<div class="text-sm font-medium text-accent-primary mb-1">Challenge</div>
			<div class="text-text-primary">{challenge.instruction}</div>
		</div>
	{/if}

	<div
		bind:this={terminalElement}
		class="bg-black border border-surface-border h-64 overflow-y-auto font-mono text-sm p-4"
		onclick={focusInput}
		onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') focusInput(); }}
		role="textbox"
		tabindex="0"
	>
		<!-- Welcome message -->
		<div class="text-text-muted mb-2">
			Vibeship Academy Terminal Sandbox
			<br />
			Type 'help' for available commands
		</div>

		<!-- Command history -->
		{#each history as entry}
			<div class="mb-2">
				<div class="flex">
					<span class="text-accent-primary">{currentDirectory}</span>
					<span class="text-text-muted mx-1">$</span>
					<span class="text-text-primary">{entry.command}</span>
				</div>
				{#if entry.output}
					<div class:text-status-error={entry.isError} class:text-text-secondary={!entry.isError} class="whitespace-pre-wrap">
						{entry.output}
					</div>
				{/if}
			</div>
		{/each}

		<!-- Current input line -->
		<div class="flex items-center">
			<span class="text-accent-primary">{currentDirectory}</span>
			<span class="text-text-muted mx-1">$</span>
			<input
				bind:this={inputElement}
				bind:value={currentInput}
				onkeydown={handleKeyDown}
				class="flex-1 bg-transparent border-none outline-none text-text-primary caret-accent-primary"
				type="text"
				autocomplete="off"
				autocorrect="off"
				autocapitalize="off"
				spellcheck="false"
			/>
		</div>
	</div>
</div>
