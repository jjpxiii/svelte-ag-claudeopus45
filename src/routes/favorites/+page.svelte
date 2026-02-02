<script lang="ts">
	import CharacterCard from '$lib/components/CharacterCard.svelte';
	import { favoritesStore } from '$lib/stores/favorites.svelte';
	import { fetchCharactersByIds } from '$lib/services/simpsons-api';
	import type { Character } from '$lib/types/character';
	import { onMount } from 'svelte';

	let favoriteCharacters = $state<Character[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let previousFavoriteIds = $state<string>('');

	onMount(async () => {
		await loadFavorites();
	});

	async function loadFavorites() {
		loading = true;
		error = null;
		try {
			const favoriteIds = favoritesStore.getFavorites();

			if (favoriteIds.length === 0) {
				favoriteCharacters = [];
				loading = false;
				return;
			}

			// Fetch only the favorite characters by ID
			favoriteCharacters = await fetchCharactersByIds(favoriteIds);
		} catch (e) {
			console.error('Failed to load favorites:', e);
			error = 'Failed to load favorite characters. Please try again.';
		} finally {
			loading = false;
		}
	}

	// Reactively update when favorites change
	$effect(() => {
		const currentFavoriteIds = JSON.stringify(favoritesStore.getFavorites());

		// Only reload if the favorites list actually changed
		if (previousFavoriteIds && currentFavoriteIds !== previousFavoriteIds) {
			loadFavorites();
		}

		previousFavoriteIds = currentFavoriteIds;
	});
</script>

<svelte:head>
	<title>Favorites - SpringfieldDB</title>
</svelte:head>

<div class="flex flex-col gap-8">
	<div class="text-center">
		<h1 class="text-2xl font-bold text-yellow-400 md:text-3xl">Favorite Characters</h1>
		<p class="mt-2 text-gray-400">Your collection of favorite Springfield residents</p>
	</div>

	{#if loading}
		<div class="py-12 text-center">
			<div
				class="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent"
			></div>
			<p class="mt-4 text-gray-400">Loading your favorites...</p>
		</div>
	{:else if error}
		<div class="py-12 text-center">
			<p class="text-xl text-red-500">{error}</p>
			<button
				onclick={() => loadFavorites()}
				class="mt-4 rounded-lg bg-yellow-400 px-6 py-2 font-bold text-gray-900 transition-colors hover:bg-yellow-300"
			>
				Try Again
			</button>
		</div>
	{:else if favoriteCharacters.length === 0}
		<div class="py-12 text-center">
			<svg
				class="mx-auto h-24 w-24 text-gray-600"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
				/>
			</svg>
			<p class="mt-4 text-xl text-gray-500">No favorites yet</p>
			<p class="mt-2 text-gray-600">
				Start adding characters to your favorites by clicking the heart icon!
			</p>
			<a
				href="/"
				class="mt-6 inline-block rounded-lg bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition-colors hover:bg-yellow-300"
			>
				Discover Characters
			</a>
		</div>
	{:else}
		<div>
			<p class="mb-4 text-center text-gray-400">
				You have <span class="font-bold text-white">{favoriteCharacters.length}</span>
				favorite{favoriteCharacters.length === 1 ? '' : 's'}
			</p>
			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each favoriteCharacters as character (character.id)}
					<CharacterCard {character} />
				{/each}
			</div>
		</div>
	{/if}

	<div class="text-center">
		<a
			href="/"
			class="inline-flex items-center gap-2 text-yellow-400 transition-colors hover:text-yellow-300"
		>
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10 19l-7-7m0 0l7-7m-7 7h18"
				/>
			</svg>
			Back to Home
		</a>
	</div>
</div>
