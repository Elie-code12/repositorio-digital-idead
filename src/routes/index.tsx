import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { RESOURCES, type ResourceType } from "@/data/resources";
import { ResourceCollection } from "@/components/ResourceCollection";
import { HeroNetworkBackground } from "@/components/HeroNetworkBackground";
import heroPhoto from "@/assets/hero-biblioteca.webp.asset.json";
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
        <div
          aria-hidden="true"
          className="hero-photo absolute inset-0"
          style={{ backgroundImage: `url(${heroPhoto.url})` }}
        />
        <div aria-hidden="true" className="hero-photo-wash absolute inset-0" />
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
            className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
          >
            <label htmlFor="home-search-type" className="sr-only">
              Tipo de contenido
            </label>
            <select
              id="home-search-type"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as "Todos" | ResourceType)}
              className="min-h-11 min-w-0 rounded-md bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring/30 sm:w-48 sm:shrink-0"
            >
              <option value="Todos">Todos</option>
              <option value="OVA">OVA</option>
              <option value="Práctica pedagógica">Práctica pedagógica</option>
            </select>

            <div className="flex min-w-0 flex-1 items-center gap-1 rounded-md bg-background shadow-xs focus-within:ring-2 focus-within:ring-ring/30">
              <label htmlFor="home-search-input" className="sr-only">
                Buscar por título, autoría, palabras clave o descripción
              </label>
              <input
                id="home-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por título, autoría, palabras clave o descripción..."
                className="min-h-11 w-full min-w-0 rounded-md bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                aria-label="Buscar"
                className="h-11 w-11 shrink-0 rounded-md text-primary hover:bg-primary/10 hover:text-primary-dark"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
      </section>

      <section aria-label="Colecciones" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            to="/catalogo"
            search={{ tipo: "OVA" }}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-accent-strong hover:bg-surface-subtle sm:p-5"
          >
            <div>
              <h2 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors sm:text-lg">
                Objetos Virtuales de Aprendizaje (OVA)
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Clasificados por las 10 clases principales de Dewey (000 a 900).
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-dark">
              Explorar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            to="/catalogo"
            search={{ tipo: "Práctica pedagógica" }}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-accent-strong hover:bg-surface-subtle sm:p-5"
          >
            <div>
              <h2 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors sm:text-lg">
                Prácticas Pedagógicas
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Clasificadas por CAT y programas de pregrado del IDEAD.
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-primary-dark">
              Explorar
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="w-full overflow-hidden py-12">
        <ResourceCollection resources={recentResources} home>
          <h2 className="min-w-0 font-display text-xl font-bold text-foreground">
            Recursos recientes
          </h2>
        </ResourceCollection>
        <div className="mt-6 flex justify-center">
          <Link
            to="/catalogo"
            search={{}}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
          >
            Ver catálogo
          </Link>
        </div>
      </section>
    </div>
  );
}
