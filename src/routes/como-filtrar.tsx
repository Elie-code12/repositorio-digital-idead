import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, RotateCcw, Search, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";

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
    title: "Elige el punto de partida",
    description: "Comienza por un término de búsqueda o por el tipo de recurso.",
  },
  {
    title: "Activa filtros según el recurso",
    description: "Combina los campos disponibles para OVA o Práctica pedagógica.",
  },
  {
    title: "Ajusta con chips en tiempo real",
    description: "Retira condiciones puntuales y observa cómo cambia el resultado.",
  },
];

const searchExamples = [
  {
    title: "Investigación — Objeto Virtual de Aprendizaje",
    author: "Ever Tique Giron",
    type: "OVA",
  },
  {
    title: "Informe Final de Práctica Pedagógica: Didáctica en Edad Preescolar",
    author: "Hernan Perez Rodriguez",
    type: "Práctica pedagógica",
  },
];

const exampleChips = ["OVA", "HTML", "2026"];

function normalizeText(value: string) {
  return value
    .trim()
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function highlightMatch(text: string, query: string) {
  const normalizedQuery = normalizeText(query);
  const index = normalizeText(text).indexOf(normalizedQuery);
  if (!normalizedQuery || index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded bg-accent px-0.5 font-semibold text-primary-dark">
        {text.slice(index, index + normalizedQuery.length)}
      </mark>
      {text.slice(index + normalizedQuery.length)}
    </>
  );
}

function FilterGuidePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [resourceType, setResourceType] = useState<"OVA" | "Práctica pedagógica">("OVA");
  const [activeChips, setActiveChips] = useState(exampleChips);

  const normalizedQuery = normalizeText(searchQuery);
  const matchingExamples = normalizedQuery
    ? searchExamples.filter((example) =>
        normalizeText(`${example.title} ${example.author} ${example.type}`).includes(
          normalizedQuery,
        ),
      )
    : [];
  const resultCount = Math.max(0, 18 - activeChips.length * 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Guía interactiva</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Cómo filtrar el catálogo
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Explora cada paso y prueba cómo una búsqueda, los filtros y sus chips afinan los recursos
          que encuentras.
        </p>
      </header>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(16rem,0.85fr)_minmax(0,1.55fr)] lg:gap-12">
        <nav aria-label="Pasos para filtrar el catálogo">
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-10 left-7 top-10 w-px bg-border">
              <div
                className="h-full origin-top bg-primary transition-transform duration-500 ease-out"
                style={{ transform: `scaleY(${activeStep / (steps.length - 1)})` }}
              />
            </div>
            <ol className="relative space-y-2">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                const isComplete = index < activeStep;

                return (
                  <li key={step.title} className="relative">
                    <button
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      onClick={() => setActiveStep(index)}
                      className={`group flex min-h-20 w-full min-w-0 items-center gap-4 rounded-xl px-2 text-left transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-card shadow-sm ring-1 ring-border"
                          : "hover:bg-surface-subtle"
                      }`}
                    >
                      <span
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${
                          isActive
                            ? "scale-105 border-primary bg-primary text-primary-foreground shadow-sm"
                            : isComplete
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-muted-foreground group-hover:border-accent-strong"
                        }`}
                      >
                        {isComplete ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <span className="min-w-0 py-3">
                        <span className="block font-display text-sm font-bold leading-snug text-foreground sm:text-base">
                          {step.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {step.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>

        <section
          key={activeStep}
          aria-live="polite"
          className="min-w-0 animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-border bg-card p-4 shadow-sm duration-300 motion-reduce:animate-none sm:p-6 lg:p-8"
        >
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-border pb-5">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                Paso {activeStep + 1} de {steps.length}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {activeStep === 0
                  ? "Empieza con una búsqueda"
                  : activeStep === 1
                    ? "Elige filtros relevantes"
                    : "Refina sin empezar de nuevo"}
              </h2>
            </div>
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-dark sm:flex">
              {activeStep === 0 ? (
                <Search className="h-5 w-5" aria-hidden="true" />
              ) : activeStep === 1 ? (
                <span className="font-display text-sm font-bold">02</span>
              ) : (
                <span className="font-display text-sm font-bold">03</span>
              )}
            </span>
          </div>

          {activeStep === 0 && (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="guide-search"
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Prueba un término de búsqueda
                </label>
                <div className="flex min-w-0 items-center gap-2 rounded-xl border border-border bg-background p-2 transition-shadow focus-within:ring-2 focus-within:ring-primary/20">
                  <Search className="ml-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <input
                    id="guide-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Título, autoría o palabra clave"
                    className="min-h-9 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">Prueba:</span>
                  {["Investigación", "Didáctica"].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="rounded-full border border-accent-soft bg-accent/60 px-3 py-1.5 text-xs font-semibold text-primary-dark transition-all hover:scale-[1.03] hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface-subtle p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Coincidencias de ejemplo
                  </p>
                  <span className="rounded-full bg-background px-2.5 py-1 text-xs font-semibold text-foreground">
                    {matchingExamples.length}{" "}
                    {matchingExamples.length === 1 ? "resultado" : "resultados"}
                  </span>
                </div>
                {matchingExamples.length > 0 ? (
                  <ul className="space-y-2">
                    {matchingExamples.map((example) => (
                      <li
                        key={example.title}
                        className="rounded-lg border border-border bg-card p-3 transition-colors hover:border-accent-strong sm:p-4"
                      >
                        <p className="font-display text-sm font-bold leading-snug text-foreground sm:text-base">
                          {highlightMatch(example.title, searchQuery.trim())}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                          {highlightMatch(example.author, searchQuery.trim())}
                          <span className="px-1.5" aria-hidden="true">·</span>
                          {example.type}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-lg border border-dashed border-border bg-card px-4 py-5 text-center text-sm text-muted-foreground">
                    {searchQuery.trim()
                      ? "No hay coincidencias en este ejemplo. Prueba «Investigación» o «Didáctica»."
                      : "Escribe algo o elige un término de ejemplo para ver coincidencias."}
                  </p>
                )}
              </div>
            </div>
          )}

          {activeStep === 1 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface-subtle p-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">Tipo de recurso</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Cambia para ver los filtros que aplican.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm transition-colors ${
                      resourceType === "OVA" ? "font-bold text-primary-dark" : "text-muted-foreground"
                    }`}
                  >
                    OVA
                  </span>
                  <Switch
                    checked={resourceType === "Práctica pedagógica"}
                    onCheckedChange={(checked) =>
                      setResourceType(checked ? "Práctica pedagógica" : "OVA")
                    }
                    aria-label="Cambiar entre OVA y Práctica pedagógica"
                  />
                  <span
                    className={`text-sm transition-colors ${
                      resourceType === "Práctica pedagógica"
                        ? "font-bold text-primary-dark"
                        : "text-muted-foreground"
                    }`}
                  >
                    Práctica pedagógica
                  </span>
                </div>
              </div>

              <div
                key={resourceType}
                className="animate-in fade-in slide-in-from-bottom-2 space-y-3 duration-300 motion-reduce:animate-none"
              >
                {resourceType === "OVA" ? (
                  <div className="rounded-xl border border-accent-soft bg-accent/35 p-4 sm:p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                      Área de conocimiento
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-foreground">
                      Dewey 000–900
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["000 Generalidades", "300 Ciencias sociales", "900 Historia"].map(
                        (area) => (
                          <span
                            key={area}
                            className="rounded-full border border-accent-soft bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground"
                          >
                            {area}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-accent-soft bg-accent/35 p-4 sm:p-5">
                      <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                        CAT
                      </p>
                      <p className="mt-2 font-display text-base font-bold text-foreground">
                        Centro de Atención Tutorial
                      </p>
                      <span className="mt-3 inline-flex rounded-full border border-accent-soft bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground">
                        Ibagué
                      </span>
                    </div>
                    <div className="rounded-xl border border-accent-soft bg-accent/35 p-4 sm:p-5">
                      <p className="text-xs font-bold uppercase tracking-wide text-primary-dark">
                        Programa de pregrado
                      </p>
                      <p className="mt-2 font-display text-base font-bold text-foreground">
                        Educación Infantil
                      </p>
                      <span className="mt-3 inline-flex rounded-full border border-accent-soft bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground">
                        Licenciatura
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Formato", value: "HTML · PDF · Enlace web" },
                  { label: "Año", value: "2026 · Sin fecha" },
                ].map((filter) => (
                  <div
                    key={filter.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border p-4"
                  >
                    <span className="text-sm font-semibold text-foreground">{filter.label}</span>
                    <span className="text-right text-xs text-muted-foreground">{filter.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Cada chip representa una condición activa
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Cierra uno para ampliar la búsqueda; restablécelo para volver a estrecharla.
                </p>
              </div>

              <div className="flex min-h-16 flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-subtle p-3">
                {activeChips.length > 0 ? (
                  activeChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setActiveChips((current) =>
                          current.filter((activeChip) => activeChip !== chip),
                        )
                      }
                      aria-label={`Quitar filtro ${chip}`}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-accent-soft bg-accent px-3 py-1.5 text-sm font-semibold text-primary-dark transition-all hover:scale-[1.03] hover:border-primary/40 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      {chip}
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ))
                ) : (
                  <p className="px-1 text-sm text-muted-foreground">No hay filtros activos.</p>
                )}
                {activeChips.length < exampleChips.length && (
                  <button
                    type="button"
                    onClick={() => setActiveChips(exampleChips)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-primary-dark transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Restablecer ejemplo
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-border p-4 sm:p-5">
                <div aria-live="polite" aria-atomic="true">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Resultados simulados
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span
                      key={resultCount}
                      className="animate-in fade-in slide-in-from-bottom-2 font-display text-4xl font-bold tabular-nums text-primary duration-300 motion-reduce:animate-none"
                    >
                      {resultCount}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {resultCount === 1 ? "recurso" : "recursos"}
                    </span>
                  </div>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                  En el catálogo, quitar un chip elimina solo ese filtro; los demás siguen activos.
                </p>
              </div>

              <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
                Si no hay coincidencias, quita un chip o revisa que el término esté escrito
                correctamente.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
