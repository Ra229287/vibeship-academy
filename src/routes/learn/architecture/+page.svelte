<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'architecture')!;

	const objectives = [
		'Understand common web application architectures',
		'Learn how files and folders are organized in SvelteKit',
		'Know when to use different patterns',
		'Recognize good vs bad code organization'
	];

	let architectureExplored = $state(false);

	const architecturePatterns = [
		{
			name: 'Static Site',
			description: 'Pre-built HTML pages served from a CDN',
			bestFor: 'Blogs, documentation, landing pages',
			example: 'Portfolio website, company landing page'
		},
		{
			name: 'Single Page App (SPA)',
			description: 'One HTML page that dynamically updates',
			bestFor: 'Dashboards, apps with lots of interaction',
			example: 'Email client, project management tool'
		},
		{
			name: 'Server-Side Rendering (SSR)',
			description: 'Pages rendered on the server for each request',
			bestFor: 'SEO-important sites, content that changes',
			example: 'E-commerce site, news site'
		},
		{
			name: 'Full-Stack App',
			description: 'Frontend + Backend + Database',
			bestFor: 'Apps with user accounts and data storage',
			example: 'Social app, SaaS product'
		}
	];

	const sveltekitStructure = [
		{ path: 'src/', description: 'All your source code lives here', type: 'folder' },
		{ path: 'src/routes/', description: 'Pages - each file becomes a URL', type: 'folder' },
		{ path: 'src/routes/+page.svelte', description: 'Homepage (yoursite.com/)', type: 'file' },
		{ path: 'src/routes/about/+page.svelte', description: 'About page (yoursite.com/about)', type: 'file' },
		{ path: 'src/lib/', description: 'Shared code - components, utilities, stores', type: 'folder' },
		{ path: 'src/lib/components/', description: 'Reusable UI components', type: 'folder' },
		{ path: 'src/lib/stores/', description: 'Shared state management', type: 'folder' },
		{ path: 'src/app.css', description: 'Global styles', type: 'file' },
		{ path: 'static/', description: 'Static files (images, fonts)', type: 'folder' },
		{ path: 'package.json', description: 'Dependencies and scripts', type: 'file' }
	];

	const organizationPrinciples = [
		{
			principle: 'Group by Feature',
			good: 'Keep related files together (component + styles + tests)',
			bad: 'Separate all CSS into one folder, all tests into another'
		},
		{
			principle: 'Flat over Nested',
			good: 'components/Button.svelte, components/Card.svelte',
			bad: 'components/atoms/buttons/primary/Button.svelte'
		},
		{
			principle: 'Explicit over Clever',
			good: 'getUserById(), formatDate()',
			bad: 'get(), fmt()'
		},
		{
			principle: 'Delete Before You Organize',
			good: 'Remove unused code before reorganizing',
			bad: 'Create elaborate folder structures for 10 files'
		}
	];

	function markExplored() {
		architectureExplored = true;
		progressStore.completeSection('architecture', 'explored');
		progressStore.addXp(XP_REWARDS.completeSection);
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'In SvelteKit, where do you create new pages?',
			options: [
				{ id: 'a', text: 'src/pages/', isCorrect: false },
				{ id: 'b', text: 'src/routes/', isCorrect: true },
				{ id: 'c', text: 'public/pages/', isCorrect: false },
				{ id: 'd', text: 'views/', isCorrect: false }
			],
			explanation: 'SvelteKit uses file-based routing. Files in src/routes/ become URLs automatically.'
		},
		{
			id: 'q2',
			question: 'What architecture is best for a blog?',
			options: [
				{ id: 'a', text: 'Full-stack with real-time features', isCorrect: false },
				{ id: 'b', text: 'Static site with pre-built pages', isCorrect: true },
				{ id: 'c', text: 'Complex microservices', isCorrect: false },
				{ id: 'd', text: 'Native mobile app', isCorrect: false }
			],
			explanation: 'Blogs rarely need dynamic data. Static sites are faster, cheaper, and more secure.'
		},
		{
			id: 'q3',
			question: 'What goes in src/lib/?',
			options: [
				{ id: 'a', text: 'Only third-party libraries', isCorrect: false },
				{ id: 'b', text: 'Shared code like components and utilities', isCorrect: true },
				{ id: 'c', text: 'Only TypeScript files', isCorrect: false },
				{ id: 'd', text: 'Database configuration', isCorrect: false }
			],
			explanation: 'src/lib/ is for your shared code - components, stores, utilities that are used across pages.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('architecture');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Why Architecture Matters" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Architecture is how your code is organized. Good architecture makes your project
			easy to understand, modify, and scale. Bad architecture creates confusion and bugs.
		</p>

		<div class="p-4 bg-accent-muted border border-accent-primary/30">
			<h4 class="font-semibold text-accent-primary mb-2">The Good News</h4>
			<p class="text-text-secondary text-sm">
				Modern frameworks like SvelteKit have opinions about architecture built-in.
				Follow the conventions and you'll be 90% of the way there.
			</p>
		</div>
	</ModuleSection>

	<ModuleSection title="Common Architectures" sectionId="patterns">
		<p class="text-text-secondary mb-4">
			Different projects need different architectures. Here are the most common patterns:
		</p>

		<div class="space-y-4">
			{#each architecturePatterns as pattern}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-2">{pattern.name}</h4>
					<p class="text-text-secondary text-sm mb-2">{pattern.description}</p>
					<div class="flex flex-wrap gap-4 text-xs">
						<span class="text-accent-primary">Best for: {pattern.bestFor}</span>
						<span class="text-text-muted">Example: {pattern.example}</span>
					</div>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="SvelteKit Project Structure" sectionId="sveltekit-structure">
		<p class="text-text-secondary mb-4">
			Here's how a typical SvelteKit project is organized. You don't need to memorize this -
			just know where to find things.
		</p>

		<div class="p-4 bg-black font-mono text-sm">
			{#each sveltekitStructure as item}
				<div class="flex items-start gap-3 py-1">
					<span class="text-accent-primary w-64 flex-shrink-0">
						{#if item.type === 'folder'}
							<span class="text-accent-secondary">📁</span>
						{:else}
							<span class="text-text-muted">📄</span>
						{/if}
						{item.path}
					</span>
					<span class="text-text-muted">{item.description}</span>
				</div>
			{/each}
		</div>

		{#if !architectureExplored}
			<button onclick={markExplored} class="btn-primary mt-4">
				I've Reviewed the Structure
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

	<ModuleSection title="File-Based Routing" sectionId="routing">
		<p class="text-text-secondary mb-4">
			In SvelteKit, the file system IS your router. Create a file, get a page.
		</p>

		<div class="space-y-3">
			<div class="p-3 bg-surface-elevated border border-surface-border flex items-center gap-4">
				<code class="text-accent-primary">src/routes/+page.svelte</code>
				<span class="text-text-muted">→</span>
				<code class="text-text-secondary">yoursite.com/</code>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border flex items-center gap-4">
				<code class="text-accent-primary">src/routes/about/+page.svelte</code>
				<span class="text-text-muted">→</span>
				<code class="text-text-secondary">yoursite.com/about</code>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border flex items-center gap-4">
				<code class="text-accent-primary">src/routes/blog/[slug]/+page.svelte</code>
				<span class="text-text-muted">→</span>
				<code class="text-text-secondary">yoursite.com/blog/any-post</code>
			</div>

			<div class="p-3 bg-surface-elevated border border-surface-border flex items-center gap-4">
				<code class="text-accent-primary">src/routes/api/users/+server.ts</code>
				<span class="text-text-muted">→</span>
				<code class="text-text-secondary">yoursite.com/api/users</code>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Organization Principles" sectionId="principles">
		<p class="text-text-secondary mb-4">
			These principles will save you from common architecture mistakes:
		</p>

		<div class="space-y-4">
			{#each organizationPrinciples as item}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-text-primary mb-3">{item.principle}</h4>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
						<div class="p-2 bg-status-success/10 border border-status-success/20">
							<div class="text-xs text-status-success font-medium mb-1">Do</div>
							<div class="text-text-secondary text-sm font-mono">{item.good}</div>
						</div>
						<div class="p-2 bg-status-error/10 border border-status-error/20">
							<div class="text-xs text-status-error font-medium mb-1">Don't</div>
							<div class="text-text-secondary text-sm font-mono">{item.bad}</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Component Architecture" sectionId="components">
		<p class="text-text-secondary mb-4">
			Components are reusable pieces of UI. Think of them like LEGO blocks.
		</p>

		<div class="p-4 bg-surface-elevated border border-surface-border font-mono text-sm">
			<div class="text-text-muted mb-2">// A simple Button component</div>
			<div class="text-text-secondary">
{`<script lang="ts">
  interface Props {
    variant?: 'primary' | 'secondary';
    onclick?: () => void;
  }

  let { variant = 'primary', onclick }: Props = $props();
</script>

<button class={variant} {onclick}>
  <slot />
</button>`}
			</div>
		</div>

		<div class="mt-4 p-4 bg-accent-muted border border-accent-primary/30">
			<h4 class="font-semibold text-accent-primary mb-2">When to Create a Component</h4>
			<ul class="text-text-secondary text-sm space-y-1">
				<li>You're copying the same code in multiple places</li>
				<li>A piece of UI has its own logic or state</li>
				<li>You want to test something in isolation</li>
				<li>The code is getting hard to read</li>
			</ul>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="architecture" />
</ModuleLayout>
