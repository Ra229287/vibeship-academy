<script lang="ts">
	import { Header } from '$lib/components';
	import { MODULES } from '$lib/types/modules';
</script>

<svelte:head>
	<title>Vibeship Academy | Learn to Vibe Code</title>
	<meta name="description" content="Learn to vibe code from zero to shipped. Free, interactive education for building with AI." />
</svelte:head>

<div class="min-h-screen bg-surface-bg">
	<Header />

	<section class="pt-24 pb-16 px-4 lg:px-8">
		<div class="max-w-5xl mx-auto text-center">
			<div class="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-muted border border-accent-primary/20 mb-8">
				<span class="w-2 h-2 bg-accent-primary animate-pulse"></span>
				<span class="text-sm text-accent-primary font-medium">Free Interactive Learning</span>
			</div>

			<h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
				From Zero to Shipped
				<br />
				<span class="text-gradient">With AI By Your Side</span>
			</h1>

			<p class="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10">
				Learn to vibe code in 2-3 hours. No experience required.
				Build real projects with AI assistance and ship to the world.
			</p>

			<div class="flex flex-col sm:flex-row gap-4 justify-center mb-16">
				<a href="/learn" class="btn-primary text-lg px-8 py-3">Start Learning - Free</a>
				<a href="#journey" class="btn-secondary text-lg px-8 py-3">See the Journey</a>
			</div>

			<div class="grid grid-cols-3 gap-8 max-w-lg mx-auto">
				<div>
					<div class="text-3xl font-bold text-accent-primary">10</div>
					<div class="text-sm text-text-muted">Modules</div>
				</div>
				<div>
					<div class="text-3xl font-bold text-accent-primary">2-3h</div>
					<div class="text-sm text-text-muted">Total Time</div>
				</div>
				<div>
					<div class="text-3xl font-bold text-accent-primary">Free</div>
					<div class="text-sm text-text-muted">Forever</div>
				</div>
			</div>
		</div>
	</section>

	<section class="py-16 px-4 lg:px-8 bg-surface-card border-y border-surface-border">
		<div class="max-w-5xl mx-auto">
			<h2 class="text-2xl md:text-3xl font-bold text-center mb-12">What You Will Have When Done</h2>
			<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
				<div class="card flex gap-4">
					<div class="text-2xl">C</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">Cloud Account Ready</h3>
						<p class="text-sm text-text-secondary">Vercel or Railway configured</p>
					</div>
				</div>
				<div class="card flex gap-4">
					<div class="text-2xl">A</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">Claude Code Installed</h3>
						<p class="text-sm text-text-secondary">AI-powered CLI working</p>
					</div>
				</div>
				<div class="card flex gap-4">
					<div class="text-2xl">I</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">IDE Configured</h3>
						<p class="text-sm text-text-secondary">Development environment ready</p>
					</div>
				</div>
				<div class="card flex gap-4">
					<div class="text-2xl">P</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">Your First PRD</h3>
						<p class="text-sm text-text-secondary">Product requirements document</p>
					</div>
				</div>
				<div class="card flex gap-4">
					<div class="text-2xl">D</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">Project Deployed</h3>
						<p class="text-sm text-text-secondary">A live URL to share</p>
					</div>
				</div>
				<div class="card flex gap-4">
					<div class="text-2xl">B</div>
					<div>
						<h3 class="font-semibold text-text-primary mb-1">Certified Badge</h3>
						<p class="text-sm text-text-secondary">Shareable proof of skills</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section id="journey" class="py-16 px-4 lg:px-8">
		<div class="max-w-5xl mx-auto">
			<h2 class="text-2xl md:text-3xl font-bold text-center mb-4">Your Learning Journey</h2>
			<p class="text-text-secondary text-center mb-12 max-w-2xl mx-auto">
				10 modules, each building on the last. Complete hands-on exercises, not just reading.
			</p>
			<div class="space-y-4">
				{#each MODULES as module}
					<div class="card flex items-start gap-4">
						<div class="w-10 h-10 bg-surface-bg border border-surface-border flex items-center justify-center flex-shrink-0">
							<span class="text-lg font-bold text-text-secondary">{module.number}</span>
						</div>
						<div class="flex-1">
							<h3 class="font-semibold text-text-primary">{module.title}</h3>
							<p class="text-sm text-text-secondary mt-1">{module.description}</p>
							<span class="text-xs text-text-muted">{module.duration}</span>
						</div>
					</div>
				{/each}
			</div>
			<div class="text-center mt-12">
				<a href="/learn" class="btn-primary text-lg px-8 py-3">Begin Your Journey</a>
			</div>
		</div>
	</section>

	<section class="py-16 px-4 lg:px-8 bg-surface-card border-y border-surface-border">
		<div class="max-w-5xl mx-auto text-center">
			<h2 class="text-2xl md:text-3xl font-bold mb-4">Part of the Vibeship Ecosystem</h2>
			<p class="text-text-secondary mb-12 max-w-2xl mx-auto">Free tools to help vibe coders succeed.</p>
			<div class="grid md:grid-cols-3 gap-6 text-left">
				<a href="https://scanner.vibeship.co" target="_blank" rel="noopener" class="card hover:bg-surface-hover transition-colors">
					<h3 class="font-semibold mb-2">Scanner</h3>
					<p class="text-sm text-text-secondary">Security scanning for AI-generated code</p>
				</a>
				<a href="https://mind.vibeship.co" target="_blank" rel="noopener" class="card hover:bg-surface-hover transition-colors">
					<h3 class="font-semibold mb-2">Mind</h3>
					<p class="text-sm text-text-secondary">Memory layer for Claude context</p>
				</a>
				<a href="https://spawner.vibeship.co" target="_blank" rel="noopener" class="card hover:bg-surface-hover transition-colors">
					<h3 class="font-semibold mb-2">Spawner</h3>
					<p class="text-sm text-text-secondary">Skill orchestration for agents</p>
				</a>
			</div>
		</div>
	</section>

	<section class="py-20 px-4 lg:px-8">
		<div class="max-w-3xl mx-auto text-center">
			<h2 class="text-3xl md:text-4xl font-bold mb-6">Ready to Start Building?</h2>
			<p class="text-lg text-text-secondary mb-8">No credit card. No signup required to start.</p>
			<a href="/learn" class="btn-primary text-xl px-10 py-4 glow-teal">Start Learning Now</a>
		</div>
	</section>

	<footer class="py-8 px-4 lg:px-8 border-t border-surface-border">
		<div class="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
			<div class="flex items-center gap-2">
				<div class="w-6 h-6 bg-accent-primary flex items-center justify-center">
					<span class="text-text-inverse font-bold text-sm">V</span>
				</div>
				<span class="text-text-secondary text-sm">Vibeship Academy</span>
			</div>
			<div class="flex gap-6 text-sm text-text-muted">
				<a href="https://vibeship.co" class="hover:text-text-primary transition-colors">Vibeship</a>
				<a href="https://vibeship.co/kb" class="hover:text-text-primary transition-colors">Knowledge Base</a>
			</div>
		</div>
	</footer>
</div>
