import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  fetchCharacters,
  fetchCharacterById,
  fetchAllCharacters,
  getRandomCharacter,
  searchCharacters,
  getImageUrl,
  clearCache,
} from "$lib/services/simpsons-api";
import type { Character, CharactersResponse } from "$lib/types/character";

const mockCharacter: Character = {
  id: 1,
  age: 39,
  birthdate: "1956-05-12",
  gender: "Male",
  name: "Homer Simpson",
  occupation: "Safety Inspector",
  portrait_path: "/character/1.webp",
  phrases: ["Doh!", "Woo-hoo!"],
  status: "Alive",
};

const mockCharacter2: Character = {
  id: 3,
  age: 10,
  birthdate: "1980-02-23",
  gender: "Male",
  name: "Bart Simpson",
  occupation: "Student",
  portrait_path: "/character/3.webp",
  phrases: ["Eat my shorts!"],
  status: "Alive",
};

const mockResponse: CharactersResponse = {
  count: 2,
  next: null,
  prev: null,
  pages: 1,
  results: [mockCharacter, mockCharacter2],
};

describe("simpsons-api", () => {
  beforeEach(() => {
    clearCache();
    vi.resetAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("getImageUrl", () => {
    it("should return full image URL", () => {
      const url = getImageUrl("/character/1.webp");
      expect(url).toBe("https://cdn.thesimpsonsapi.com/500/character/1.webp");
    });
  });

  describe("fetchCharacters", () => {
    it("should fetch characters from API", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await fetchCharacters(1);

      expect(fetch).toHaveBeenCalledWith("https://thesimpsonsapi.com/api/characters?page=1");
      expect(result).toEqual(mockResponse);
    });

    it("should throw error on failed request", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found",
      });

      await expect(fetchCharacters(1)).rejects.toThrow("Failed to fetch characters: Not Found");
    });
  });

  describe("fetchCharacterById", () => {
    it("should fetch single character by id", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockCharacter),
      });

      const result = await fetchCharacterById(1);

      expect(fetch).toHaveBeenCalledWith("https://thesimpsonsapi.com/api/characters/1");
      expect(result).toEqual(mockCharacter);
    });

    it("should throw error for invalid id", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found",
      });

      await expect(fetchCharacterById(999)).rejects.toThrow(
        "Failed to fetch character 999: Not Found",
      );
    });
  });

  describe("fetchAllCharacters", () => {
    it("should fetch all characters with pagination", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await fetchAllCharacters();

      expect(result).toHaveLength(2);
      expect(result[0].name).toBe("Homer Simpson");
    });

    it("should use cache on subsequent calls", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      await fetchAllCharacters();
      await fetchAllCharacters();

      // Should only call fetch once due to caching
      expect(fetch).toHaveBeenCalledTimes(1);
    });
  });

  describe("getRandomCharacter", () => {
    it("should return a random character", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const result = await getRandomCharacter();

      expect(["Homer Simpson", "Bart Simpson"]).toContain(result.name);
    });
  });

  describe("searchCharacters", () => {
    it("should filter characters by name", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const results = await searchCharacters("bart");

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe("Bart Simpson");
    });

    it("should return empty array for empty query", async () => {
      const results = await searchCharacters("");
      expect(results).toEqual([]);
    });

    it("should be case insensitive", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });

      const results = await searchCharacters("HOMER");

      expect(results).toHaveLength(1);
      expect(results[0].name).toBe("Homer Simpson");
    });
  });
});
