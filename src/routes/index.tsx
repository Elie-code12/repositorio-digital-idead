import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { RESOURCES, type ResourceType } from "@/data/resources";
import { ResourceCard } from "@/components/ResourceCard";
import { HeroNetworkBackground } from "@/components/HeroNetworkBackground";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Repositorio Digital del IDEAD — Universidad del Tolima" },
      {
        name: "description",
        content:
          "Consulta abierta de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas del IDEAD, Universidad del Tolima.",
      },
      { property: "og:title", content: "Repositorio Digital del IDEAD — Universidad del Tolima" },
      {
        property: "og:description",
        content:
          "Consulta abierta de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas del IDEAD, Universidad del Tolima.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"Todos" | ResourceType>("Todos");

  const recentResources = RESOURCES.slice(0, 6);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    const search: { q?: string; tipo?: ResourceType } = {};
    if (trimmed) search.q = trimmed;
    if (selectedType !== "Todos") search.tipo = selectedType;
    void navigate({ to: "/catalogo", search });
  };

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden border-b border-border bg-surface-subtle">
        <HeroNetworkBackground />
        <div className="relative mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-18 lg:px-8">
          <h1 className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            Repositorio Digital del IDEAD
          </h1>
          <p className="mt-3 font-serif text-lg text-muted-foreground sm:text-xl">
            Consulta abierta de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Búsqueda transversal en el repositorio"
            className="mx-auto mt-8 max-w-3xl"
          >
            <div className="flex flex-col gap-2 rounded-lg border border-border bg-background p-2 shadow-xs sm:flex-row sm:items-center">
              <label htmlFor="home-search-type" className="sr-only">
                Tipo de contenido
              </label>
              <select
                id="home-search-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as "Todos" | ResourceType)}
                className="min-h-11 min-w-0 rounded-md border border-input bg-surface-subtle px-3 py-2.5 text-sm font-medium text-foreground focus:border-accent-strong focus:outline-none focus:ring-2 focus:ring-ring/30 sm:w-48 sm:shrink-0"
              >
                <option value="Todos">Todos</option>
                <option value="OVA">OVA</option>
                <option value="Práctica pedagógica">Práctica pedagógica</option>
              </select>

              <div className="relative min-w-0 flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                />
                <label htmlFor="home-search-input" className="sr-only">
                  Buscar por título, autoría, palabras clave o descripción
                </label>
                <input
                  id="home-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por título, autoría, palabras clave o descripción..."
                  className="min-h-11 w-full min-w-0 rounded-md bg-transparent py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                className="h-auto min-h-11 shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-none hover:bg-primary-dark"
              >
                Buscar
              </Button>
            </div>
          </form>
        </div>
      </section>

      <section aria-label="Colecciones" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            to="/catalogo"
            search={{ tipo: "OVA" }}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent-strong hover:bg-surface-subtle"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                Objetos Virtuales de Aprendizaje (OVA)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Clasificados por las 10 clases principales de Dewey (000 a 900).
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-dark">
              Explorar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            to="/catalogo"
            search={{ tipo: "Práctica pedagógica" }}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent-strong hover:bg-surface-subtle"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                Prácticas Pedagógicas
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Clasificadas por CAT y programas de pregrado del IDEAD.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-dark">
              Explorar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 border-b border-border pb-3 sm:flex sm:justify-between sm:gap-4">
          <h2 className="min-w-0 font-display text-xl font-bold text-foreground">
            Recursos recientes
          </h2>
          <Link
            to="/catalogo"
            search={{}}
            className="max-w-28 shrink-0 text-right text-sm font-semibold text-primary transition-colors hover:text-primary-dark sm:max-w-none"
          >
            Ver catálogo completo
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recentResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>
    </div>
  );
}
