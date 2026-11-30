import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { RepositoryResource } from "@/data/resources";
import { Button } from "@/components/ui/button";
import { ResourceCard } from "@/components/ResourceCard";
import { cn } from "@/lib/utils";
import { getCircularOffset, wrapCarouselIndex } from "@/lib/carousel";

interface RecentResourcesCarouselProps {
  resources: RepositoryResource[];
  children: ReactNode;
}

function slideLeft(offset: number) {
  if (offset === -2) return "calc(50% - var(--carousel-shift) - var(--carousel-shift))";
  if (offset === -1) return "calc(50% - var(--carousel-shift))";
  if (offset === 1) return "calc(50% + var(--carousel-shift))";
  if (offset === 2) return "calc(50% + var(--carousel-shift) + var(--carousel-shift))";
  return "50%";
}

export function RecentResourcesCarousel({ resources, children }: RecentResourcesCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const suppressClick = useRef(false);

  if (resources.length === 0) {
    return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>;
  }

  const goTo = (index: number) => setActiveIndex(wrapCarouselIndex(index, resources.length));

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientX;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null || Math.abs(event.clientX - pointerStart.current) < 8) return;
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < 45) return;
    suppressClick.current = true;
    goTo(activeIndex + (distance < 0 ? 1 : -1));
  };

  return (
    <div>
      <div className="mx-auto mb-5 max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>

      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Recursos recientes"
        className="relative h-[25rem] w-full touch-pan-y overflow-hidden [--carousel-shift:16vw] sm:h-[27rem] sm:[--carousel-shift:200px] lg:[--carousel-shift:250px]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }}
      >
        {resources.map((resource, index) => {
          const offset = getCircularOffset(index, activeIndex, resources.length);
          if (Math.abs(offset) > 2) return null;
          const isActive = offset === 0;
          const scale = isActive ? 1 : Math.abs(offset) === 1 ? 0.86 : 0.75;
          const brightness = isActive ? 1 : Math.abs(offset) === 1 ? 0.9 : 0.75;

          return (
            <div
              key={resource.id}
              className="absolute top-3 w-[15.5rem] transition-all duration-500 ease-out motion-reduce:transition-none sm:w-[18.75rem]"
              style={{
                left: slideLeft(offset),
                transform: `translateX(-50%) scale(${scale})`,
                filter: `brightness(${brightness})`,
                zIndex: isActive ? 30 : Math.abs(offset) === 1 ? 20 : 10,
              }}
            >
              <ResourceCard
                resource={resource}
                view="carousel"
                active={isActive}
                onSelect={() => goTo(index)}
              />
            </div>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Recurso {activeIndex + 1} de {resources.length}: {resources[activeIndex]?.title}
      </p>

      <div className="mx-auto -mt-2 flex w-fit items-center justify-center gap-4 px-4">
        <Button
          type="button"
          size="icon"
          aria-label="Recurso anterior"
          onClick={() => goTo(activeIndex - 1)}
          className="h-11 w-11 rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary-dark"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </Button>

        <div className="flex items-center gap-2" aria-label="Posición del carrusel">
          {resources.map((resource, index) => (
            <button
              key={resource.id}
              type="button"
              aria-label={`Mostrar recurso ${index + 1} de ${resources.length}: ${resource.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => goTo(index)}
              className={cn(
                "flex h-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                index === activeIndex ? "w-7" : "w-4",
              )}
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  index === activeIndex
                    ? "h-2.5 w-6 bg-primary"
                    : "h-2.5 w-2.5 bg-accent-strong/45 hover:bg-accent-strong",
                )}
              />
            </button>
          ))}
        </div>

        <Button
          type="button"
          size="icon"
          aria-label="Recurso siguiente"
          onClick={() => goTo(activeIndex + 1)}
          className="h-11 w-11 rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary-dark"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
