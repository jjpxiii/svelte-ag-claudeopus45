<script lang="ts">
	import CharacterCard from '$lib/components/CharacterCard.svelte';
	import TypeaheadSearch from '$lib/components/TypeaheadSearch.svelte';
	import { fetchAllCharacters, searchCharacters } from '$lib/services/simpsons-api';
	import type { Character } from '$lib/types/character';
	import { onMount } from 'svelte';

	interface Props {
		data: {
			query: string;
		};
	}

	let { data }: Props = $props();

	let results = $state<Character[]>([]);
	let allCharacters = $state<Character[]>([]);
	let loading = $state(false);

	onMount(async () => {
		try {
			// Start fetching all characters for typeahead immediately
			allCharacters = await fetchAllCharacters();
		} catch (e) {
			console.error(e);
		}
	});

	$effect(() => {
		const performSearch = async () => {
			if (data.query) {
				loading = true;
				try {
					results = await searchCharacters(data.query);
				} catch (e) {
					console.error(e);
				} finally {
					loading = false;
				}
			} else {
				results = [];
			}
		};
		performSearch();
	});
</script>

<svelte:head>
	<title>Search: {data.query || 'All'} - SpringfieldDB</title>
</svelte:head>

<div class="flex flex-col gap-8">
	<div class="flex flex-col items-center gap-4">
		<h1 class="text-2xl font-bold text-yellow-400 md:text-3xl">Search Characters</h1>
		<TypeaheadSearch
			suggestions={allCharacters}
			placeholder="Search for another character..."
		/>
	</div>

	{#if loading}
		<div class="py-12 text-center">
			<div class="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent"></div>
			<p class="mt-4 text-gray-400">Searching Springfield...</p>
		</div>
	{:else}
		{#if data.query}
			<p class="text-center text-gray-400">
				Showing <span class="font-bold text-white">{results.length}</span> results for
				<span class="font-bold text-yellow-400">"{data.query}"</span>
			</p>
		{:else}
			<p class="text-center text-gray-400">
				Enter a character name to search
			</p>
		{/if}

		{#if results.length > 0}
			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each results as character (character.id)}
					<CharacterCard {character} />
				{/each}
			</div>
		{:else if data.query && !loading}
			<div class="py-12 text-center">
				<p class="text-xl text-gray-500">No characters found</p>
				<p class="mt-2 text-gray-600">Try a different search term</p>
			</div>
		{/if}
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
