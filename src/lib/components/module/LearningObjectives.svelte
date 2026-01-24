<script lang="ts">
	interface Props {
		objectives: string[];
	}

	let { objectives }: Props = $props();
</script>

<div class="card bg-accent-muted border-accent-primary/20">
	<h3 class="font-semibold text-accent-primary mb-3">What you will learn</h3>
	<ul class="space-y-2">
		{#each objectives as objective}
			<li class="flex items-start gap-2">
				<svg class="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
				</svg>
				<span class="text-text-primary">{objective}</span>
			</li>
		{/each}
	</ul>
</div>
