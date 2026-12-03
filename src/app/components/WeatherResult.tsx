"use client";

import { useEffect, useState } from "react";
import { isWeatherData, type WeatherData } from "../types/weather";
import { useFavorites } from "./FavoritesProvider";

type WeatherState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: WeatherData };

const weatherDescriptions: Record<number, string> = {
  0: "Cielo despejado",
  1: "Mayormente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  56: "Llovizna engelante ligera",
  57: "Llovizna engelante intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia intensa",
  66: "Lluvia engelante ligera",
  67: "Lluvia engelante intensa",
  71: "Nevada ligera",
  73: "Nevada moderada",
  75: "Nevada intensa",
  77: "Granos de nieve",
  80: "Chubascos ligeros",
  81: "Chubascos moderados",
  82: "Chubascos intensos",
  85: "Chubascos de nieve ligeros",
  86: "Chubascos de nieve intensos",
  95: "Tormenta",
  96: "Tormenta con granizo ligero",
  99: "Tormenta con granizo intenso",
};

function getErrorMessage(payload: unknown) {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof payload.error === "string"
  ) {
    return payload.error;
  }

  return "No se pudo consultar el clima. Inténtalo de nuevo.";
}

export default function WeatherResult({ city }: { city: string }) {
  const { favorites, isLoaded, storageError, toggleFavorite } = useFavorites();
  const [weatherState, setWeatherState] = useState<WeatherState>({
    status: "loading",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setWeatherState({ status: "loading" });

      try {
        const response = await fetch(
          `/api/clima?ciudad=${encodeURIComponent(city)}`,
          { signal: controller.signal },
        );
        const payload: unknown = await response.json();

        if (!response.ok) {
          throw new Error(getErrorMessage(payload));
        }

        if (!isWeatherData(payload)) {
          throw new Error("La respuesta del clima no tiene el formato esperado.");
        }

        setWeatherState({ status: "success", data: payload });
      } catch (error) {
        if (controller.signal.aborted) return;

        const message =
          error instanceof SyntaxError
            ? "El servidor devolvió una respuesta inválida."
            : error instanceof Error
              ? error.message
              : "Ocurrió un error inesperado al consultar el clima.";

        setWeatherState({ status: "error", message });
      }
    }

    void loadWeather();

    return () => controller.abort();
  }, [city]);

  if (weatherState.status === "loading") {
    return (
      <div
        role="status"
        className="mt-8 rounded-2xl bg-sky-50 px-5 py-4 text-sky-900"
      >
        Consultando el clima actual...
      </div>
    );
  }

  if (weatherState.status === "error") {
    return (
      <div
        role="alert"
        className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-800"
      >
        <p className="font-semibold">No pudimos consultar el clima</p>
        <p className="mt-1 text-sm leading-6">{weatherState.message}</p>
      </div>
    );
  }

  const { location, current } = weatherState.data;
  const favoriteQuery = [location.name, location.country]
    .filter((part): part is string => Boolean(part))
    .join(", ");
  const favoriteCity = {
    name: location.name,
    query: favoriteQuery,
    region: location.region,
    country: location.country,
  };
  const isFavorite = favorites.some(
    (favorite) => favorite.query.toLowerCase() === favoriteQuery.toLowerCase(),
  );
  const locationDetails = [location.region, location.country]
    .filter((part): part is string => Boolean(part))
    .join(", ");

  return (
    <section
      aria-label={`Clima actual en ${location.name}`}
      className="mt-8 rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-5 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{location.name}</h2>
          {locationDetails && (
            <p className="mt-1 text-sm text-slate-600">{locationDetails}</p>
          )}
          <p className="mt-4 font-medium text-sky-800">
            {weatherDescriptions[current.weatherCode] ??
              "Condición no disponible"}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
          <p className="text-5xl font-bold tracking-tight text-slate-950">
            {Math.round(current.temperatureC)}°
            <span className="text-2xl text-slate-500">C</span>
          </p>
          <button
            type="button"
            aria-pressed={isFavorite}
            disabled={!isLoaded}
            onClick={() => toggleFavorite(favoriteCity)}
            className="min-h-10 rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-wait disabled:opacity-60"
          >
            {isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
          </button>
        </div>
      </div>

      {storageError && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {storageError}
        </p>
      )}

      <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-sky-100 pt-5 sm:grid-cols-4">
        <div>
          <dt className="text-xs font-medium text-slate-500">
            Sensación térmica
          </dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {Math.round(current.apparentTemperatureC)} °C
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Humedad</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {Math.round(current.humidityPercent)} %
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Precipitación</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {current.precipitationMm} mm
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Viento</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {Math.round(current.windSpeedKmh)} km/h
          </dd>
        </div>
      </dl>

      <p className="mt-5 text-xs text-slate-500">
        Hora local ({current.timezone}):{" "}
        {current.observedAt.replace("T", " ")}
      </p>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        Datos meteorológicos de{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline underline-offset-2 hover:text-sky-800"
        >
          Open-Meteo
        </a>
        , ubicaciones de{" "}
        <a
          href="https://www.geonames.org/"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline underline-offset-2 hover:text-sky-800"
        >
          GeoNames
        </a>
        . Temperaturas redondeadas para su visualización. Licencia{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
          className="font-medium underline underline-offset-2 hover:text-sky-800"
        >
          CC BY 4.0
        </a>
        .
      </p>
    </section>
  );
}
