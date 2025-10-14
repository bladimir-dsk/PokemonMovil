import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";   
import { persist, createJSONStorage } from "zustand/middleware";

interface FavoriteStore {
    favorites: string[];
    toggleFavorite: (name: string) => void;
    isFavorite: (name: string) => boolean;
}

export const useFavoritesStore = create<FavoriteStore>()(
    persist(
      (set, get) => ({
        favorites: [],
        toggleFavorite: (name) => {
          const current = get().favorites;
          const updated = current.includes(name)
            ? current.filter((f) => f !== name)
            : [...current, name];
          set({ favorites: updated });
        },
        isFavorite: (name) => get().favorites.includes(name),
      }),
      { name: 'favorites-storage', storage: createJSONStorage(() => AsyncStorage) }
    )
  );