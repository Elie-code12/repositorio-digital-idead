import { Link } from "@tanstack/react-router";
import type { RepositoryResource } from "@/data/resources";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  resource: RepositoryResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const isOva = resource.type === "OVA";

  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent-strong">
      <div className="space-y-3">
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

        <h3 className="font-display text-base font-bold leading-snug text-foreground">
          <Link
            to="/recurso/$id"
            params={{ id: resource.id }}
            className="hover:text-primary transition-colors"
          >
            {resource.title}
          </Link>
        </h3>

        <p className="text-sm text-muted-foreground">{resource.authors}</p>

        <p className="text-xs font-medium text-foreground/85">{resource.classificationLabel}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3.5">
        <span className="text-xs text-muted-foreground">{resource.formatLabel}</span>
        <Link
          to="/recurso/$id"
          params={{ id: resource.id }}
          className="inline-flex items-center rounded-md border border-primary px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Ver ficha
        </Link>
      </div>
    </article>
  );
}