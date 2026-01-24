<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="description" content="Vibeship Academy - Learn to vibe code from zero to shipped" />
	<title>Vibeship Academy</title>
</svelte:head>

{@render children()}
