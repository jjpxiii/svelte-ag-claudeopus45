<script lang="ts">
	interface Props {
		size?: 'sm' | 'md' | 'lg';
	}

	let { size = 'md' }: Props = $props();

	const sizes = {
		sm: 'h-8 w-8',
		md: 'h-12 w-12',
		lg: 'h-20 w-20'
	};
</script>

<a href="/" class="inline-flex items-center gap-2">
	<svg
		class="{sizes[size]} text-yellow-400"
		viewBox="0 0 100 100"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<!-- Donut shape - Simpsons style -->
		<circle cx="50" cy="50" r="45" fill="currentColor" stroke="#000" stroke-width="3" />
		<circle cx="50" cy="50" r="18" fill="#1a1a2e" stroke="#000" stroke-width="2" />

		<!-- Pink frosting -->
		<path
			d="M50 8 C75 8 92 25 92 50 C92 55 91 60 89 65 C85 55 75 48 50 48 C25 48 15 55 11 65 C9 60 8 55 8 50 C8 25 25 8 50 8"
			fill="#FF69B4"
			stroke="#000"
			stroke-width="2"
		/>

		<!-- Sprinkles -->
		<rect x="25" y="20" width="8" height="3" rx="1" fill="#FF6B6B" transform="rotate(-20 25 20)" />
		<rect x="45" y="15" width="8" height="3" rx="1" fill="#4ECDC4" transform="rotate(15 45 15)" />
		<rect x="65" y="22" width="8" height="3" rx="1" fill="#FFE66D" transform="rotate(-10 65 22)" />
		<rect x="75" y="35" width="8" height="3" rx="1" fill="#95E1D3" transform="rotate(25 75 35)" />
		<rect x="20" y="38" width="8" height="3" rx="1" fill="#F38181" transform="rotate(-30 20 38)" />
		<rect x="55" y="28" width="8" height="3" rx="1" fill="#AA96DA" transform="rotate(5 55 28)" />
	</svg>

	{#if size !== 'sm'}
		<span
			class="font-bold text-yellow-400 {size === 'lg'
				? 'text-2xl'
				: 'text-xl'} hidden sm:inline-block"
		>
			Springfield<span class="text-pink-400">DB</span>
		</span>
	{/if}
</a>
