const STORAGE_KEY = "springfielddb-favorites";

class FavoritesStore {
  favorites = $state<Set<number>>(new Set());

  constructor() {
    // Load favorites from localStorage on initialization
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const ids = JSON.parse(stored) as number[];
          this.favorites = new Set(ids);
        } catch (e) {
          console.error("Failed to load favorites:", e);
        }
      }
    }
  }

  toggleFavorite(id: number) {
    const newFavorites = new Set(this.favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    this.favorites = newFavorites;
    this.save();
  }

  isFavorite(id: number): boolean {
    return this.favorites.has(id);
  }

  getFavorites(): number[] {
    return Array.from(this.favorites);
  }

  private save() {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.getFavorites()));
    }
  }
}

// Export singleton instance
export const favoritesStore = new FavoritesStore();
