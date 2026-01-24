<script lang="ts">
	import { goto } from '$app/navigation';
	import { Header } from '$lib/components';
	import { progressStore } from '$lib/stores';

	let currentStep = $state(0);
	let answers = $state({
		motivation: '',
		experience: '',
		goal: ''
	});

	const questions = [
		{
			id: 'motivation',
			title: 'What brings you here?',
			options: [
				{ value: 'curious', label: 'Curious about vibe coding', description: 'I want to understand what this is all about' },
				{ value: 'build', label: 'I want to build something', description: 'I have ideas but need help executing' },
				{ value: 'career', label: 'Career development', description: 'Looking to add AI skills to my toolkit' },
				{ value: 'hobby', label: 'Just for fun', description: 'Exploring new technologies as a hobby' }
			]
		},
		{
			id: 'experience',
			title: 'Have you ever written code?',
			options: [
				{ value: 'never', label: 'Never', description: 'Complete beginner, no coding experience' },
				{ value: 'dabbled', label: 'Dabbled a bit', description: 'Tried tutorials or copied code before' },
				{ value: 'some', label: 'Some experience', description: 'Built small projects or scripts' },
				{ value: 'experienced', label: 'Experienced developer', description: 'Professional or significant hobby coding' }
			]
		},
		{
			id: 'goal',
			title: 'What do you want to build?',
			options: [
				{ value: 'website', label: 'A website or landing page', description: 'Personal site, portfolio, or business page' },
				{ value: 'webapp', label: 'A web application', description: 'Tool, dashboard, or interactive app' },
				{ value: 'startup', label: 'A startup MVP', description: 'Minimum viable product for an idea' },
				{ value: 'unsure', label: 'Not sure yet', description: 'Just want to learn the skills first' }
			]
		}
	];

	function selectAnswer(questionId: string, value: string) {
		answers = { ...answers, [questionId]: value };
	}

	function nextStep() {
		if (currentStep < questions.length - 1) {
			currentStep++;
		} else {
			completeAssessment();
		}
	}

	function prevStep() {
		if (currentStep > 0) {
			currentStep--;
		}
	}

	function completeAssessment() {
		progressStore.completeAssessment({
			motivation: answers.motivation,
			experience: answers.experience,
			goal: answers.goal
		});
		goto('/learn/welcome');
	}

	function getCurrentAnswer(): string {
		const q = questions[currentStep];
		return answers[q.id as keyof typeof answers];
	}

	function canProceed(): boolean {
		return getCurrentAnswer() !== '';
	}

	function getPersonalizedMessage(): string {
		if (answers.experience === 'never') {
			return "Perfect! This course is designed exactly for you. We'll start from the very beginning.";
		} else if (answers.experience === 'dabbled') {
			return "Great! You'll find familiar concepts here, but we'll fill in any gaps and teach you the AI-native way.";
		} else if (answers.experience === 'some') {
			return "Awesome! You have a head start. The AI tools will supercharge what you already know.";
		}
		return "Excellent! Even experienced developers discover new workflows with AI assistance.";
	}
</script>

<svelte:head>
	<title>Quick Assessment | Vibeship Academy</title>
</svelte:head>

<div class="min-h-screen bg-surface-bg">
	<Header />

	<main class="pt-24 pb-16 px-4">
		<div class="max-w-2xl mx-auto">
			<!-- Progress indicator -->
			<div class="flex items-center justify-center gap-2 mb-8">
				{#each questions as _, i}
					<div
						class="h-1 w-16 transition-colors"
						class:bg-accent-primary={i <= currentStep}
						class:bg-surface-border={i > currentStep}
					></div>
				{/each}
			</div>

			<!-- Question -->
			<div class="card">
				<div class="text-sm text-text-muted mb-2">
					Question {currentStep + 1} of {questions.length}
				</div>

				<h2 class="text-2xl font-bold mb-6">
					{questions[currentStep].title}
				</h2>

				<div class="space-y-3">
					{#each questions[currentStep].options as option}
						{@const isSelected = getCurrentAnswer() === option.value}
						<button
							onclick={() => selectAnswer(questions[currentStep].id, option.value)}
							class="w-full text-left p-4 border transition-all"
							class:border-accent-primary={isSelected}
							class:bg-accent-muted={isSelected}
							class:border-surface-border={!isSelected}
							class:hover:border-surface-hover={!isSelected}
						>
							<div class="flex items-start gap-3">
								<div
									class="w-5 h-5 border-2 flex-shrink-0 flex items-center justify-center mt-0.5"
									class:border-accent-primary={isSelected}
									class:bg-accent-primary={isSelected}
									class:border-surface-border={!isSelected}
								>
									{#if isSelected}
										<svg class="w-3 h-3 text-text-inverse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
										</svg>
									{/if}
								</div>
								<div>
									<div class="font-medium text-text-primary">{option.label}</div>
									<div class="text-sm text-text-secondary">{option.description}</div>
								</div>
							</div>
						</button>
					{/each}
				</div>

				<!-- Navigation -->
				<div class="flex justify-between mt-8">
					<button
						onclick={prevStep}
						class="btn-ghost"
						disabled={currentStep === 0}
						class:opacity-50={currentStep === 0}
					>
						Back
					</button>

					<button
						onclick={nextStep}
						class="btn-primary"
						disabled={!canProceed()}
						class:opacity-50={!canProceed()}
					>
						{currentStep === questions.length - 1 ? 'Start Learning' : 'Continue'}
					</button>
				</div>
			</div>

			<!-- Personalized message after all questions -->
			{#if currentStep === questions.length - 1 && canProceed()}
				<div class="mt-6 p-4 bg-accent-muted border border-accent-primary/20">
					<p class="text-accent-primary">{getPersonalizedMessage()}</p>
				</div>
			{/if}
		</div>
	</main>
</div>
