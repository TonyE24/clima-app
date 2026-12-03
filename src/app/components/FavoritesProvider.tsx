"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type FavoriteCity = {
  name: string;
  query: string;
  region: string | null;
  country: string | null;
};

type FavoritesSnapshot = {
  favorites: FavoriteCity[];
  isLoaded: boolean;
  storageError: string | null;
};

type FavoritesContextValue = FavoritesSnapshot & {
  toggleFavorite: (city: FavoriteCity) => void;
};

const STORAGE_KEY = "clima-claro:ciudades-favoritas";
const initialSnapshot: FavoritesSnapshot = {
  favorites: [],
  isLoaded: false,
  storageError: null,
};
const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const listeners = new Set<() => void>();

let snapshot = initialSnapshot;
let hasLoadedStorage = false;
let storageListenerAttached = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isFavoriteCity(value: unknown): value is FavoriteCity {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.query === "string" &&
    value.query.trim().length > 0 &&
    (typeof value.region === "string" || value.region === null) &&
    (typeof value.country === "string" || value.country === null)
  );
}

function normalizeQuery(query: string) {
  return query.trim().toLowerCase();
}

function readFavorites(): FavoritesSnapshot {
  try {
    const savedFavorites = window.localStorage.getItem(STORAGE_KEY);
    if (!savedFavorites) {
      return { favorites: [], isLoaded: true, storageError: null };
    }

    const parsed: unknown = JSON.parse(savedFavorites);
    if (!Array.isArray(parsed)) {
      throw new TypeError("Los favoritos guardados no tienen el formato esperado.");
    }

    const validFavorites = parsed.filter(isFavoriteCity);
    const seen = new Set<string>();
    const favorites = validFavorites.filter((favorite) => {
      const key = normalizeQuery(favorite.query);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (favorites.length !== parsed.length) {
      console.error("Se omitieron favoritos guardados con datos inválidos.");
      return {
        favorites,
        isLoaded: true,
        storageError: "Algunos favoritos guardados tenían datos inválidos.",
      };
    }

    return { favorites, isLoaded: true, storageError: null };
  } catch (error) {
    console.error("No se pudieron leer los favoritos guardados:", error);
    return {
      favorites: [],
      isLoaded: true,
      storageError: "No se pudieron leer los favoritos guardados en este navegador.",
    };
  }
}

function notifySubscribers() {
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return;

  snapshot = readFavorites();
  hasLoadedStorage = true;
  notifySubscribers();
}

function subscribe(listener: () => void) {
  if (typeof window !== "undefined" && !hasLoadedStorage) {
    snapshot = readFavorites();
    hasLoadedStorage = true;
  }

  listeners.add(listener);

  if (typeof window !== "undefined" && !storageListenerAttached) {
    window.addEventListener("storage", handleStorage);
    storageListenerAttached = true;
  }

  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return initialSnapshot;
}

function toggleFavorite(city: FavoriteCity) {
  const cityKey = normalizeQuery(city.query);
  const favorites = snapshot.favorites.some(
    (favorite) => normalizeQuery(favorite.query) === cityKey,
  )
    ? snapshot.favorites.filter(
        (favorite) => normalizeQuery(favorite.query) !== cityKey,
      )
    : [...snapshot.favorites, city];

  let storageError: string | null = null;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error("No se pudieron guardar los favoritos:", error);
    storageError =
      "No se pudieron guardar los cambios de favoritos en este navegador.";
  }

  snapshot = { favorites, isLoaded: true, storageError };
  hasLoadedStorage = true;
  notifySubscribers();
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <FavoritesContext.Provider value={{ ...state, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites debe usarse dentro de FavoritesProvider.");
  }
  return context;
}
