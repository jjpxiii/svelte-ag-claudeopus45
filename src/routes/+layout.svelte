<script lang="ts">
	import '../app.css';
	import Logo from '$lib/components/Logo.svelte';
	import Footer from '$lib/components/Footer.svelte';

	interface Props {
		children: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<svelte:head>
	<title>SpringfieldDB - The Simpsons Character Database</title>
	<meta
		name="description"
		content="Explore characters from The Simpsons universe. Search, browse, and discover your favorite Springfield residents."
	/>
</svelte:head>

<div class="flex min-h-screen flex-col bg-gray-900 text-white">
	<header class="border-b border-gray-700 bg-gray-800 px-4 py-4">
		<div class="container mx-auto flex items-center justify-between">
			<Logo size="md" />
			<nav class="flex gap-4">
				<a href="/" class="text-gray-300 transition-colors hover:text-yellow-400"> Home </a>
				<a href="/search" class="text-gray-300 transition-colors hover:text-yellow-400"> Search </a>
				<a href="/favorites" class="text-gray-300 transition-colors hover:text-yellow-400">
					Favorites
				</a>
			</nav>
		</div>
	</header>

	<main class="container mx-auto flex-1 px-4 py-8">
		{@render children()}
	</main>

	<Footer />
</div>
