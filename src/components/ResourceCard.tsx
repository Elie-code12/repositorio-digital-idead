import { Eye } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { RepositoryResource } from "@/data/resources";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ResourceCardProps {
  resource: RepositoryResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const isOva = resource.type === "OVA";

  return (
    <article className="flex h-full min-w-0 flex-col justify-between rounded-lg border border-border bg-card p-5 [overflow-wrap:anywhere] transition-colors hover:border-accent-strong">
      {resource.image && (
        <img
          src={resource.image.url}
          alt={resource.image.alt}
          loading="lazy"
          decoding="async"
          className="-mx-5 -mt-5 mb-4 h-36 w-full rounded-t-lg object-cover object-top sm:h-40"
        />
      )}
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

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-3.5 sm:flex sm:justify-between">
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
    </article>
  );
}
