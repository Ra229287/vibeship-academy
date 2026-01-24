<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'cloud-setup')!;

	const objectives = [
		'Understand why you need cloud accounts for deployment',
		'Create a Vercel account for hosting',
		'Create a GitHub account for code storage',
		'Connect your accounts for automatic deployments'
	];

	let vercelComplete = $state(false);
	let githubComplete = $state(false);
	let connectedComplete = $state(false);

	function markVercelComplete() {
		vercelComplete = true;
		progressStore.completeSection('cloud-setup', 'vercel');
	}

	function markGithubComplete() {
		githubComplete = true;
		progressStore.completeSection('cloud-setup', 'github');
	}

	function markConnectedComplete() {
		connectedComplete = true;
		progressStore.completeSection('cloud-setup', 'connected');
		progressStore.addXp(XP_REWARDS.completeChallenge);
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'Why do we use GitHub?',
			options: [
				{ id: 'a', text: 'To store our code and track changes', isCorrect: true },
				{ id: 'b', text: 'To run our website', isCorrect: false },
				{ id: 'c', text: 'To write code', isCorrect: false },
				{ id: 'd', text: 'To design websites', isCorrect: false }
			],
			explanation: 'GitHub is a code repository that stores your code, tracks changes over time, and enables collaboration.'
		},
		{
			id: 'q2',
			question: 'What does Vercel do?',
			options: [
				{ id: 'a', text: 'Writes code for you', isCorrect: false },
				{ id: 'b', text: 'Stores your files', isCorrect: false },
				{ id: 'c', text: 'Hosts your website on the internet', isCorrect: true },
				{ id: 'd', text: 'Designs your UI', isCorrect: false }
			],
			explanation: 'Vercel is a hosting platform that takes your code and makes it available on the internet with a real URL.'
		},
		{
			id: 'q3',
			question: 'What happens when you connect GitHub to Vercel?',
			options: [
				{ id: 'a', text: 'Nothing changes', isCorrect: false },
				{ id: 'b', text: 'Your code is deleted', isCorrect: false },
				{ id: 'c', text: 'Every push to GitHub automatically deploys to Vercel', isCorrect: true },
				{ id: 'd', text: 'You need to manually upload files', isCorrect: false }
			],
			explanation: 'When connected, Vercel watches your GitHub repo and automatically rebuilds and deploys whenever you push new code.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('cloud-setup');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="Why Cloud Accounts?" sectionId="intro">
		<p class="text-text-secondary mb-4">
			To ship a real project, you need two things: somewhere to store your code, and
			somewhere to host your website. We'll use GitHub and Vercel - both are free.
		</p>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-2xl mb-2">GitHub</div>
				<h4 class="font-semibold text-text-primary mb-2">Code Storage</h4>
				<p class="text-text-secondary text-sm">
					Like Google Drive for code. Stores your files, tracks every change, lets you
					collaborate, and connects to deployment services.
				</p>
			</div>

			<div class="p-4 bg-surface-card border border-surface-border">
				<div class="text-2xl mb-2">Vercel</div>
				<h4 class="font-semibold text-text-primary mb-2">Hosting</h4>
				<p class="text-text-secondary text-sm">
					Takes your code and puts it on the internet. Handles servers, security, and
					scaling automatically. You just push code.
				</p>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Create GitHub Account" sectionId="github">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">1</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Go to github.com</h4>
						<p class="text-text-secondary text-sm">Click "Sign up" in the top right</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">2</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Enter your details</h4>
						<p class="text-text-secondary text-sm">Email, password, and username. Pick a professional username!</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">3</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Verify your email</h4>
						<p class="text-text-secondary text-sm">Check your inbox for the verification link</p>
					</div>
				</div>
			</div>

			{#if !githubComplete}
				<button onclick={markGithubComplete} class="btn-primary">
					I've Created My GitHub Account
				</button>
			{:else}
				<div class="flex items-center gap-2 text-status-success">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span>GitHub account ready! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{/if}
		</div>
	</ModuleSection>

	<ModuleSection title="Create Vercel Account" sectionId="vercel">
		<div class="space-y-4">
			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">1</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Go to vercel.com</h4>
						<p class="text-text-secondary text-sm">Click "Sign Up" in the top right</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">2</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Continue with GitHub</h4>
						<p class="text-text-secondary text-sm">Select "Continue with GitHub" - this links your accounts automatically!</p>
					</div>
				</div>
			</div>

			<div class="p-4 bg-surface-elevated border border-surface-border">
				<div class="flex items-start gap-4">
					<div class="w-8 h-8 bg-accent-primary flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold">3</span>
					</div>
					<div>
						<h4 class="font-semibold text-text-primary">Authorize Vercel</h4>
						<p class="text-text-secondary text-sm">Allow Vercel to access your GitHub repositories</p>
					</div>
				</div>
			</div>

			{#if !vercelComplete}
				<button onclick={markVercelComplete} class="btn-primary">
					I've Created My Vercel Account
				</button>
			{:else}
				<div class="flex items-center gap-2 text-status-success">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span>Vercel account ready! +{XP_REWARDS.completeSection} XP</span>
				</div>
			{/if}
		</div>
	</ModuleSection>

	<ModuleSection title="Verify Connection" sectionId="connection">
		<p class="text-text-secondary mb-4">
			If you signed up for Vercel with GitHub, your accounts are already connected!
			Let's verify everything is working.
		</p>

		<div class="p-4 bg-surface-card border border-surface-border mb-4">
			<h4 class="font-semibold text-text-primary mb-3">Verification Checklist</h4>
			<ul class="space-y-2">
				<li class="flex items-center gap-2 text-text-secondary">
					<input type="checkbox" class="w-4 h-4" />
					<span>I can log into github.com</span>
				</li>
				<li class="flex items-center gap-2 text-text-secondary">
					<input type="checkbox" class="w-4 h-4" />
					<span>I can log into vercel.com</span>
				</li>
				<li class="flex items-center gap-2 text-text-secondary">
					<input type="checkbox" class="w-4 h-4" />
					<span>On Vercel dashboard, I can see "Import from GitHub"</span>
				</li>
			</ul>
		</div>

		{#if !connectedComplete}
			<button onclick={markConnectedComplete} class="btn-primary">
				Everything is Connected!
			</button>
		{:else}
			<div class="p-4 bg-status-success/10 border border-status-success/20">
				<div class="flex items-center gap-2 text-status-success mb-2">
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
					<span class="font-semibold">Cloud accounts connected! +{XP_REWARDS.completeChallenge} XP</span>
				</div>
				<p class="text-text-secondary text-sm">
					You're ready to deploy projects to the internet. The next step is choosing your tools.
				</p>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="cloud-setup" />
</ModuleLayout>
