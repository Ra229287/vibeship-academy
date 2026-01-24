<script lang="ts">
	import { DEEP_DIVES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = DEEP_DIVES.find(m => m.id === 'security')!;

	const objectives = [
		'Understand the most common security vulnerabilities',
		'Know what to never put in your code',
		'Use environment variables correctly',
		'Validate user input safely'
	];

	const vulnerabilities = [
		{
			name: 'XSS (Cross-Site Scripting)',
			description: 'Attackers inject malicious scripts into your site',
			prevention: 'Always sanitize user input before displaying it'
		},
		{
			name: 'SQL Injection',
			description: 'Attackers manipulate database queries through input',
			prevention: 'Use parameterized queries, never concatenate SQL'
		},
		{
			name: 'Exposed Secrets',
			description: 'API keys, passwords visible in code or git history',
			prevention: 'Use environment variables, add .env to .gitignore'
		},
		{
			name: 'CSRF (Cross-Site Request Forgery)',
			description: 'Attackers trick users into unwanted actions',
			prevention: 'Use CSRF tokens for state-changing requests'
		}
	];

	let sectionComplete = $state(false);

	function markSectionComplete() {
		sectionComplete = true;
		progressStore.completeSection('security', 'vulnerabilities');
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'Where should you store API keys?',
			options: [
				{ id: 'a', text: 'In your code files', isCorrect: false },
				{ id: 'b', text: 'In environment variables', isCorrect: true },
				{ id: 'c', text: 'In comments', isCorrect: false },
				{ id: 'd', text: 'In the README', isCorrect: false }
			],
			explanation: 'API keys and secrets should always be in environment variables (.env files) which are NOT committed to git.'
		},
		{
			id: 'q2',
			question: 'What is XSS?',
			options: [
				{ id: 'a', text: 'A programming language', isCorrect: false },
				{ id: 'b', text: 'An attack where scripts are injected into pages', isCorrect: true },
				{ id: 'c', text: 'A database type', isCorrect: false },
				{ id: 'd', text: 'A testing framework', isCorrect: false }
			],
			explanation: 'Cross-Site Scripting allows attackers to inject malicious JavaScript that runs in users\' browsers.'
		},
		{
			id: 'q3',
			question: 'Why should you validate user input?',
			options: [
				{ id: 'a', text: 'To make forms look nicer', isCorrect: false },
				{ id: 'b', text: 'To prevent attacks and ensure data integrity', isCorrect: true },
				{ id: 'c', text: 'To slow down the application', isCorrect: false },
				{ id: 'd', text: 'It\'s not necessary', isCorrect: false }
			],
			explanation: 'User input is untrusted. Without validation, attackers can exploit your application or corrupt your data.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('security');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Security Mindset" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Security isn't just for enterprise apps. Even small projects can be targets.
			The good news: a few basic practices prevent most common attacks.
		</p>

		<div class="p-4 bg-status-warning/10 border border-status-warning/30">
			<h4 class="font-semibold text-status-warning mb-2">The Golden Rule</h4>
			<p class="text-text-secondary">
				Never trust user input. Validate everything that comes from outside your code.
			</p>
		</div>
	</ModuleSection>

	<ModuleSection title="Common Vulnerabilities" sectionId="vulnerabilities">
		<p class="text-text-secondary mb-4">
			These are the attacks you're most likely to encounter:
		</p>

		<div class="space-y-4">
			{#each vulnerabilities as vuln}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">{vuln.name}</h4>
					<p class="text-text-secondary text-sm mb-2">{vuln.description}</p>
					<div class="p-2 bg-status-success/10 border border-status-success/20">
						<span class="text-status-success text-sm font-medium">Prevention:</span>
						<span class="text-text-secondary text-sm"> {vuln.prevention}</span>
					</div>
				</div>
			{/each}
		</div>

		{#if !sectionComplete}
			<button onclick={markSectionComplete} class="btn-primary mt-4">
				I Understand These Vulnerabilities
			</button>
		{:else}
			<div class="mt-4 flex items-center gap-2 text-status-success">
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
				</svg>
				<span>Section complete! +{XP_REWARDS.completeSection} XP</span>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Environment Variables" sectionId="env-vars">
		<p class="text-text-secondary mb-4">
			Never put secrets (API keys, passwords, tokens) directly in your code.
			Use environment variables instead.
		</p>

		<div class="p-4 bg-status-error/10 border border-status-error/20 mb-4">
			<div class="text-status-error text-sm font-medium mb-2">Never Do This</div>
			<pre class="text-text-secondary text-sm font-mono">const API_KEY = "sk-1234567890abcdef";</pre>
		</div>

		<div class="p-4 bg-status-success/10 border border-status-success/20 mb-4">
			<div class="text-status-success text-sm font-medium mb-2">Do This Instead</div>
			<pre class="text-text-secondary text-sm font-mono">const API_KEY = process.env.API_KEY;</pre>
		</div>

		<div class="p-4 bg-surface-card border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-3">Setting Up .env Files</h4>
			<ol class="text-text-secondary text-sm space-y-2 list-decimal list-inside">
				<li>Create a <code class="bg-surface-elevated px-1">.env</code> file in your project root</li>
				<li>Add your secrets: <code class="bg-surface-elevated px-1">API_KEY=your_secret_here</code></li>
				<li>Add <code class="bg-surface-elevated px-1">.env</code> to your <code class="bg-surface-elevated px-1">.gitignore</code></li>
				<li>Access in code: <code class="bg-surface-elevated px-1">process.env.API_KEY</code></li>
			</ol>
		</div>
	</ModuleSection>

	<ModuleSection title="Input Validation" sectionId="validation">
		<p class="text-text-secondary mb-4">
			Always validate data from users, APIs, or any external source.
		</p>

		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Validate on Both Sides</h4>
				<p class="text-text-secondary text-sm">
					Client-side validation improves UX, but server-side validation is essential for security.
					Attackers can bypass client-side checks easily.
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Use Type Checking</h4>
				<p class="text-text-secondary text-sm">
					TypeScript helps, but runtime validation (like Zod) catches issues TypeScript misses.
				</p>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Sanitize Before Display</h4>
				<p class="text-text-secondary text-sm">
					When showing user content on a page, escape HTML characters to prevent XSS.
					Most frameworks do this automatically - but check your setup.
				</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Security Checklist" sectionId="checklist">
		<div class="p-4 bg-surface-card border border-surface-border">
			<h4 class="font-semibold text-text-primary mb-3">Before You Ship</h4>
			<ul class="space-y-2">
				<li class="flex items-start gap-2 text-text-secondary text-sm">
					<input type="checkbox" class="mt-1" />
					<span>No secrets in code or git history</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary text-sm">
					<input type="checkbox" class="mt-1" />
					<span>.env added to .gitignore</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary text-sm">
					<input type="checkbox" class="mt-1" />
					<span>User input is validated</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary text-sm">
					<input type="checkbox" class="mt-1" />
					<span>HTTPS enabled (Vercel does this automatically)</span>
				</li>
				<li class="flex items-start gap-2 text-text-secondary text-sm">
					<input type="checkbox" class="mt-1" />
					<span>Dependencies are up to date</span>
				</li>
			</ul>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="security" />
</ModuleLayout>
