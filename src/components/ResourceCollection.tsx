import { useState, type ReactNode } from "react";
import { LayoutGrid, List } from "lucide-react";
import type { RepositoryResource } from "@/data/resources";
import { Button } from "@/components/ui/button";
import { ResourceCard } from "@/components/ResourceCard";
import { RecentResourcesCarousel } from "@/components/RecentResourcesCarousel";
import { cn } from "@/lib/utils";

interface ResourceCollectionProps {
  resources: RepositoryResource[];
  children: ReactNode;
  home?: boolean;
}

export function ResourceCollection({ resources, children, home = false }: ResourceCollectionProps) {
  const [view, setView] = useState<"cards" | "list">("cards");

  if (home) {
    return <RecentResourcesCarousel resources={resources}>{children}</RecentResourcesCarousel>;
  }

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">{children}</div>
        <div role="group" aria-label="Vista de recursos" className="flex shrink-0 gap-1">
          {(
            [
              { value: "cards", label: "Tarjetas", Icon: LayoutGrid },
              { value: "list", label: "Lista", Icon: List },
            ] as const
          ).map(({ value, label, Icon }) => (
            <Button
              key={value}
              type="button"
              variant="ghost"
              size="icon"
              aria-label={label}
              title={label}
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={cn("h-11 w-11", view === value && "bg-accent text-primary-dark")}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
      </div>
      <div
        className={cn(
          "grid min-w-0 gap-3 sm:gap-4",
          view === "list"
            ? "grid-cols-1"
            : home
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
        )}
      >
        {resources.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} view={view} />
        ))}
      </div>
    </div>
  );
}
