<script lang="ts">
	import type { Character } from '$lib/types/character';
	import { getImageUrl } from '$lib/services/simpsons-api';

	interface Props {
		character: Character;
	}

	let { character }: Props = $props();
</script>

<a href="/character/{character.id}" class="block transition-transform hover:scale-105">
	<div class="flex flex-col items-center p-6">
		<div class="relative">
			<img
				src={getImageUrl(character.portrait_path)}
				alt={character.name}
				class="h-64 w-64 rounded-lg border-4 border-yellow-400 object-cover shadow-lg md:h-80 md:w-80"
			/>
			<span
				class="absolute -top-2 -right-2 rounded-full px-3 py-1 text-xs font-bold {character.status ===
				'Alive'
					? 'bg-green-500 text-white'
					: 'bg-red-500 text-white'}"
			>
				{character.status}
			</span>
		</div>

		<h2 class="mt-4 text-2xl font-bold text-yellow-400 md:text-3xl">
			{character.name}
		</h2>

		<p class="mt-2 text-gray-300">
			{character.occupation || 'Unknown occupation'}
		</p>
	</div>
</a>
