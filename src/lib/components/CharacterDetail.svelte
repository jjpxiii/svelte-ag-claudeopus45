<script lang="ts">
	import type { Character } from '$lib/types/character';
	import { getImageUrl } from '$lib/services/simpsons-api';
	import FavoriteButton from './FavoriteButton.svelte';

	interface Props {
		character: Character;
	}

	let { character }: Props = $props();

	function formatDate(dateStr: string | null): string {
		if (!dateStr) return 'Unknown';
		const date = new Date(dateStr);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<div class="mx-auto max-w-2xl p-4 md:p-8">
	<div class="flex flex-col items-center gap-8 md:flex-row md:items-start">
		<div class="relative shrink-0">
			<img
				src={getImageUrl(character.portrait_path)}
				alt={character.name}
				class="h-64 w-64 rounded-xl border-4 border-yellow-400 object-cover shadow-2xl md:h-80 md:w-80"
			/>
			<span
				class="absolute -top-3 -right-3 rounded-full px-4 py-1 text-sm font-bold shadow-lg {character.status ===
				'Alive'
					? 'bg-green-500 text-white'
					: 'bg-red-500 text-white'}"
			>
				{character.status}
			</span>
			<!-- Favorite button positioned at bottom-right of image -->
			<div class="absolute -bottom-3 -left-3">
				<FavoriteButton characterId={character.id} size="lg" />
			</div>
		</div>

		<div class="flex-1 text-center md:text-left">
			<h1 class="mb-4 text-3xl font-bold text-yellow-400 md:text-4xl">
				{character.name}
			</h1>

			<div class="space-y-3">
				<div class="flex flex-col gap-1 md:flex-row md:gap-4">
					<span class="font-semibold text-gray-400">Occupation:</span>
					<span class="text-white">{character.occupation || 'Unknown'}</span>
				</div>

				{#if character.age}
					<div class="flex flex-col gap-1 md:flex-row md:gap-4">
						<span class="font-semibold text-gray-400">Age:</span>
						<span class="text-white">{character.age} years old</span>
					</div>
				{/if}

				{#if character.birthdate}
					<div class="flex flex-col gap-1 md:flex-row md:gap-4">
						<span class="font-semibold text-gray-400">Birthdate:</span>
						<span class="text-white">{formatDate(character.birthdate)}</span>
					</div>
				{/if}

				<div class="flex flex-col gap-1 md:flex-row md:gap-4">
					<span class="font-semibold text-gray-400">Gender:</span>
					<span class="text-white">{character.gender}</span>
				</div>
			</div>
		</div>
	</div>

	{#if character.phrases && character.phrases.length > 0}
		<div class="mt-8">
			<h2 class="mb-4 text-xl font-bold text-yellow-400">Famous Phrases</h2>
			<div class="grid gap-3 md:grid-cols-2">
				{#each character.phrases as phrase}
					<div
						class="rounded-lg border border-yellow-400/30 bg-gray-800 p-4 text-gray-300 italic shadow"
					>
						"{phrase}"
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<div class="mt-8 text-center">
		<a
			href="/"
			class="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition-colors hover:bg-yellow-300"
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
