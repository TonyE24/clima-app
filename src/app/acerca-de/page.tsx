import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acerca de | Clima Claro",
  description: "Conoce cómo funciona Clima Claro y de dónde provienen sus datos.",
};

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f7f9fc] px-5 py-12 text-slate-900 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 -z-10 size-[28rem] rounded-full bg-teal-100/70 blur-3xl"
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
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
            Clima Claro
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            El clima, explicado con claridad
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Clima Claro es una aplicación educativa para consultar las
            condiciones meteorológicas actuales de distintas ciudades.
          </p>
        </header>

        <div className="mt-9 space-y-6 border-t border-slate-100 pt-7">
          <section>
            <h2 className="text-lg font-semibold text-slate-900">
              Cómo funciona
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              La aplicación busca la ubicación de una ciudad y solicita sus
              condiciones actuales a un servicio meteorológico externo. Las
              ciudades favoritas se guardan localmente en el navegador.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">
              Fuentes de información
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              Los datos meteorológicos se obtienen de{" "}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-900"
              >
                Open-Meteo
              </a>{" "}
              y la búsqueda de ubicaciones utiliza{" "}
              <a
                href="https://www.geonames.org/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-900"
              >
                GeoNames
              </a>
              . Los datos se ofrecen bajo la licencia{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-900"
              >
                Creative Commons Atribución 4.0
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-900">
              Tecnologías
            </h2>
            <p className="mt-2 leading-7 text-slate-600">
              Construida con Next.js, React, TypeScript y Tailwind CSS.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
