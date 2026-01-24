<script lang="ts">
	import Header from './Header.svelte';
	import Sidebar from './Sidebar.svelte';
	import type { ModuleProgress } from '$lib/types/modules';
	import type { Snippet } from 'svelte';

	interface Props {
		showSidebar?: boolean;
		progress?: Map<string, ModuleProgress>;
		children: Snippet;
	}

	let { showSidebar = true, progress = new Map(), children }: Props = $props();

	let sidebarOpen = $state(false);

	function toggleSidebar() {
		sidebarOpen = !sidebarOpen;
	}

	function closeSidebar() {
		sidebarOpen = false;
	}
</script>

<div class="min-h-screen bg-surface-bg">
	<Header onMenuToggle={toggleSidebar} showMenuButton={showSidebar} />

	{#if showSidebar}
		<Sidebar isOpen={sidebarOpen} onClose={closeSidebar} {progress} />
	{/if}

	<main
		class="pt-16 transition-all duration-300"
		class:lg:pl-72={showSidebar}
	>
		<div class="p-4 lg:p-8">
			{@render children()}
		</div>
	</main>
</div>
