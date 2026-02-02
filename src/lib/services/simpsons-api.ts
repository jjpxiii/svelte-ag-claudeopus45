import type { Character, CharactersResponse } from "$lib/types/character";

const API_BASE = "https://thesimpsonsapi.com/api";
const IMAGE_BASE = "https://cdn.thesimpsonsapi.com/500";

let cachedCharacters: Character[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function getImageUrl(portraitPath: string): string {
  return `${IMAGE_BASE}${portraitPath}`;
}

export async function fetchCharacters(page: number = 1): Promise<CharactersResponse> {
  const response = await fetch(`${API_BASE}/characters?page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchCharacterById(id: number): Promise<Character> {
  const response = await fetch(`${API_BASE}/characters/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch character ${id}: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchAllCharacters(): Promise<Character[]> {
  const now = Date.now();
  if (cachedCharacters && now - cacheTimestamp < CACHE_DURATION) {
    return cachedCharacters;
  }

  const allCharacters: Character[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetchCharacters(page);
    allCharacters.push(...response.results);
    hasMore = response.next !== null;
    page++;

    // Safety limit to prevent infinite loops
    if (page > 100) break;
  }

  cachedCharacters = allCharacters;
  cacheTimestamp = now;
  return allCharacters;
}

export async function getRandomCharacter(): Promise<Character> {
  // 1. Fetch first page to get total pages
  const firstPage = await fetchCharacters(1);
  const totalPages = firstPage.pages;

  // 2. Pick a random page
  const randomPage = Math.floor(Math.random() * totalPages) + 1;

  // 3. If it's not page 1, fetch that page
  let characters: Character[] = firstPage.results;
  if (randomPage !== 1) {
    const response = await fetchCharacters(randomPage);
    characters = response.results;
  }

  // 4. Pick random character from that page
  const randomIndex = Math.floor(Math.random() * characters.length);
  return characters[randomIndex];
}

export async function fetchCharactersByIds(ids: number[]): Promise<Character[]> {
  if (ids.length === 0) return [];

  const promises = ids.map((id) =>
    fetchCharacterById(id).catch((err) => {
      console.error(`Failed to fetch character ${id}:`, err);
      return null;
    }),
  );

  const results = await Promise.all(promises);
  return results.filter((char): char is Character => char !== null);
}

export async function searchCharacters(query: string): Promise<Character[]> {
  if (!query.trim()) {
    return [];
  }

  const characters = await fetchAllCharacters();
  const lowerQuery = query.toLowerCase();
  return characters.filter((char) => char.name.toLowerCase().includes(lowerQuery));
}

export function clearCache(): void {
  cachedCharacters = null;
  cacheTimestamp = 0;
}
