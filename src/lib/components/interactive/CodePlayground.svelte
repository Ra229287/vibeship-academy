<script lang="ts">
	interface Props {
		initialCode?: string;
		language?: 'javascript' | 'typescript' | 'html' | 'css';
		readonly?: boolean;
		showOutput?: boolean;
		onRun?: (code: string) => void;
	}

	let {
		initialCode = '// Write your code here\nconsole.log("Hello, World!");',
		language = 'javascript',
		readonly = false,
		showOutput = true,
		onRun
	}: Props = $props();

	let code = $state(initialCode);
	let output = $state<string[]>([]);
	let isRunning = $state(false);
	let hasError = $state(false);

	function runCode() {
		isRunning = true;
		hasError = false;
		output = [];

		// Capture console.log output
		const logs: string[] = [];
		const originalLog = console.log;
		const originalError = console.error;

		console.log = (...args) => {
			logs.push(args.map(arg =>
				typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
			).join(' '));
		};

		console.error = (...args) => {
			logs.push(`Error: ${args.join(' ')}`);
			hasError = true;
		};

		try {
			// Basic JavaScript execution (sandboxed via new Function)
			if (language === 'javascript' || language === 'typescript') {
				const fn = new Function(code);
				fn();
			}
		} catch (e) {
			logs.push(`Error: ${e instanceof Error ? e.message : String(e)}`);
			hasError = true;
		} finally {
			console.log = originalLog;
			console.error = originalError;
		}

		output = logs;
		isRunning = false;
		onRun?.(code);
	}

	function resetCode() {
		code = initialCode;
		output = [];
		hasError = false;
	}
</script>

<div class="code-playground">
	<!-- Editor Header -->
	<div class="flex items-center justify-between px-4 py-2 bg-surface-elevated border border-surface-border border-b-0">
		<div class="flex items-center gap-2">
			<span class="text-xs text-text-muted uppercase tracking-wider">{language}</span>
		</div>
		<div class="flex items-center gap-2">
			<button onclick={resetCode} class="btn-ghost text-xs px-2 py-1">
				Reset
			</button>
			<button
				onclick={runCode}
				class="btn-primary text-xs px-3 py-1"
				disabled={isRunning}
			>
				{isRunning ? 'Running...' : 'Run'}
			</button>
		</div>
	</div>

	<!-- Code Editor -->
	<div class="relative">
		<textarea
			bind:value={code}
			class="w-full h-48 bg-surface-bg border border-surface-border p-4 font-mono text-sm text-text-primary resize-none focus:border-accent-primary focus:outline-none"
			disabled={readonly}
			spellcheck="false"
		></textarea>

		<!-- Line numbers overlay (simplified) -->
		<div class="absolute top-0 left-0 w-8 h-full bg-surface-elevated border-r border-surface-border flex flex-col items-center pt-4 text-xs text-text-muted font-mono pointer-events-none">
			{#each code.split('\n') as _, i}
				<div class="h-5 leading-5">{i + 1}</div>
			{/each}
		</div>
	</div>

	<!-- Output Panel -->
	{#if showOutput}
		<div class="border border-surface-border border-t-0">
			<div class="px-4 py-2 bg-surface-elevated text-xs text-text-muted uppercase tracking-wider">
				Output
			</div>
			<div class="h-32 overflow-y-auto p-4 bg-black font-mono text-sm">
				{#if output.length === 0}
					<span class="text-text-muted">Run your code to see output here</span>
				{:else}
					{#each output as line}
						<div class:text-status-error={hasError} class:text-text-secondary={!hasError}>
							{line}
						</div>
					{/each}
				{/if}
			</div>
		</div>
	{/if}
</div>
