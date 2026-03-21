import { create } from 'zustand';

interface FavoritesState {
  favorites: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: new Set(),
  isFavorite: (id) => get().favorites.has(id),
  toggleFavorite: (id) => {
    set((state) => {
      const next = new Set(state.favorites);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { favorites: next };
    });
  },
}));