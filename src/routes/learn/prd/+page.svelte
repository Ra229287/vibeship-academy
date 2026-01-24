<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'prd')!;

	const objectives = [
		'Understand what a PRD is and why it matters for vibe coding',
		'Learn the essential sections of an effective PRD',
		'Write a PRD for your own project idea',
		'Know how to iterate on your PRD with Claude'
	];

	let prdText = $state('');
	let prdSaved = $state(false);
	let showTemplate = $state(false);

	const prdTemplate = `# Project: [Your Project Name]

## Overview
[One paragraph describing what this project does and who it's for]

## Problem Statement
[What problem does this solve? Why does it matter?]

## Target Users
- Primary: [Who is the main user?]
- Secondary: [Any other users?]

## Core Features
1. [Feature 1]: [Brief description]
2. [Feature 2]: [Brief description]
3. [Feature 3]: [Brief description]

## User Stories
- As a [user type], I want to [action] so that [benefit]
- As a [user type], I want to [action] so that [benefit]

## Technical Requirements
- Framework: [SvelteKit / Next.js / etc.]
- Database: [If needed]
- Authentication: [If needed]
- Hosting: [Vercel / Netlify / etc.]

## MVP Scope
[What's the minimum to launch? What can wait?]

## Success Metrics
[How will you know if this project succeeds?]`;

	const examplePrd = `# Project: QuickMemo

## Overview
QuickMemo is a minimalist note-taking app for developers who want to jot down code snippets and ideas without leaving their workflow.

## Problem Statement
Developers often need to save quick notes, code snippets, or ideas but switching to full note apps breaks their flow. They need something fast, keyboard-driven, and code-friendly.

## Target Users
- Primary: Software developers
- Secondary: Technical writers, students

## Core Features
1. Quick capture: Global hotkey to open note input
2. Markdown support: Write notes in markdown
3. Code highlighting: Syntax highlighting for code blocks
4. Search: Fast full-text search across all notes

## User Stories
- As a developer, I want to capture a code snippet with one keystroke so that I don't lose my train of thought
- As a user, I want to search my notes instantly so that I can find what I need fast

## Technical Requirements
- Framework: SvelteKit
- Database: localStorage (MVP), Supabase (later)
- Authentication: None for MVP
- Hosting: Vercel

## MVP Scope
MVP: Quick capture, basic markdown, local storage
Later: Cloud sync, collaboration, mobile app

## Success Metrics
- Personal use daily for 2 weeks
- 10 notes created in first week`;

	function copyTemplate() {
		prdText = prdTemplate;
		showTemplate = false;
	}

	function savePrd() {
		if (prdText.length > 100) {
			prdSaved = true;
			progressStore.completeSection('prd', 'write-prd');
			progressStore.addXp(XP_REWARDS.completeChallenge);
			// Save to localStorage for later use
			localStorage.setItem('vibeship-user-prd', prdText);
		}
	}

	const prdTips = [
		{
			title: 'Start with the Problem',
			description: 'Claude writes better code when it understands WHY you\'re building something.'
		},
		{
			title: 'Be Specific About Users',
			description: 'Saying "for busy professionals" helps more than "for anyone".'
		},
		{
			title: 'Prioritize Ruthlessly',
			description: 'What\'s the ONE feature that makes this worth building? Start there.'
		},
		{
			title: 'Define MVP Clearly',
			description: 'What\'s the smallest version that solves the problem? Ship that first.'
		},
		{
			title: 'Include Technical Constraints',
			description: 'Tell Claude what technologies you want to use upfront.'
		}
	];

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What is the main purpose of a PRD in vibe coding?',
			options: [
				{ id: 'a', text: 'To show investors your idea', isCorrect: false },
				{ id: 'b', text: 'To give Claude context for better code generation', isCorrect: true },
				{ id: 'c', text: 'To document finished code', isCorrect: false },
				{ id: 'd', text: 'To replace user testing', isCorrect: false }
			],
			explanation: 'A PRD gives Claude the context it needs - who the users are, what problem you\'re solving, and what features matter most.'
		},
		{
			id: 'q2',
			question: 'What should MVP scope focus on?',
			options: [
				{ id: 'a', text: 'Every feature you can think of', isCorrect: false },
				{ id: 'b', text: 'The minimum needed to solve the core problem', isCorrect: true },
				{ id: 'c', text: 'Only the easiest features', isCorrect: false },
				{ id: 'd', text: 'Features your competitors have', isCorrect: false }
			],
			explanation: 'MVP means Minimum Viable Product - the smallest version that solves the core problem and lets you learn from real users.'
		},
		{
			id: 'q3',
			question: 'Why include user stories in your PRD?',
			options: [
				{ id: 'a', text: 'They\'re required by law', isCorrect: false },
				{ id: 'b', text: 'They help Claude understand user intent and context', isCorrect: true },
				{ id: 'c', text: 'They make the document longer', isCorrect: false },
				{ id: 'd', text: 'They\'re only for large companies', isCorrect: false }
			],
			explanation: 'User stories like "As a [user], I want to [action] so that [benefit]" help Claude understand the intent behind features.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('prd');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="What is a PRD?" sectionId="intro">
		<p class="text-text-secondary mb-4">
			PRD stands for <strong class="text-text-primary">Product Requirements Document</strong>.
			In traditional software development, it's a formal document that describes what to build.
		</p>

		<p class="text-text-secondary mb-4">
			In vibe coding, a PRD serves a different purpose: it gives Claude the context it needs
			to write code that actually solves your problem, not just code that "works."
		</p>

		<div class="p-4 bg-accent-muted border border-accent-primary/30">
			<h4 class="font-semibold text-accent-primary mb-2">The Vibe Coding Difference</h4>
			<p class="text-text-secondary text-sm">
				Without a PRD, you'll spend time explaining context in every prompt.
				With a PRD, Claude understands your project from the start and makes better decisions.
			</p>
		</div>
	</ModuleSection>

	<ModuleSection title="Anatomy of a Good PRD" sectionId="anatomy">
		<div class="space-y-4">
			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">1. Overview</h4>
				<p class="text-text-secondary text-sm">One paragraph explaining what this is and who it's for. Claude uses this to understand the big picture.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">2. Problem Statement</h4>
				<p class="text-text-secondary text-sm">What pain point are you solving? This helps Claude prioritize features that matter.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">3. Target Users</h4>
				<p class="text-text-secondary text-sm">Who will use this? Different users need different UX patterns.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">4. Core Features</h4>
				<p class="text-text-secondary text-sm">The 3-5 main features. Keep it focused - you can always add more later.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">5. User Stories</h4>
				<p class="text-text-secondary text-sm">"As a [user], I want to [action] so that [benefit]" - these guide implementation.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">6. Technical Requirements</h4>
				<p class="text-text-secondary text-sm">What stack, hosting, databases? Tell Claude upfront so all code is consistent.</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">7. MVP Scope</h4>
				<p class="text-text-secondary text-sm">What's in v1 vs later? This prevents scope creep and gets you to launch faster.</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Example PRD" sectionId="example">
		<p class="text-text-secondary mb-4">
			Here's a real PRD for a simple project. Notice how it's detailed enough to be useful
			but not so long that it's overwhelming.
		</p>

		<div class="p-4 bg-surface-elevated border border-surface-border font-mono text-sm overflow-x-auto whitespace-pre-wrap text-text-secondary">
{examplePrd}
		</div>
	</ModuleSection>

	<ModuleSection title="PRD Writing Tips" sectionId="tips">
		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			{#each prdTips as tip}
				<div class="p-4 bg-surface-card border border-surface-border">
					<h4 class="font-semibold text-accent-primary mb-1">{tip.title}</h4>
					<p class="text-text-secondary text-sm">{tip.description}</p>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Write Your PRD" sectionId="write-prd">
		<p class="text-text-secondary mb-4">
			Now it's your turn. Write a PRD for your project idea. Don't worry about perfection -
			you can iterate on this with Claude later.
		</p>

		{#if !prdSaved}
			<div class="mb-4">
				<button onclick={() => showTemplate = !showTemplate} class="btn-ghost text-sm">
					{showTemplate ? 'Hide Template' : 'Show Template'}
				</button>
				{#if showTemplate}
					<button onclick={copyTemplate} class="btn-ghost text-sm ml-2">
						Copy Template to Editor
					</button>
				{/if}
			</div>

			{#if showTemplate}
				<div class="p-4 bg-surface-elevated border border-surface-border font-mono text-sm mb-4 overflow-x-auto whitespace-pre-wrap text-text-muted">
{prdTemplate}
				</div>
			{/if}

			<textarea
				bind:value={prdText}
				class="w-full h-96 bg-surface-bg border border-surface-border p-4 font-mono text-sm text-text-primary resize-none focus:border-accent-primary focus:outline-none"
				placeholder="Start writing your PRD here... or click 'Show Template' above for a starting point."
			></textarea>

			<div class="flex items-center justify-between mt-4">
				<span class="text-sm text-text-muted">
					{prdText.length} characters {prdText.length < 100 ? '(need at least 100)' : ''}
				</span>
				<button
					onclick={savePrd}
					class="btn-primary"
					disabled={prdText.length < 100}
				>
					Save My PRD
				</button>
			</div>
		{:else}
			<div class="p-4 bg-status-success/10 border border-status-success/20">
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-semibold">PRD Saved! +{XP_REWARDS.completeChallenge} XP</span>
				</div>
				<p class="text-text-secondary text-sm">
					Your PRD is saved locally. You'll use this in the Build & Deploy module to create your project.
				</p>
			</div>

			<div class="mt-4 p-4 bg-surface-elevated border border-surface-border font-mono text-sm overflow-x-auto whitespace-pre-wrap text-text-secondary max-h-64 overflow-y-auto">
				{prdText}
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="prd" />
</ModuleLayout>
