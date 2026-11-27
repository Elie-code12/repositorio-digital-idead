import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, ExternalLink, FileText, Globe } from "lucide-react";
import { getRelatedResources, getResourceById } from "@/data/resources";
import { ResourcePreviewModal } from "@/components/ResourcePreviewModal";
import { ResourceFileActions } from "@/components/ResourceFileActions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/recurso/$id")({
  loader: ({ params }) => {
    const resource = getResourceById(params.id);
    if (!resource) {
      throw notFound();
    }
    return { resource };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Recurso no disponible — Repositorio Digital del IDEAD" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { resource } = loaderData;
    return {
      meta: [
        { title: `${resource.title} — Repositorio Digital del IDEAD` },
        { name: "description", content: resource.abstract },
        { property: "og:title", content: resource.title },
        { property: "og:description", content: resource.abstract },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: RecursoDetailPage,
});

function RecursoDetailPage() {
  const { resource } = Route.useLoaderData();
  const [previewOpen, setPreviewOpen] = useState(false);

  const relatedResources = getRelatedResources(resource);
  const isOva = resource.type === "OVA";
  const isPdfOnly = resource.formats.includes("PDF") && !resource.externalUrl;
  const actionLabel =
    isPdfOnly || resource.formats.includes("PDF") ? "Ver / Descargar PDF" : "Ver recurso";

  const pedagogicalRows =
    resource.type === "OVA"
      ? [
          {
            label: "Objetivo de aprendizaje",
            value: resource.pedagogicalDetails.learningObjective,
          },
          {
            label: "Público o nivel educativo",
            value: resource.pedagogicalDetails.targetAudience,
          },
          {
            label: "Descripción de contenidos",
            value: resource.pedagogicalDetails.contentDescription,
          },
          {
            label: "Orientaciones de uso",
            value: resource.pedagogicalDetails.usageGuidelines,
          },
          {
            label: "Actividades de aprendizaje",
            value: resource.pedagogicalDetails.learningActivities,
          },
        ]
      : [
          {
            label: "Objetivo de la práctica",
            value: resource.pedagogicalDetails.practiceObjective,
          },
          {
            label: "Población y contexto educativo",
            value: resource.pedagogicalDetails.populationAndContext,
          },
          {
            label: "Descripción breve de la experiencia",
            value: resource.pedagogicalDetails.experienceSummary,
          },
          {
            label: "Metodología implementada",
            value: resource.pedagogicalDetails.methodology,
          },
          {
            label: "Resultados y reflexión pedagógica",
            value: resource.pedagogicalDetails.resultsAndReflection,
          },
        ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Ruta de navegación" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">
              Inicio
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li>
            <Link
              to="/catalogo"
              search={{ tipo: resource.type }}
              className="hover:text-primary transition-colors"
            >
              {isOva ? "OVA" : "Prácticas Pedagógicas"}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li
            aria-current="page"
            className="min-w-0 max-w-full truncate font-medium text-foreground sm:max-w-md"
          >
            {resource.title}
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-8 [overflow-wrap:anywhere] lg:col-span-8">
          <header className="space-y-3 border-b border-border pb-6">
            <span
              className={cn(
                "inline-block rounded-full border px-3 py-0.5 text-xs font-semibold",
                isOva
                  ? "border-accent-soft bg-accent text-primary-dark"
                  : "border-border bg-surface-subtle text-foreground",
              )}
            >
              {resource.type}
            </span>

            <h1 className="font-display text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              {resource.title}
            </h1>

            <p className="text-sm font-medium text-muted-foreground sm:text-base">
              {resource.authors}
            </p>
          </header>

          <section aria-labelledby="resumen-heading" className="space-y-4">
            <h2 id="resumen-heading" className="font-display text-lg font-bold text-foreground">
              Resumen
            </h2>
            <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
              {resource.abstract}
            </p>

            <div className="pt-1">
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Palabras clave
              </h3>
              <div className="flex flex-wrap gap-2">
                {resource.keywords.map((keyword) => (
                  <Link
                    key={keyword}
                    to="/catalogo"
                    search={{ tag: keyword }}
                    className="inline-flex min-h-11 max-w-full items-center rounded-full border border-accent-soft bg-accent px-3 py-1 text-xs font-medium text-primary-dark transition-colors hover:border-accent-strong hover:bg-accent-soft/40"
                  >
                    {keyword}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="detalles-pedagogicos-heading"
            className="border-t border-border pt-6"
          >
            <h2
              id="detalles-pedagogicos-heading"
              className="mb-5 font-display text-lg font-bold text-foreground"
            >
              Detalles pedagógicos
            </h2>
            <dl className="divide-y divide-border rounded-lg border border-border bg-background">
              {pedagogicalRows.map((row) => (
                <div key={row.label} className="p-4 sm:p-5">
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-foreground/90">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="min-w-0 [overflow-wrap:anywhere] lg:sticky lg:top-32 lg:col-span-4">
          <div className="rounded-lg border border-border bg-surface-subtle p-5 sm:p-6">
            {resource.file ? (
              <ResourceFileActions resource={resource} />
            ) : resource.externalUrl ? (
              <Button
                asChild
                className="h-auto min-h-11 w-full gap-2 whitespace-normal rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-none hover:bg-primary-dark"
              >
                <a href={resource.externalUrl} target="_blank" rel="noopener noreferrer">
                  <span>{actionLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="h-auto min-h-11 w-full gap-2 whitespace-normal rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-none hover:bg-primary-dark"
              >
                {resource.formats.includes("PDF") ? (
                  <FileText className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Globe className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{actionLabel}</span>
              </Button>
            )}

            <dl className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Clasificación
                </dt>
                <dd className="mt-1 text-foreground">{resource.classificationLabel}</dd>
              </div>

              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Fecha de publicación
                </dt>
                <dd className="mt-1 text-foreground">{resource.publicationYear}</dd>
              </div>

              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Idioma
                </dt>
                <dd className="mt-1 text-foreground">{resource.language}</dd>
              </div>

              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Formato, tamaño y acceso
                </dt>
                <dd className="mt-1 text-foreground">{resource.formatSizeAccess}</dd>
              </div>

              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Licencia y titularidad/permiso
                </dt>
                <dd className="mt-1 text-foreground">{resource.license}</dd>
              </div>

              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Identificador único
                </dt>
                <dd className="mt-1 font-mono text-xs text-foreground">{resource.identifier}</dd>
              </div>

              {relatedResources.length > 0 && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Relación
                  </dt>
                  <dd className="mt-1.5 space-y-2">
                    {relatedResources.map((rel) => (
                      <Link
                        key={rel.id}
                        to="/recurso/$id"
                        params={{ id: rel.id }}
                        className="block text-xs font-semibold leading-snug text-primary hover:text-primary-dark hover:underline"
                      >
                        {rel.title}
                      </Link>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>
      </div>

      {!resource.externalUrl && !resource.file && (
        <ResourcePreviewModal
          resource={resource}
          open={previewOpen}
          onOpenChange={setPreviewOpen}
        />
      )}
    </div>
  );
}
