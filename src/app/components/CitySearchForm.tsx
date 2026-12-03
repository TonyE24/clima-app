"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function CitySearchForm() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedCity = city.trim();
    if (!normalizedCity) {
      setError("Escribe el nombre de una ciudad para continuar.");
      return;
    }

    router.push(`/buscar?ciudad=${encodeURIComponent(normalizedCity)}`);
  }

  return (
    <form
      className="w-full max-w-xl"
      onSubmit={handleSubmit}
      noValidate
    >
      <label
        htmlFor="city"
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        ¿Qué ciudad quieres consultar?
      </label>
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5 focus-within:border-sky-500 focus-within:ring-4 focus-within:ring-sky-100 sm:flex-row">
        <input
          id="city"
          name="ciudad"
          type="text"
          autoComplete="address-level2"
          placeholder="Ingresa una ciudad"
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "city-error" : undefined}
          className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-base text-slate-900 outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="size-5"
          >
            <circle
              cx="10.8"
              cy="10.8"
              r="6.8"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="m16 16 4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          Buscar
        </button>
      </div>
      {error && (
        <p id="city-error" role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
