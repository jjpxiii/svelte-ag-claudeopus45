<script lang="ts">
	import { favoritesStore } from '$lib/stores/favorites.svelte';

	interface Props {
		characterId: number;
		size?: 'sm' | 'md' | 'lg';
	}

	let { characterId, size = 'md' }: Props = $props();

	const sizeClasses = {
		sm: 'h-5 w-5',
		md: 'h-6 w-6',
		lg: 'h-8 w-8'
	};

	function handleClick(event: MouseEvent) {
		event.preventDefault();
		event.stopPropagation();
		favoritesStore.toggleFavorite(characterId);
	}

	let isFavorited = $derived(favoritesStore.isFavorite(characterId));
</script>

<button
	onclick={handleClick}
	class="group rounded-full p-2 transition-all hover:scale-110 {isFavorited
		? 'bg-yellow-400/20'
		: 'bg-gray-800/80 hover:bg-gray-700/80'}"
	aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
	title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
>
	{#if isFavorited}
		<!-- Filled heart -->
		<svg
			class="{sizeClasses[size]} text-yellow-400 transition-transform group-hover:scale-110"
			fill="currentColor"
			viewBox="0 0 24 24"
		>
			<path
				d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
			/>
		</svg>
	{:else}
		<!-- Outline heart -->
		<svg
			class="{sizeClasses[size]} text-gray-300 transition-colors group-hover:text-yellow-400"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			viewBox="0 0 24 24"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
			/>
		</svg>
	{/if}
</button>
