<script lang="ts">
	import type { Character } from '$lib/types/character';
	import { getImageUrl } from '$lib/services/simpsons-api';
	import FavoriteButton from './FavoriteButton.svelte';

	interface Props {
		character: Character;
	}

	let { character }: Props = $props();
</script>

<a
	href="/character/{character.id}"
	class="group relative flex items-center gap-4 rounded-lg border border-gray-700 bg-gray-800 p-4 transition-all hover:border-yellow-400 hover:bg-gray-700"
>
	<!-- Favorite button - visible on hover (desktop) or always (mobile) -->
	<div
		class="absolute top-2 right-2 z-10 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100"
	>
		<FavoriteButton characterId={character.id} size="sm" />
	</div>

	<img
		src={getImageUrl(character.portrait_path)}
		alt={character.name}
		class="h-20 w-20 rounded-lg border-2 border-yellow-400 object-cover transition-transform group-hover:scale-105"
	/>

	<div class="flex-1">
		<h3 class="text-lg font-bold text-white group-hover:text-yellow-400">
			{character.name}
		</h3>
		<p class="text-sm text-gray-400">
			{character.occupation || 'Unknown occupation'}
		</p>
		<div class="mt-1 flex items-center gap-2">
			<span
				class="inline-block h-2 w-2 rounded-full {character.status === 'Alive'
					? 'bg-green-500'
					: 'bg-red-500'}"
			></span>
			<span class="text-xs text-gray-500">{character.status}</span>
		</div>
	</div>

	<svg
		class="h-5 w-5 text-gray-500 transition-transform group-hover:translate-x-1 group-hover:text-yellow-400"
		fill="none"
		stroke="currentColor"
		viewBox="0 0 24 24"
	>
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
	</svg>
</a>
