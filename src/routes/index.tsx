import { useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { RESOURCES, type ResourceType } from "@/data/resources";
import { ResourceCollection } from "@/components/ResourceCollection";
import heroPhoto from "@/assets/library-hall.png";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"Todos" | ResourceType>("Todos");

  const recentResources = RESOURCES.slice(0, 6);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    const search: { q?: string; tipo?: ResourceType } = {};
    search.q = trimmed;
    if (selectedType !== "Todos") search.tipo = selectedType;
    void navigate({ to: "/catalogo", search });
  };

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden border-b border-border bg-surface-subtle">
        <img
          aria-hidden="true"
          alt=""
          src={heroPhoto}
          fetchPriority="high"
          className="hero-photo absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="hero-photo-wash absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
          <h1 className="font-display text-3xl font-bold leading-tight text-hero-foreground sm:text-4xl lg:text-[2.75rem]">
            Repositorio Digital del IDEAD
          </h1>
          <p className="mt-3 font-serif text-lg text-hero-foreground sm:text-xl">
            Consulta abierta de Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas
          </p>

          <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Búsqueda transversal en el repositorio"
            className="mx-auto mt-8 flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
          >
            <Select
              value={selectedType}
              onValueChange={(value) => {
                if (value === "Todos" || value === "OVA" || value === "Práctica pedagógica") {
                  setSelectedType(value);
                }
              }}
            >
              <SelectTrigger
                id="home-search-type"
                aria-label="Tipo de contenido"
                className="min-h-11 min-w-0 rounded-md border-white/40 bg-white/65 px-4 py-2.5 text-sm font-medium text-foreground shadow-xs backdrop-blur-md focus:ring-ring/30 sm:w-48 sm:shrink-0"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-white/40 bg-white/65 shadow-lg backdrop-blur-md">
                <SelectItem value="Todos">Todos</SelectItem>
                <SelectItem value="OVA">OVA</SelectItem>
                <SelectItem value="Práctica pedagógica">Práctica pedagógica</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex min-w-0 flex-1 items-center gap-1 rounded-md bg-background shadow-xs focus-within:ring-2 focus-within:ring-ring/30">
              <label htmlFor="home-search-input" className="sr-only">
                Buscar por título, autoría, palabras clave o descripción
              </label>
              <input
                ref={inputRef}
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

          <div className="mt-7 flex flex-row flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/catalogo"
              search={{ tipo: "OVA" }}
              className="group inline-flex min-h-10 w-auto items-center justify-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-primary-dark shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              OVAs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              to="/catalogo"
              search={{ tipo: "Práctica pedagógica" }}
              className="group inline-flex min-h-10 w-auto items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Prácticas pedagógicas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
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
