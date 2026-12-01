import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getResourceById } from "@/data/resources";
import { Button } from "@/components/ui/button";
import { PdfViewer } from "@/components/PdfViewer";
import { ResourceFileActions } from "@/components/ResourceFileActions";

export const Route = createFileRoute("/consulta/$id")({
  loader: ({ params }) => {
    const resource = getResourceById(params.id);
    if (!resource?.file) throw notFound();
    return { resource, file: resource.file };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `Consulta: ${loaderData.resource.title} — Repositorio Digital del IDEAD`
      : "Consulta no disponible — Repositorio Digital del IDEAD";
    const description =
      loaderData?.resource.abstract ??
      "Consulta en línea de archivos del Repositorio Digital del IDEAD.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: ResourceReader,
});

function ResourceReader() {
  const { resource, file } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Button asChild variant="link" className="mb-4 min-h-11 gap-2 px-0">
        <Link to="/recurso/$id" params={{ id: resource.id }}>
          <ArrowLeft className="h-4 w-4" />
          Volver a la ficha
        </Link>
      </Button>
      <div className="mb-6 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="min-w-0 font-display text-xl font-bold leading-snug text-foreground [overflow-wrap:anywhere] sm:text-2xl">
          {resource.title}
        </h1>
        <div className="shrink-0">
          <ResourceFileActions resource={resource} showView={false} />
        </div>
      </div>
      {file.kind === "pdf" ? (
        <PdfViewer key={resource.id} url={file.onlineUrl} />
      ) : (
        <iframe
          src={`${import.meta.env.BASE_URL}ovas/investigacion/index.html`}
          title={resource.title}
          sandbox="allow-scripts allow-popups"
          className="block h-[75dvh] min-h-96 w-full border border-border bg-background"
        />
      )}
    </div>
  );
}
