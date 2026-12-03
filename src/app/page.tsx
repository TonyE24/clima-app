import Link from "next/link";
import CitySearchForm from "./components/CitySearchForm";

const navigationLinks = [
  { label: "Inicio", href: "/" },
  { label: "Buscar", href: "/buscar" },
  { label: "Favoritos", href: "/favoritos" },
  { label: "Acerca de", href: "/acerca-de" },
];

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-teal-100/70 blur-3xl"
      />

      <header className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between md:py-8">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          aria-label="Clima Claro, inicio"
        >
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-2xl bg-sky-600 text-xl text-white shadow-lg shadow-sky-600/20"
          >
            ☀
          </span>
          <span className="text-xl font-bold tracking-tight">Clima Claro</span>
        </Link>

        <nav aria-label="Navegación principal">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-md py-2 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 ${
                    link.href === "/"
                      ? "text-sky-700"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="mx-auto grid min-h-[calc(100vh-7rem)] w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:pb-24 md:pt-4">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/80 px-4 py-2 text-sm font-semibold text-sky-800 shadow-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-teal-500" />
            Tu día, más claro
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            El clima de tu ciudad,{" "}
            <span className="text-sky-700">a un paso.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Escribe el nombre de una ciudad para comenzar. Te ayudaremos a
            consultar su información meteorológica en un solo lugar.
          </p>

          <div className="mt-9">
            <CitySearchForm />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Por ejemplo: Ciudad de México, Madrid o Tokio
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
        >
          <div className="absolute inset-5 rounded-full border border-sky-200/70" />
          <div className="absolute inset-14 rounded-full border border-sky-200/60" />
          <div className="absolute inset-24 rounded-full border border-sky-200/50" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/90 via-sky-100/70 to-teal-100/80 shadow-2xl shadow-sky-900/10" />
          <div className="relative flex size-40 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-teal-500 text-7xl text-white shadow-xl shadow-sky-700/25 sm:size-48">
            ☀
          </div>
          <div className="absolute right-8 top-12 size-5 rounded-full bg-white shadow-lg sm:right-12 sm:top-16" />
          <div className="absolute bottom-12 left-8 size-3 rounded-full bg-teal-400 shadow-md sm:bottom-16 sm:left-12" />
        </div>
      </section>
    </main>
  );
}
