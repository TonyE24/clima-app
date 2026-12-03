import Link from "next/link";
import { Suspense } from "react";

type SearchPageProps = {
  searchParams: Promise<{ ciudad?: string | string[] }>;
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f9fc] px-5 py-12 text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[28rem] rounded-full bg-sky-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 -z-10 size-[28rem] rounded-full bg-teal-100/70 blur-3xl"
      />

      <section className="w-full max-w-2xl rounded-3xl border border-white/80 bg-white/85 p-7 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          <span aria-hidden="true">←</span>
          Volver al inicio
        </Link>
        <Suspense
          fallback={
            <div className="mt-10" role="status">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
                Clima Claro
              </p>
              <p className="mt-3 text-lg font-semibold text-slate-800">
                Preparando tu búsqueda...
              </p>
            </div>
          }
        >
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}

async function SearchContent({ searchParams }: SearchPageProps) {
  const { ciudad } = await searchParams;
  const city = typeof ciudad === "string" ? ciudad.trim() : "";

  return (
    <div className="mt-10">
      {city ? (
        <>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">
            Búsqueda de ciudad
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {city}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            La búsqueda está lista. La información del clima estará disponible
            cuando conectemos una fuente meteorológica.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
            Clima Claro
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Aún no has elegido una ciudad
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Regresa al inicio y escribe el nombre de la ciudad que quieres
            consultar.
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Buscar una ciudad
          </Link>
        </>
      )}
    </div>
  );
}
