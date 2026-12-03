import type { Metadata } from "next";
import Link from "next/link";
import FavoritesList from "../components/FavoritesList";

export const metadata: Metadata = {
  title: "Favoritos | Clima Claro",
  description: "Consulta las ciudades que guardaste en Clima Claro.",
};

export default function FavoritesPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f7f9fc] px-5 py-12 text-slate-900 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[28rem] rounded-full bg-sky-200/50 blur-3xl"
      />
      <section className="mx-auto w-full max-w-3xl rounded-3xl border border-white/80 bg-white/85 p-7 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          <span aria-hidden="true">←</span>
          Volver al inicio
        </Link>
        <header className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Clima Claro
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Tus ciudades favoritas
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Accede rápidamente al clima de las ciudades que guardaste.
          </p>
        </header>
        <FavoritesList />
      </section>
    </main>
  );
}
