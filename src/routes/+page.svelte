<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import RandomCharacter from '$lib/components/RandomCharacter.svelte';
	import TypeaheadSearch from '$lib/components/TypeaheadSearch.svelte';
	import { fetchAllCharacters } from '$lib/services/simpsons-api';
	import { onMount } from 'svelte';
	import type { Character } from '$lib/types/character';

	interface Props {
		data: {
			randomCharacter: Character;
		};
	}

	let { data }: Props = $props();
	let allCharacters = $state<Character[]>([]);

	onMount(async () => {
		try {
			allCharacters = await fetchAllCharacters();
		} catch (error) {
			console.error('Failed to load typeahead data:', error);
		}
	});
</script>

<div class="flex flex-col items-center gap-8">
	<div class="text-center">
		<div class="mb-4 flex justify-center">
			<Logo size="lg" />
		</div>
		<h1 class="text-3xl font-bold text-yellow-400 md:text-4xl">Welcome to Springfield!</h1>
		<p class="mt-2 text-gray-400">Discover characters from The Simpsons universe</p>
	</div>

	<section class="w-full max-w-lg">
		<h2 class="mb-4 text-center text-xl font-semibold text-gray-300">Random Character</h2>
		<RandomCharacter character={data.randomCharacter} />
	</section>

	<section class="w-full max-w-md">
		<h2 class="mb-4 text-center text-xl font-semibold text-gray-300">Search Characters</h2>
		<TypeaheadSearch suggestions={allCharacters} placeholder="Type to search (e.g. Homer, Bart...)" />
		<p class="mt-2 text-center text-sm text-gray-500">
			Press Enter to see all results or click a suggestion
		</p>
	</section>
</div>
