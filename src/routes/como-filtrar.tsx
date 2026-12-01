import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/como-filtrar")({
  head: () => ({
    meta: [
      { title: "Cómo filtrar — Repositorio Digital del IDEAD" },
      {
        name: "description",
        content:
          "Aprende a buscar y combinar filtros por tipo, área de conocimiento, CAT, programa, formato y año en el Repositorio Digital del IDEAD.",
      },
      { property: "og:title", content: "Cómo filtrar — Repositorio Digital del IDEAD" },
      {
        property: "og:description",
        content:
          "Guía para buscar y combinar filtros en el catálogo de OVA y Prácticas Pedagógicas del IDEAD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FilterGuidePage,
});

const steps = [
  {
    title: "Busca",
    description:
      "Escribe un título, una autoría, una palabra clave o un término de la descripción y pulsa el botón de búsqueda.",
  },
  {
    title: "Combina",
    description:
      "Selecciona uno o varios filtros. El catálogo muestra únicamente los recursos que cumplen todas las condiciones activas.",
  },
  {
    title: "Ajusta",
    description:
      "Quita una condición desde su chip o usa «Limpiar filtros» para volver a ver todo el catálogo.",
  },
];

const filters = [
  {
    name: "Tipo de contenido",
    description: "Permite ver todos los recursos, solo OVA o solo Prácticas pedagógicas.",
  },
  {
    name: "Área de conocimiento",
    description: "Clasifica los OVA según las diez clases principales de Dewey, de 000 a 900.",
  },
  {
    name: "CAT",
    description: "Filtra las Prácticas pedagógicas por el Centro de Atención Tutorial.",
  },
  {
    name: "Programa de pregrado",
    description: "Limita las Prácticas pedagógicas a un programa de formación del IDEAD.",
  },
  {
    name: "Formato",
    description: "Distingue los recursos disponibles como HTML, PDF o Enlace web.",
  },
  {
    name: "Año",
    description: "Muestra los recursos publicados en el año seleccionado.",
  },
];

function FilterGuidePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="border-b border-border pb-7">
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          Cómo funcionan los filtros
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Los filtros del catálogo son combinables: puedes empezar por una búsqueda y luego precisar
          los resultados según el tipo de recurso y sus metadatos.
        </p>
        <Link
          to="/catalogo"
          search={{}}
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark"
        >
          Abrir catálogo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </header>

      <section aria-labelledby="filter-steps" className="py-8">
        <h2 id="filter-steps" className="font-display text-xl font-bold text-foreground">
          Consulta en tres pasos
        </h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-lg border border-border bg-surface-subtle p-5">
              <span className="text-xs font-bold uppercase tracking-wide text-primary">
                Paso {index + 1}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="available-filters" className="border-t border-border py-8">
        <h2 id="available-filters" className="font-display text-xl font-bold text-foreground">
          Filtros disponibles
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Al elegir OVA se habilita el área de conocimiento; al elegir Práctica pedagógica se
          habilitan CAT y programa de pregrado. Formato y año se pueden usar con ambos tipos.
        </p>
        <dl className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
          {filters.map((filter) => (
            <div key={filter.name} className="grid gap-1.5 p-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-5 sm:p-5">
              <dt className="text-sm font-bold text-foreground">{filter.name}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{filter.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="rounded-lg border border-accent-soft bg-accent p-5">
        <h2 className="font-display text-base font-bold text-primary-dark">Si no hay resultados</h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground">
          Quita uno de los chips activos o restablece los filtros. Cada condición adicional reduce
          el número de coincidencias.
        </p>
      </aside>
    </div>
  );
}
