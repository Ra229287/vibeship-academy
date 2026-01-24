<script lang="ts">
	import { MODULES } from '$lib/types/modules';
	import { progressStore, XP_REWARDS } from '$lib/stores';
	import ModuleLayout from '$lib/components/module/ModuleLayout.svelte';
	import ModuleSection from '$lib/components/module/ModuleSection.svelte';
	import LearningObjectives from '$lib/components/module/LearningObjectives.svelte';
	import ModuleNavigation from '$lib/components/module/ModuleNavigation.svelte';
	import Quiz from '$lib/components/interactive/Quiz.svelte';

	const module = MODULES.find(m => m.id === 'deploy')!;

	const objectives = [
		'Understand what deployment means and why it matters',
		'Learn to use Vercel for free hosting',
		'Deploy your first project to the internet',
		'Know how to update your deployed site'
	];

	let deployStep = $state(0);
	let projectDeployed = $state(false);

	const deploySteps = [
		{
			title: 'Create Vercel Account',
			description: 'Sign up at vercel.com with your GitHub account',
			action: 'Go to vercel.com/signup and click "Continue with GitHub"'
		},
		{
			title: 'Connect Repository',
			description: 'Link your GitHub repository to Vercel',
			action: 'Click "Add New Project" and select your repo from the list'
		},
		{
			title: 'Configure Build',
			description: 'Vercel auto-detects SvelteKit settings',
			action: 'Review the settings and click "Deploy"'
		},
		{
			title: 'Wait for Build',
			description: 'Vercel builds your project (usually 1-2 minutes)',
			action: 'Watch the build logs for any errors'
		},
		{
			title: 'Visit Your Site',
			description: 'Your site is now live at a .vercel.app URL',
			action: 'Click the preview link to see your live site!'
		}
	];

	const troubleshooting = [
		{
			problem: 'Build failed: Cannot find module',
			solution: 'Make sure all dependencies are in package.json and committed to git'
		},
		{
			problem: 'Page not found after deploy',
			solution: 'Check that your routes folder structure matches your URLs'
		},
		{
			problem: 'Environment variables not working',
			solution: 'Add them in Vercel dashboard: Settings → Environment Variables'
		},
		{
			problem: 'Old version still showing',
			solution: 'Clear browser cache or try incognito mode. Vercel may be caching.'
		}
	];

	function nextStep() {
		if (deployStep < deploySteps.length - 1) {
			deployStep++;
			progressStore.completeSection('deploy', `step-${deployStep}`);
		}
	}

	function prevStep() {
		if (deployStep > 0) {
			deployStep--;
		}
	}

	function markDeployed() {
		projectDeployed = true;
		progressStore.completeSection('deploy', 'deployed');
		progressStore.addXp(XP_REWARDS.deployProject);
	}

	const quizQuestions = [
		{
			id: 'q1',
			question: 'What does "deploying" a website mean?',
			options: [
				{ id: 'a', text: 'Sending it to a server so others can access it', isCorrect: true },
				{ id: 'b', text: 'Deleting old code', isCorrect: false },
				{ id: 'c', text: 'Running it on your local computer', isCorrect: false },
				{ id: 'd', text: 'Writing documentation', isCorrect: false }
			],
			explanation: 'Deploying means putting your code on a server that\'s always running and accessible via the internet.'
		},
		{
			id: 'q2',
			question: 'What happens when you push new code to GitHub after connecting to Vercel?',
			options: [
				{ id: 'a', text: 'Nothing, you need to manually redeploy', isCorrect: false },
				{ id: 'b', text: 'Vercel automatically rebuilds and deploys', isCorrect: true },
				{ id: 'c', text: 'The site goes offline', isCorrect: false },
				{ id: 'd', text: 'You need to pay extra', isCorrect: false }
			],
			explanation: 'Vercel has automatic deployments. Every push to your main branch triggers a new build and deploy.'
		},
		{
			id: 'q3',
			question: 'Where should you store sensitive values like API keys?',
			options: [
				{ id: 'a', text: 'In your code files', isCorrect: false },
				{ id: 'b', text: 'In a README file', isCorrect: false },
				{ id: 'c', text: 'In Vercel environment variables', isCorrect: true },
				{ id: 'd', text: 'In comments', isCorrect: false }
			],
			explanation: 'Environment variables in Vercel keep secrets out of your code and secure.'
		}
	];

	function handleQuizComplete(score: number, total: number) {
		if (score === total) {
			progressStore.completeModule('deploy');
		}
	}
</script>

<ModuleLayout {module}>
	<LearningObjectives {objectives} />

	<ModuleSection title="What is Deployment?" sectionId="intro">
		<p class="text-text-secondary mb-4">
			Right now, your project only runs on your computer. Deployment means putting it on the internet
			so anyone with the URL can access it.
		</p>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
			<div class="p-4 bg-surface-card border border-surface-border">
				<h4 class="font-semibold text-text-primary mb-2">Before Deploy</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>Runs at localhost:5173</li>
					<li>Only you can see it</li>
					<li>Stops when you close terminal</li>
				</ul>
			</div>

			<div class="p-4 bg-accent-muted border border-accent-primary/30">
				<h4 class="font-semibold text-accent-primary mb-2">After Deploy</h4>
				<ul class="text-text-secondary text-sm space-y-1">
					<li>Runs at yourapp.vercel.app</li>
					<li>Anyone can access it</li>
					<li>Always online, 24/7</li>
				</ul>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Why Vercel?" sectionId="why-vercel">
		<p class="text-text-secondary mb-4">
			We recommend Vercel because it's free, fast, and designed for modern web frameworks.
		</p>

		<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
			<div class="p-3 bg-surface-elevated border border-surface-border text-center">
				<div class="text-2xl mb-1">$0</div>
				<div class="text-text-muted text-xs">Free tier</div>
			</div>
			<div class="p-3 bg-surface-elevated border border-surface-border text-center">
				<div class="text-2xl mb-1">Auto</div>
				<div class="text-text-muted text-xs">Git deploys</div>
			</div>
			<div class="p-3 bg-surface-elevated border border-surface-border text-center">
				<div class="text-2xl mb-1">SSL</div>
				<div class="text-text-muted text-xs">Free HTTPS</div>
			</div>
			<div class="p-3 bg-surface-elevated border border-surface-border text-center">
				<div class="text-2xl mb-1">Edge</div>
				<div class="text-text-muted text-xs">Global CDN</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Deploy Your Project" sectionId="deploy-steps">
		<div class="mb-4">
			<div class="flex items-center gap-2 mb-4">
				{#each deploySteps as step, i}
					<div
						class="w-8 h-8 flex items-center justify-center text-sm font-medium"
						class:bg-accent-primary={i === deployStep}
						class:text-white={i === deployStep}
						class:bg-status-success={i < deployStep}
						class:border={i > deployStep}
						class:border-surface-border={i > deployStep}
						class:text-text-muted={i > deployStep}
					>
						{#if i < deployStep}
							<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
							</svg>
						{:else}
							{i + 1}
						{/if}
					</div>
					{#if i < deploySteps.length - 1}
						<div class="flex-1 h-px bg-surface-border max-w-4"></div>
					{/if}
				{/each}
			</div>
		</div>

		{@const currentStep = deploySteps[deployStep]}
		<div class="p-6 bg-surface-card border border-surface-border mb-4">
			<h4 class="text-lg font-semibold text-text-primary mb-2">
				Step {deployStep + 1}: {currentStep.title}
			</h4>
			<p class="text-text-secondary mb-4">{currentStep.description}</p>
			<div class="p-3 bg-surface-elevated border border-surface-border text-sm text-accent-primary">
				{currentStep.action}
			</div>
		</div>

		<div class="flex gap-2">
			{#if deployStep > 0}
				<button onclick={prevStep} class="btn-ghost">Previous</button>
			{/if}
			{#if deployStep < deploySteps.length - 1}
				<button onclick={nextStep} class="btn-primary">Next Step</button>
			{/if}
		</div>
	</ModuleSection>

	<ModuleSection title="Mark Your Deployment" sectionId="mark-deployed">
		{#if !projectDeployed}
			<p class="text-text-secondary mb-4">
				Once your project is live, come back here and mark it complete to earn your XP!
			</p>

			<button onclick={markDeployed} class="btn-primary text-lg px-8 py-3">
				I've Deployed My Project!
			</button>
		{:else}
			<div class="p-6 bg-status-success/10 border border-status-success/20 text-center">
				<div class="w-16 h-16 mx-auto mb-4 bg-status-success flex items-center justify-center">
					<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
				</div>
				<h4 class="text-xl font-bold text-status-success mb-2">Congratulations!</h4>
				<p class="text-text-secondary mb-2">
					You've deployed your first project to the internet!
				</p>
				<div class="badge badge-success text-lg">+{XP_REWARDS.deployProject} XP earned!</div>
			</div>
		{/if}
	</ModuleSection>

	<ModuleSection title="Troubleshooting" sectionId="troubleshooting">
		<p class="text-text-secondary mb-4">
			Deployment issues are common. Here are solutions to the most frequent problems:
		</p>

		<div class="space-y-3">
			{#each troubleshooting as item}
				<div class="p-4 bg-surface-elevated border border-surface-border">
					<h4 class="font-semibold text-status-error mb-2">{item.problem}</h4>
					<p class="text-text-secondary text-sm">{item.solution}</p>
				</div>
			{/each}
		</div>
	</ModuleSection>

	<ModuleSection title="Auto-Deploy Flow" sectionId="auto-deploy">
		<p class="text-text-secondary mb-4">
			Once connected, Vercel will automatically deploy every time you push to GitHub:
		</p>

		<div class="flex items-center justify-between p-4 bg-surface-card border border-surface-border">
			<div class="text-center">
				<div class="w-12 h-12 mx-auto mb-2 bg-surface-elevated border border-surface-border flex items-center justify-center">
					<span class="text-xl">💻</span>
				</div>
				<div class="text-xs text-text-muted">Make changes</div>
			</div>
			<div class="text-text-muted">→</div>
			<div class="text-center">
				<div class="w-12 h-12 mx-auto mb-2 bg-surface-elevated border border-surface-border flex items-center justify-center">
					<span class="text-xl">📤</span>
				</div>
				<div class="text-xs text-text-muted">Git push</div>
			</div>
			<div class="text-text-muted">→</div>
			<div class="text-center">
				<div class="w-12 h-12 mx-auto mb-2 bg-surface-elevated border border-surface-border flex items-center justify-center">
					<span class="text-xl">⚙️</span>
				</div>
				<div class="text-xs text-text-muted">Build</div>
			</div>
			<div class="text-text-muted">→</div>
			<div class="text-center">
				<div class="w-12 h-12 mx-auto mb-2 bg-status-success flex items-center justify-center">
					<span class="text-xl">🌐</span>
				</div>
				<div class="text-xs text-text-muted">Live!</div>
			</div>
		</div>
	</ModuleSection>

	<ModuleSection title="Knowledge Check" sectionId="quiz">
		<Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
	</ModuleSection>

	<ModuleNavigation currentModuleId="deploy" />
</ModuleLayout>
