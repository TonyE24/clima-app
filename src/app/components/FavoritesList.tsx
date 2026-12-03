"use client";

import Link from "next/link";
import { useFavorites } from "./FavoritesProvider";

export default function FavoritesList() {
  const { favorites, isLoaded, storageError, toggleFavorite } = useFavorites();

  if (!isLoaded) {
    return (
      <p role="status" className="mt-8 rounded-2xl bg-sky-50 px-5 py-4 text-sky-900">
        Cargando tus favoritos...
      </p>
    );
  }

  return (
    <div className="mt-8">
      {storageError && (
        <p
          role="alert"
          className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
        >
          {storageError}
        </p>
      )}

      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/70 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Todavía no tienes ciudades favoritas
          </h2>
          <p className="mt-2 leading-7 text-slate-600">
            Busca una ciudad y guárdala para encontrarla aquí la próxima vez.
            Tus favoritos se almacenan en este navegador.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Buscar una ciudad
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {favorites.map((favorite) => (
            <li
              key={favorite.query}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <Link
                href={`/buscar?ciudad=${encodeURIComponent(favorite.query)}`}
                className="min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
              >
                <span className="block truncate font-semibold text-slate-900">
                  {favorite.name}
                </span>
                {(favorite.region || favorite.country) && (
                  <span className="mt-1 block text-sm text-slate-500">
                    {[favorite.region, favorite.country]
                      .filter((part): part is string => Boolean(part))
                      .join(", ")}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => toggleFavorite(favorite)}
                className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
