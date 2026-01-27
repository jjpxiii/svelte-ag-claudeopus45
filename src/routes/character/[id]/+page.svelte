<script lang="ts">
	import CharacterDetail from '$lib/components/CharacterDetail.svelte';
	import type { Character } from '$lib/types/character';

	interface Props {
		data: {
			character: Character;
		};
	}

	let { data }: Props = $props();
</script>

<svelte:head>
	<title>{data.character.name} - SpringfieldDB</title>
	<meta name="description" content="Learn about {data.character.name} from The Simpsons" />
</svelte:head>

<CharacterDetail character={data.character} />
