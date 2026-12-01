import { Eye } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { RepositoryResource } from "@/data/resources";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ResourceCardProps {
  resource: RepositoryResource;
  view?: "cards" | "list" | "carousel";
  active?: boolean;
  onSelect?: () => void;
}

export function ResourceCard({
  resource,
  view = "cards",
  active = false,
  onSelect,
}: ResourceCardProps) {
  const isOva = resource.type === "OVA";
  const isList = view === "list";
  const isCarousel = view === "carousel";
  const isInactiveCarousel = isCarousel && !active;
  const fichaLabel = isCarousel ? "Ver ficha" : "Ficha";

  return (
    <article
      role={isInactiveCarousel ? "button" : undefined}
      tabIndex={isInactiveCarousel ? 0 : undefined}
      aria-label={isInactiveCarousel ? `Centrar ${resource.title}` : undefined}
      onClick={isInactiveCarousel ? onSelect : undefined}
      onKeyDown={(event) => {
        if (!isInactiveCarousel || !onSelect || (event.key !== "Enter" && event.key !== " "))
          return;
        event.preventDefault();
        onSelect();
      }}
      className={cn(
        "w-full min-w-0 overflow-hidden border bg-card [overflow-wrap:anywhere]",
        isList
          ? "grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-3 rounded-lg p-3 transition-colors hover:border-accent-strong sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4"
          : isCarousel
            ? cn(
                "flex h-[23rem] flex-col rounded-2xl",
                active
                  ? "border-accent-strong shadow-xl shadow-primary/10"
                  : "cursor-pointer border-border shadow-md transition-colors hover:border-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )
            : "flex h-full flex-col rounded-lg transition-colors hover:border-accent-strong",
      )}
    >
      {resource.image && (
        <img
          src={resource.image.url}
          alt={resource.image.alt}
          loading="lazy"
          decoding="async"
          draggable={isCarousel ? false : undefined}
          className={cn(
            "w-full shrink-0 object-cover",
            isCarousel ? "h-28 sm:h-32" : "aspect-video",
            isList && "rounded-md",
          )}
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

          <h3
            className={cn(
              "font-display text-sm font-bold leading-snug text-foreground sm:text-base",
              isCarousel && "line-clamp-2",
            )}
          >
            {isInactiveCarousel ? (
              resource.title
            ) : (
              <Link
                to="/recurso/$id"
                params={{ id: resource.id }}
                className="transition-colors hover:text-primary"
              >
                {resource.title}
              </Link>
            )}
          </h3>

          <p className={cn("text-sm text-muted-foreground", isCarousel && "line-clamp-2")}>
            {resource.authors}
          </p>

          <p className={cn("text-sm font-medium text-foreground/85", isCarousel && "line-clamp-2")}>
            {resource.classificationLabel}
          </p>
        </div>

        <div className="mt-auto pt-3">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-2">
            <span className={cn("min-w-0 text-xs text-muted-foreground", isCarousel && "truncate")}>
              {resource.formatLabel}
            </span>
            {isInactiveCarousel ? (
              <span className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-0 text-xs font-semibold text-muted-foreground">
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                {fichaLabel}
              </span>
            ) : (
              <Button
                asChild
                variant={isCarousel && active ? "default" : "outline"}
                className={cn(
                  "h-8 shrink-0 gap-1.5 rounded-full border border-primary px-3 py-0 text-xs font-semibold shadow-none",
                  isCarousel && active
                    ? "bg-primary text-primary-foreground hover:bg-primary-dark"
                    : "text-primary hover:bg-primary hover:text-primary-foreground",
                )}
              >
                <Link to="/recurso/$id" params={{ id: resource.id }}>
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {fichaLabel}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
