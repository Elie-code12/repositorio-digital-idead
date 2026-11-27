import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import {
  CAT_LIST,
  DEWEY_CLASSES,
  FORMAT_OPTIONS,
  RESOURCES,
  filterResources,
  type CatalogFilters,
  type CatName,
  type ResourceFormat,
  type ResourceType,
} from "@/data/resources";
import { CatalogSidebar } from "@/components/CatalogSidebar";
import { ResourceCard } from "@/components/ResourceCard";
import { Button } from "@/components/ui/button";

function parseCatalogSearch(raw: Record<string, unknown>): CatalogFilters {
  const result: CatalogFilters = {};
  if (typeof raw["q"] === "string" && raw["q"].trim()) result.q = raw["q"];
  if (raw["tipo"] === "OVA" || raw["tipo"] === "Práctica pedagógica") {
    result.tipo = raw["tipo"];
  }
  if (typeof raw["dewey"] === "string" && DEWEY_CLASSES.some((c) => c.code === raw["dewey"])) {
    result.dewey = raw["dewey"];
  }
  if (typeof raw["cat"] === "string" && (CAT_LIST as readonly string[]).includes(raw["cat"])) {
    result.cat = raw["cat"] as CatName;
  }
  if (typeof raw["programa"] === "string" && raw["programa"].trim()) {
    result.programa = raw["programa"];
  }
  if (
    typeof raw["formato"] === "string" &&
    (FORMAT_OPTIONS as readonly string[]).includes(raw["formato"])
  ) {
    result.formato = raw["formato"] as ResourceFormat;
  }
  if (typeof raw["anio"] === "string" && raw["anio"].trim()) {
    result.anio = raw["anio"];
  }
  if (typeof raw["tag"] === "string" && raw["tag"].trim()) {
    result.tag = raw["tag"];
  }
  return result;
}

export const Route = createFileRoute("/catalogo")({
  validateSearch: parseCatalogSearch,
  head: () => ({
    meta: [
      { title: "Catálogo — Repositorio Digital del IDEAD" },
      {
        name: "description",
        content:
          "Catálogo filtrable de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas del IDEAD, Universidad del Tolima.",
      },
      { property: "og:title", content: "Catálogo — Repositorio Digital del IDEAD" },
      {
        property: "og:description",
        content:
          "Consulta filtrable por tipo de contenido, clasificación Dewey, CAT, programa de pregrado, formato y año.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CatalogoPage,
});

function CatalogoPage() {
  const filters = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [queryInput, setQueryInput] = useState(filters.q ?? "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setQueryInput(filters.q ?? "");
  }, [filters.q]);

  const updateFilters = (patch: Partial<CatalogFilters>) => {
    const merged: CatalogFilters = { ...filters, ...patch };
    const cleaned: CatalogFilters = {};
    if (merged.q?.trim()) cleaned.q = merged.q.trim();
    if (merged.tipo) cleaned.tipo = merged.tipo;
    if (merged.dewey) cleaned.dewey = merged.dewey;
    if (merged.cat) cleaned.cat = merged.cat;
    if (merged.programa) cleaned.programa = merged.programa;
    if (merged.formato) cleaned.formato = merged.formato;
    if (merged.anio) cleaned.anio = merged.anio;
    if (merged.tag?.trim()) cleaned.tag = merged.tag.trim();
    void navigate({ search: cleaned });
  };

  const clearAll = () => {
    setQueryInput("");
    void navigate({ search: {} });
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateFilters({ q: queryInput.trim() || undefined });
  };

  const filtered = filterResources(RESOURCES, filters);

  const activeChips: { key: keyof CatalogFilters; label: string }[] = [];
  if (filters.tipo) activeChips.push({ key: "tipo", label: `Tipo: ${filters.tipo}` });
  if (filters.dewey) {
    const deweyLabel = DEWEY_CLASSES.find((c) => c.code === filters.dewey)?.label ?? filters.dewey;
    activeChips.push({ key: "dewey", label: `Dewey: ${deweyLabel}` });
  }
  if (filters.cat) activeChips.push({ key: "cat", label: `CAT: ${filters.cat}` });
  if (filters.programa)
    activeChips.push({ key: "programa", label: `Programa: ${filters.programa}` });
  if (filters.formato) activeChips.push({ key: "formato", label: `Formato: ${filters.formato}` });
  if (filters.anio) activeChips.push({ key: "anio", label: `Año: ${filters.anio}` });
  if (filters.tag) activeChips.push({ key: "tag", label: `Palabra clave: ${filters.tag}` });
  if (filters.q) activeChips.push({ key: "q", label: `Búsqueda: "${filters.q}"` });

  const pageHeading =
    filters.tipo === "OVA"
      ? "Objetos Virtuales de Aprendizaje (OVA)"
      : filters.tipo === "Práctica pedagógica"
        ? "Prácticas Pedagógicas"
        : "Catálogo del repositorio";

  const countLabel = filtered.length === 1 ? "1 resultado" : `${filtered.length} resultados`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          {pageHeading}
        </h1>

        <form
          onSubmit={handleSearchSubmit}
          role="search"
          aria-label="Buscar en el catálogo"
          className="mt-4 flex max-w-2xl flex-col gap-2 sm:flex-row"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="catalog-search-input" className="sr-only">
              Buscar en el catálogo
            </label>
            <input
              id="catalog-search-input"
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Buscar por título, autoría, palabras clave o descripción..."
              className="min-h-11 w-full min-w-0 rounded-full border border-input bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent-strong focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <Button
            type="submit"
            className="h-auto min-h-11 shrink-0 rounded-full border border-primary bg-transparent px-6 py-2 text-sm font-semibold text-primary shadow-none hover:bg-primary hover:text-primary-foreground"
          >
            Buscar
          </Button>
        </form>
      </div>

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-8">
        <CatalogSidebar
          filters={filters}
          onUpdate={updateFilters}
          mobileOpen={mobileFiltersOpen}
          onMobileOpenChange={setMobileFiltersOpen}
        />

        <div className="min-w-0 flex-1 space-y-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
            <p className="min-w-0 text-sm font-semibold text-foreground" aria-live="polite">
              {countLabel}
            </p>

            {activeChips.length > 0 && (
              <Button
                variant="link"
                type="button"
                onClick={clearAll}
                className="h-auto min-h-11 shrink-0 px-0 text-xs font-semibold text-primary hover:text-primary-dark"
              >
                Limpiar filtros
              </Button>
            )}
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap gap-2" aria-label="Filtros activos">
              {activeChips.map((chip) => (
                <Button
                  variant="outline"
                  key={chip.key}
                  type="button"
                  onClick={() => updateFilters({ [chip.key]: undefined })}
                  className="h-auto min-h-11 max-w-full gap-1.5 whitespace-normal rounded-full border-accent-soft bg-accent px-3 py-1 text-left text-xs font-medium text-primary-dark shadow-none hover:border-accent-strong"
                >
                  <span className="min-w-0 [overflow-wrap:anywhere]">{chip.label}</span>
                  <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="sr-only">Quitar filtro {chip.label}</span>
                </Button>
              ))}
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-surface-subtle p-10 text-center">
              <p className="text-sm font-medium text-foreground">
                No se encontraron recursos con los filtros seleccionados.
              </p>
              <Button
                variant="outline"
                type="button"
                onClick={clearAll}
                className="mt-4 h-auto min-h-11 whitespace-normal rounded-md border-primary px-4 py-2 text-xs font-semibold text-primary shadow-none hover:bg-primary hover:text-primary-foreground"
              >
                Restablecer filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
