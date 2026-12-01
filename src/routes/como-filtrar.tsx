import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Download,
  FileText,
  Lightbulb,
  Monitor,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/como-filtrar")({
  head: () => ({
    meta: [
      { title: "Cómo encontrar recursos — Repositorio Digital del IDEAD" },
      {
        name: "description",
        content:
          "Guía ilustrada para buscar y filtrar Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas en el Repositorio Digital del IDEAD.",
      },
      { property: "og:title", content: "Cómo encontrar recursos — Repositorio Digital del IDEAD" },
      {
        property: "og:description",
        content:
          "Aprende a buscar recursos, elegir filtros y consultar fichas en el Repositorio Digital del IDEAD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FilterGuidePage,
});

function StudentIllustration() {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-labelledby="student-illustration-title"
      className="mx-auto h-auto w-full max-w-[34rem]"
    >
      <title id="student-illustration-title">Estudiante consultando el repositorio en su portátil</title>
      <path
        d="M75 186c-8-69 42-132 117-140 52-6 79 20 123 12 53-10 91-25 151 3 66 31 109 98 99 161-12 77-86 104-193 105-119 1-282-33-297-141Z"
        fill="#F8E9DF"
      />
      <circle cx="488" cy="93" r="31" fill="#F2D5CE" />
      <path d="M108 108c27-25 55-32 78-29" fill="none" stroke="#DDAFA4" strokeLinecap="round" strokeWidth="4" />
      <path d="m454 61 5 12 13 2-10 8 3 13-11-7-11 7 3-13-10-8 13-2 5-12Z" fill="#D9A94F" />
      <path d="M140 267V170" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="5" />
      <path d="M140 194c-26-13-38-33-32-53 24 6 39 22 39 44" fill="#9BAF8A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M141 219c24-14 34-32 28-50-22 8-34 24-34 42" fill="#C5CFAE" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M113 266h55l-7 14h-41l-7-14Z" fill="#D99B76" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M247 204c-28 3-42 23-39 49l8 24h202l10-65c2-13-9-24-22-25l-159 17Z" fill="#E5B49B" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M260 146c-3-34 17-62 51-65 33-3 56 19 58 51 3 34-17 58-48 61-32 3-58-15-61-47Z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M267 124c-2-29 17-51 43-53 26-2 44 14 49 37-14-10-23-20-26-32-12 15-31 25-66 28v20Z" fill="#402D2A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M274 137c9-7 18-9 27-6m25-2c7 0 13 3 17 8" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="3" />
      <circle cx="292" cy="144" r="2.8" fill="#6A1017" />
      <circle cx="335" cy="142" r="2.8" fill="#6A1017" />
      <path d="M304 160c8 7 17 7 24 0" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="3" />
      <path d="M251 187c-14 13-21 27-21 43m117-45c21 9 29 24 32 43" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="4" />
      <path d="M109 276h424v26H109z" fill="#D9A94F" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M156 302v23m329-23v23" stroke="#6A1017" strokeLinecap="round" strokeWidth="5" />
      <path d="M182 242h75v15h-75z" fill="#F2D5CE" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M188 226h66v16h-66z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M195 210h52v16h-52z" fill="#E7C77F" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M347 191h131v82H347z" fill="#FFF9F2" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="m332 273 161 0-19 15H350l-18-15Z" fill="#D7D1C8" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M376 219c13-14 32-14 45 0 13-14 32-14 45 0v28h-90v-28Z" fill="#F2D5CE" />
      <path d="M391 243h60" stroke="#9E1B26" strokeLinecap="round" strokeWidth="4" />
      <path d="M369 255h87" stroke="#D8B9A7" strokeLinecap="round" strokeWidth="3" />
      <path d="M369 255c-14-13-26-18-39-15-9 3-14 11-10 17 5 8 18 7 30 9m112-11c14-9 28-10 37-3 7 5 6 13-1 17-8 5-19 1-29-2" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M522 266v-53m0 14c-19-4-30-15-31-31 18 1 30 10 34 25m-3 26c17-11 26-25 22-41-17 7-25 19-25 34" fill="#9BAF8A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M501 266h44l-5 12h-34l-5-12Z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
    </svg>
  );
}

function FilterGuidePage() {
  return (
    <div
      className="min-h-full bg-[#FAF6F0] px-4 py-8 sm:px-6 sm:py-12"
      style={{
        backgroundImage: "radial-gradient(rgba(106, 16, 23, 0.06) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <article className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-[#E8D8CF] bg-[#FFFCF8] shadow-[0_24px_70px_rgba(106,16,23,0.10)]">
        <div
          aria-hidden="true"
          className="h-1.5 bg-gradient-to-r from-[#F2D5CE] via-[#9E1B26] to-[#F2D5CE]"
        />
        <div className="px-5 pb-8 pt-9 sm:px-10 sm:pb-12 sm:pt-12">
          <header className="text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F2D5CE] bg-[#FBF0E9] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#9E1B26]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9E1B26]" />
              Una guía para explorar
            </p>
            <h1 className="mx-auto mt-5 max-w-xl font-serif text-3xl leading-tight text-[#6A1017] sm:text-4xl">
              Guía paso a paso: ¿Cómo encontrar lo que buscas?
            </h1>
            <p className="mt-3 font-serif text-lg italic text-[#9E1B26] sm:text-xl">
              Aprende a navegar el Repositorio IDEAD
            </p>
            <div className="mx-auto mt-3 h-px w-16 bg-[#D9A99A]" />
          </header>

          <div className="relative mx-auto mt-5 max-w-lg sm:mt-7">
            <div
              aria-hidden="true"
              className="absolute -left-2 top-1/3 h-12 w-12 rounded-full bg-[#F2D5CE]/60 blur-xl sm:-left-5"
            />
            <StudentIllustration />
          </div>

          <div className="relative mt-3 sm:mt-5">
            <div
              aria-hidden="true"
              className="absolute bottom-10 left-[1.2rem] top-8 border-l-2 border-dotted border-[#D9A99A]"
            />
            <ol className="relative space-y-4 sm:space-y-5">
              <li className="relative pl-12 sm:pl-14">
                <StepNumber number="1" />
                <section className="rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] sm:p-5">
                  <StepHeading
                    icon={<Search className="h-4 w-4" />}
                    label="PASO 1"
                    title="Explora o busca"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Escribe un título, tema, autor o palabra clave en el buscador principal.
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-4 flex min-w-0 items-center gap-2 rounded-xl border border-[#E6D8CF] bg-[#FBF8F3] px-3 py-2.5 text-xs text-[#8B7B73] sm:text-sm"
                  >
                    <Search className="h-4 w-4 shrink-0 text-[#9E1B26]" />
                    <span className="min-w-0 flex-1 truncate">
                      Título, tema, autor o palabra clave
                    </span>
                    <span className="rounded-lg bg-[#9E1B26] px-2.5 py-1.5 font-semibold text-white">
                      Buscar
                    </span>
                  </div>
                </section>
              </li>

              <li className="relative pl-12 sm:pl-14">
                <StepNumber number="2" />
                <section className="rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] sm:p-5">
                  <StepHeading
                    icon={<BookOpen className="h-4 w-4" />}
                    label="PASO 2"
                    title="Define el tipo de recurso"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Elige qué quieres consultar. El catálogo habilitará los filtros especiales para
                    ese tipo de recurso.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-2xl border border-[#F0D8CF] bg-[#FBF2EC] p-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9E1B26] shadow-sm">
                        <Monitor className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-base text-[#6A1017]">
                          Objetos Virtuales (OVA)
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#76645B]">
                          Recursos digitales para aprender y explorar.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-2xl border border-[#E9DFD1] bg-[#F8F5EC] p-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9E1B26] shadow-sm">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-base text-[#6A1017]">
                          Prácticas Pedagógicas
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#76645B]">
                          Experiencias y trabajos de formación.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </li>

              <li className="relative pl-12 sm:pl-14">
                <StepNumber number="3" />
                <section className="rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] sm:p-5">
                  <StepHeading
                    icon={<SlidersHorizontal className="h-4 w-4" />}
                    label="PASO 3"
                    title="Combina filtros clave"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Afina la búsqueda con los campos que mejor describen el recurso.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <FilterNote
                      label="Para OVA"
                      description="Área de conocimiento"
                      detail="Dewey 000–900"
                      icon={<Monitor className="h-4 w-4" />}
                    />
                    <FilterNote
                      label="Para Prácticas"
                      description="CAT (Centros de Atención)"
                      detail="Programa de formación"
                      icon={<Users className="h-4 w-4" />}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[#EADDD2] bg-[#FBF8F3] px-3 py-3">
                    <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#9E1B26]">
                      Comunes
                    </span>
                    <FilterChip icon={<FileText className="h-3.5 w-3.5" />} label="Formato" />
                    <FilterChip icon={<CalendarDays className="h-3.5 w-3.5" />} label="Año" />
                  </div>
                </section>
              </li>

              <li className="relative pl-12 sm:pl-14">
                <StepNumber number="4" />
                <section className="rounded-[1.5rem] border border-[#E9C9BE] bg-[#F9EAE2] p-4 shadow-[0_5px_18px_rgba(106,16,23,0.05)] sm:p-5">
                  <StepHeading
                    icon={<Download className="h-4 w-4" />}
                    label="PASO 4"
                    title="¡Listo para consultar!"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Visualiza la ficha para conocer cada recurso o descárgalo para revisarlo con
                    calma.
                  </p>
                  <Link
                    to="/catalogo"
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#9E1B26] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#6A1017] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9EAE2]"
                  >
                    Explorar el catálogo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </section>
              </li>
            </ol>
          </div>

          <aside className="ml-12 mt-5 flex items-start gap-3 rounded-2xl border border-[#E8D8CF] bg-[#FFF9F1] p-4 sm:ml-14 sm:p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2D5CE] text-[#6A1017]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="pt-1 text-sm leading-relaxed text-[#594A45]">
              <span className="font-bold text-[#6A1017]">¿Sin resultados?</span> Quita un filtro o
              dale a «Limpiar filtros» para volver a empezar.
            </p>
          </aside>

          <footer className="mt-8 flex items-center justify-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#A48679]">
            <span className="h-px w-8 bg-[#D9A99A]" />
            Repositorio Digital · IDEAD
            <span className="h-px w-8 bg-[#D9A99A]" />
          </footer>
        </div>
      </article>
    </div>
  );
}

function StepNumber({ number }: { number: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#FFFCF8] bg-[#9E1B26] font-serif text-lg font-bold text-white shadow-[0_0_0_1px_#D9A99A]"
    >
      {number}
    </span>
  );
}

function StepHeading({
  icon,
  label,
  title,
}: {
  icon: ReactNode;
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-[0.65rem] font-bold tracking-[0.18em] text-[#9E1B26]">{label}</p>
        <h2 className="mt-1 font-serif text-xl leading-tight text-[#6A1017] sm:text-2xl">{title}</h2>
      </div>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F0D8CF] bg-[#FBF2EC] text-[#9E1B26]"
      >
        {icon}
      </span>
    </div>
  );
}

function FilterNote({
  label,
  description,
  detail,
  icon,
}: {
  label: string;
  description: string;
  detail: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-[#EADDD2] bg-[#FBF8F3] p-3.5">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F2D5CE] text-[#6A1017]"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#9E1B26]">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-[#6A1017]">{description}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#76645B]">{detail}</p>
      </div>
    </div>
  );
}

function FilterChip({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D8CF] bg-white px-3 py-1.5 text-xs font-semibold text-[#6A1017]">
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
}
