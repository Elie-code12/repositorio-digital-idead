import { Eye } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { RepositoryResource } from "@/data/resources";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ResourceCardProps {
  resource: RepositoryResource;
  view?: "cards" | "list";
}

export function ResourceCard({ resource, view = "cards" }: ResourceCardProps) {
  const isOva = resource.type === "OVA";
  const isList = view === "list";

  return (
    <article className={cn("min-w-0 overflow-hidden rounded-lg border border-border bg-card [overflow-wrap:anywhere] transition-colors hover:border-accent-strong", isList ? "grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-3 p-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4" : "flex h-full flex-col")}>
      {resource.image && (
        <img
          src={resource.image.url}
          alt={resource.image.alt}
          loading="lazy"
          decoding="async"
          className={cn("aspect-video w-full object-cover", isList && "rounded-md")}
        />
      )}
      <div className={cn("flex min-w-0 flex-1 flex-col", !isList && "p-3")}>
      <div className="space-y-2">
        <span
          className={cn(
            "inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold",
            isOva
              ? "border-accent-soft bg-accent text-primary-dark"
              : "border-border bg-surface-subtle text-foreground",
          )}
        >
          {resource.type}
        </span>

        <h3 className="font-display text-sm font-bold leading-snug text-foreground">
          <Link
            to="/recurso/$id"
            params={{ id: resource.id }}
            className="hover:text-primary transition-colors"
          >
            {resource.title}
          </Link>
        </h3>

        <p className="text-xs text-muted-foreground">{resource.authors}</p>

        <p className="text-xs font-medium text-foreground/85">{resource.classificationLabel}</p>
      </div>

      <div className="mt-auto pt-3">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-2">
        <span className="min-w-0 text-xs text-muted-foreground">{resource.formatLabel}</span>
        <Button
          asChild
          variant="outline"
          className="h-8 shrink-0 gap-1.5 rounded-full border border-primary px-3 py-0 text-xs font-semibold text-primary shadow-none hover:bg-primary hover:text-primary-foreground"
        >
          <Link to="/recurso/$id" params={{ id: resource.id }}>
            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            Ficha
          </Link>
        </Button>
      </div>
      </div>
      </div>
    </article>
  );
}
