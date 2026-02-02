<script lang="ts">
	import type { Character } from '$lib/types/character';
	import { getImageUrl } from '$lib/services/simpsons-api';
	import { goto } from '$app/navigation';
	import FavoriteButton from '$lib/components/FavoriteButton.svelte';

	interface Props {
		suggestions?: Character[];
		placeholder?: string;
	}

	let { suggestions = [], placeholder = 'Search for a character...' }: Props = $props();

	let query = $state('');
	let showSuggestions = $state(false);
	let selectedIndex = $state(-1);
	let filteredSuggestions = $state<Character[]>([]);
	let debounceTimer: ReturnType<typeof setTimeout>;

	function handleInput(event: Event) {
		const target = event.target as HTMLInputElement;
		query = target.value;
		selectedIndex = -1;

		clearTimeout(debounceTimer);
		debounceTimer = setTimeout(() => {
			if (query.trim().length >= 2) {
				const lowerQuery = query.toLowerCase();
				filteredSuggestions = suggestions
					.filter((char) => char.name.toLowerCase().includes(lowerQuery))
					.slice(0, 8);
				showSuggestions = filteredSuggestions.length > 0;
			} else {
				filteredSuggestions = [];
				showSuggestions = false;
			}
		}, 300);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!showSuggestions) {
			if (event.key === 'Enter' && query.trim()) {
				goto(`/search?q=${encodeURIComponent(query.trim())}`);
			}
			return;
		}

		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				selectedIndex = Math.min(selectedIndex + 1, filteredSuggestions.length - 1);
				break;
			case 'ArrowUp':
				event.preventDefault();
				selectedIndex = Math.max(selectedIndex - 1, -1);
				break;
			case 'Enter':
				event.preventDefault();
				if (selectedIndex >= 0 && filteredSuggestions[selectedIndex]) {
					selectCharacter(filteredSuggestions[selectedIndex]);
				} else if (query.trim()) {
					goto(`/search?q=${encodeURIComponent(query.trim())}`);
				}
				break;
			case 'Escape':
				showSuggestions = false;
				selectedIndex = -1;
				break;
		}
	}

	function selectCharacter(character: Character) {
		query = character.name;
		showSuggestions = false;
		goto(`/character/${character.id}`);
	}

	function handleFocus() {
		if (filteredSuggestions.length > 0) {
			showSuggestions = true;
		}
	}
	let suggestionsContainer = $state<HTMLElement | undefined>();

	function handleBlur(event: FocusEvent) {
		// Check if the new focus target is within the suggestions container
		const relatedTarget = event.relatedTarget as HTMLElement;
		if (suggestionsContainer && relatedTarget && suggestionsContainer.contains(relatedTarget)) {
			// Don't hide if clicking within suggestions
			return;
		}

		// Delay to allow click on suggestion or favorite button
		setTimeout(() => {
			showSuggestions = false;
		}, 300);
	}
</script>

<div class="relative w-full max-w-md">
	<div class="relative">
		<input
			type="text"
			value={query}
			{placeholder}
			oninput={handleInput}
			onkeydown={handleKeydown}
			onfocus={handleFocus}
			onblur={handleBlur}
			class="w-full rounded-lg border-2 border-yellow-400 bg-gray-800 px-4 py-3 pr-10 text-white placeholder-gray-400 focus:border-yellow-300 focus:ring-2 focus:ring-yellow-400/50 focus:outline-none"
			aria-label="Search characters"
			role="combobox"
			aria-autocomplete="list"
			aria-expanded={showSuggestions}
			aria-controls="simpsons-search-listbox"
		/>
		<svg
			class="absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-yellow-400"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
			/>
		</svg>
	</div>

	{#if showSuggestions}
		<ul
			bind:this={suggestionsContainer}
			id="simpsons-search-listbox"
			class="absolute z-50 mt-1 max-h-80 w-full overflow-auto rounded-lg border border-yellow-400/50 bg-gray-800 shadow-xl"
			role="listbox"
		>
			{#each filteredSuggestions as suggestion, index}
				<li
					role="option"
					aria-selected={index === selectedIndex}
					class="flex items-center gap-3 px-4 py-2 transition-colors hover:bg-gray-700 {index ===
					selectedIndex
						? 'bg-yellow-400/20'
						: ''}"
				>
					<div
						class="flex flex-1 cursor-pointer items-center gap-3"
						onclick={() => selectCharacter(suggestion)}
						onkeydown={(e) => e.key === 'Enter' && selectCharacter(suggestion)}
						role="button"
						tabindex="0"
					>
						<img
							src={getImageUrl(suggestion.portrait_path)}
							alt={suggestion.name}
							class="h-10 w-10 rounded-full border-2 border-yellow-400 object-cover"
						/>
						<div class="flex-1">
							<p class="font-medium text-white">{suggestion.name}</p>
							<p class="text-sm text-gray-400">{suggestion.occupation || 'Unknown'}</p>
						</div>
					</div>
					<div class="flex-shrink-0">
						<FavoriteButton characterId={suggestion.id} size="sm" />
					</div>
				</li>
			{/each}
		</ul>
	{/if}
</div>
