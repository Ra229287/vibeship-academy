<script lang="ts">
	import { progressStore, XP_REWARDS } from '$lib/stores';

	interface QuizOption {
		id: string;
		text: string;
		isCorrect: boolean;
	}

	interface QuizQuestion {
		id: string;
		question: string;
		options: QuizOption[];
		explanation?: string;
	}

	interface Props {
		questions: QuizQuestion[];
		onComplete?: (score: number, total: number) => void;
	}

	let { questions, onComplete }: Props = $props();

	let currentQuestionIndex = $state(0);
	let selectedAnswers = $state<Record<string, string>>({});
	let showResults = $state(false);
	let showExplanation = $state(false);

	const currentQuestion = $derived(questions[currentQuestionIndex]);
	const isAnswered = $derived(selectedAnswers[currentQuestion?.id] !== undefined);
	const isCorrect = $derived(() => {
		if (!currentQuestion || !selectedAnswers[currentQuestion.id]) return false;
		const selected = currentQuestion.options.find(o => o.id === selectedAnswers[currentQuestion.id]);
		return selected?.isCorrect ?? false;
	});

	function selectAnswer(optionId: string) {
		if (isAnswered) return;
		selectedAnswers = { ...selectedAnswers, [currentQuestion.id]: optionId };
		showExplanation = true;
	}

	function nextQuestion() {
		showExplanation = false;
		if (currentQuestionIndex < questions.length - 1) {
			currentQuestionIndex++;
		} else {
			finishQuiz();
		}
	}

	function finishQuiz() {
		const correctCount = questions.filter(q => {
			const selectedId = selectedAnswers[q.id];
			const selected = q.options.find(o => o.id === selectedId);
			return selected?.isCorrect;
		}).length;

		// Award XP based on performance
		const score = correctCount / questions.length;
		if (score === 1) {
			progressStore.addXp(XP_REWARDS.passQuiz);
		} else if (score >= 0.7) {
			progressStore.addXp(Math.floor(XP_REWARDS.passQuiz * 0.7));
		} else {
			progressStore.addXp(Math.floor(XP_REWARDS.passQuiz * 0.3));
		}

		showResults = true;
		onComplete?.(correctCount, questions.length);
	}

	function getScore(): { correct: number; total: number; percentage: number } {
		const correct = questions.filter(q => {
			const selectedId = selectedAnswers[q.id];
			const selected = q.options.find(o => o.id === selectedId);
			return selected?.isCorrect;
		}).length;
		return {
			correct,
			total: questions.length,
			percentage: Math.round((correct / questions.length) * 100)
		};
	}
</script>

<div class="quiz">
	{#if showResults}
		<!-- Results View -->
		{@const score = getScore()}
		<div class="card text-center">
			<div class="w-20 h-20 mx-auto mb-4 flex items-center justify-center"
				class:bg-status-success={score.percentage >= 70}
				class:bg-status-warning={score.percentage >= 50 && score.percentage < 70}
				class:bg-status-error={score.percentage < 50}
			>
				<span class="text-2xl font-bold text-white">{score.percentage}%</span>
			</div>

			<h3 class="text-xl font-semibold mb-2">
				{#if score.percentage >= 70}
					Great job!
				{:else if score.percentage >= 50}
					Good effort!
				{:else}
					Keep learning!
				{/if}
			</h3>

			<p class="text-text-secondary mb-4">
				You got {score.correct} out of {score.total} questions correct.
			</p>

			{#if score.percentage === 100}
				<div class="badge badge-success">+{XP_REWARDS.passQuiz} XP earned!</div>
			{:else if score.percentage >= 70}
				<div class="badge badge-accent">+{Math.floor(XP_REWARDS.passQuiz * 0.7)} XP earned!</div>
			{:else}
				<div class="badge">+{Math.floor(XP_REWARDS.passQuiz * 0.3)} XP earned</div>
			{/if}
		</div>
	{:else}
		<!-- Question View -->
		<div class="card">
			<!-- Progress -->
			<div class="flex items-center justify-between mb-4">
				<span class="text-sm text-text-muted">
					Question {currentQuestionIndex + 1} of {questions.length}
				</span>
				<div class="flex gap-1">
					{#each questions as _, i}
						<div
							class="w-2 h-2"
							class:bg-accent-primary={i <= currentQuestionIndex}
							class:bg-surface-border={i > currentQuestionIndex}
						></div>
					{/each}
				</div>
			</div>

			<!-- Question -->
			<h3 class="text-lg font-semibold mb-4">{currentQuestion.question}</h3>

			<!-- Options -->
			<div class="space-y-2">
				{#each currentQuestion.options as option}
					{@const isSelected = selectedAnswers[currentQuestion.id] === option.id}
					{@const showCorrectness = isAnswered}
					<button
						onclick={() => selectAnswer(option.id)}
						class="w-full text-left p-4 border transition-all
							{isSelected && !showCorrectness ? 'border-accent-primary bg-accent-muted' : ''}
							{showCorrectness && option.isCorrect ? 'border-status-success bg-status-success/10' : ''}
							{showCorrectness && isSelected && !option.isCorrect ? 'border-status-error bg-status-error/10' : ''}
							{!isSelected && !showCorrectness ? 'border-surface-border' : ''}
							{!isAnswered ? 'hover:border-surface-hover' : ''}"
						disabled={isAnswered}
					>
						<div class="flex items-center gap-3">
							<div
								class="w-6 h-6 border-2 flex items-center justify-center flex-shrink-0"
								class:border-accent-primary={isSelected && !showCorrectness}
								class:bg-accent-primary={isSelected && !showCorrectness}
								class:border-status-success={showCorrectness && option.isCorrect}
								class:bg-status-success={showCorrectness && option.isCorrect}
								class:border-status-error={showCorrectness && isSelected && !option.isCorrect}
								class:bg-status-error={showCorrectness && isSelected && !option.isCorrect}
								class:border-surface-border={!isSelected && !showCorrectness && !option.isCorrect}
							>
								{#if showCorrectness && option.isCorrect}
									<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
									</svg>
								{:else if showCorrectness && isSelected && !option.isCorrect}
									<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
									</svg>
								{/if}
							</div>
							<span class="text-text-primary">{option.text}</span>
						</div>
					</button>
				{/each}
			</div>

			<!-- Explanation -->
			{#if showExplanation && currentQuestion.explanation}
				<div class="mt-4 p-4 border {isCorrect() ? 'border-status-success bg-status-success/10' : 'border-status-error bg-status-error/10'}">
					<div class="font-medium mb-1" class:text-status-success={isCorrect()} class:text-status-error={!isCorrect()}>
						{isCorrect() ? 'Correct!' : 'Not quite right'}
					</div>
					<p class="text-text-secondary text-sm">{currentQuestion.explanation}</p>
				</div>
			{/if}

			<!-- Navigation -->
			{#if isAnswered}
				<button onclick={nextQuestion} class="btn-primary mt-4 w-full">
					{currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
				</button>
			{/if}
		</div>
	{/if}
</div>
