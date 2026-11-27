import { SlidersHorizontal, X } from "lucide-react";
import {
  AVAILABLE_YEARS,
  CAT_LIST,
  DEWEY_CLASSES,
  FORMAT_OPTIONS,
  UNDERGRADUATE_PROGRAMS,
  type CatalogFilters,
  type CatName,
  type ResourceFormat,
  type ResourceType,
} from "@/data/resources";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CatalogSidebarProps {
  filters: CatalogFilters;
  onUpdate: (patch: Partial<CatalogFilters>) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

function FilterForm({
  filters,
  onUpdate,
  idPrefix,
}: {
  filters: CatalogFilters;
  onUpdate: (patch: Partial<CatalogFilters>) => void;
  idPrefix: string;
}) {
  const showDewey = !filters.tipo || filters.tipo === "OVA";
  const showPracticeFilters = !filters.tipo || filters.tipo === "Práctica pedagógica";

  const handleTypeChange = (next?: ResourceType) => {
    const patch: Partial<CatalogFilters> = { tipo: next };
    if (next === "OVA") {
      patch.cat = undefined;
      patch.programa = undefined;
    } else if (next === "Práctica pedagógica") {
      patch.dewey = undefined;
    }
    onUpdate(patch);
  };

  const radioButtonClass = (active: boolean) =>
    cn(
      "h-auto min-h-11 w-full justify-start whitespace-normal rounded-md border px-3 py-1.5 text-left text-xs font-medium shadow-none transition-colors",
      active
        ? "border-accent-strong bg-accent text-primary-dark font-semibold"
        : "border-border bg-background text-foreground hover:bg-surface-subtle",
    );

  const selectClass =
    "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-accent-strong focus:outline-none focus:ring-2 focus:ring-ring/30";

  return (
    <div className="space-y-6">
      <fieldset className="space-y-2">
        <legend className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Tipo de contenido
        </legend>
        <div className="flex flex-col gap-1.5">
          <Button
            variant="outline"
            type="button"
            onClick={() => handleTypeChange(undefined)}
            className={radioButtonClass(!filters.tipo)}
          >
            Todos
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={() => handleTypeChange("OVA")}
            className={radioButtonClass(filters.tipo === "OVA")}
          >
            OVA
          </Button>
          <Button
            variant="outline"
            type="button"
            onClick={() => handleTypeChange("Práctica pedagógica")}
            className={radioButtonClass(filters.tipo === "Práctica pedagógica")}
          >
            Práctica pedagógica
          </Button>
        </div>
      </fieldset>

      {showDewey && (
        <div className="space-y-2">
          <label
            htmlFor={`${idPrefix}-dewey`}
            className="block text-xs font-bold uppercase tracking-wide text-muted-foreground"
          >
            Área de conocimiento (OVA)
          </label>
          <select
            id={`${idPrefix}-dewey`}
            value={filters.dewey ?? ""}
            onChange={(e) => onUpdate({ dewey: e.target.value || undefined })}
            className={selectClass}
          >
            <option value="">Todas las áreas (000 a 900)</option>
            {DEWEY_CLASSES.map((cls) => (
              <option key={cls.code} value={cls.code}>
                {cls.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {showPracticeFilters && (
        <>
          <div className="space-y-2">
            <label
              htmlFor={`${idPrefix}-cat`}
              className="block text-xs font-bold uppercase tracking-wide text-muted-foreground"
            >
              CAT
            </label>
            <select
              id={`${idPrefix}-cat`}
              value={filters.cat ?? ""}
              onChange={(e) =>
                onUpdate({ cat: (e.target.value || undefined) as CatName | undefined })
              }
              className={selectClass}
            >
              <option value="">Todos los CAT</option>
              {CAT_LIST.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={`${idPrefix}-programa`}
              className="block text-xs font-bold uppercase tracking-wide text-muted-foreground"
            >
              Programa de pregrado
            </label>
            <select
              id={`${idPrefix}-programa`}
              value={filters.programa ?? ""}
              onChange={(e) => onUpdate({ programa: e.target.value || undefined })}
              className={selectClass}
            >
              <option value="">Todos los programas</option>
              {UNDERGRADUATE_PROGRAMS.map((program) => (
                <option key={program} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="space-y-2">
        <label
          htmlFor={`${idPrefix}-formato`}
          className="block text-xs font-bold uppercase tracking-wide text-muted-foreground"
        >
          Formato
        </label>
        <select
          id={`${idPrefix}-formato`}
          value={filters.formato ?? ""}
          onChange={(e) =>
            onUpdate({ formato: (e.target.value || undefined) as ResourceFormat | undefined })
          }
          className={selectClass}
        >
          <option value="">Todos los formatos</option>
          {FORMAT_OPTIONS.map((fmt) => (
            <option key={fmt} value={fmt}>
              {fmt}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor={`${idPrefix}-anio`}
          className="block text-xs font-bold uppercase tracking-wide text-muted-foreground"
        >
          Año
        </label>
        <select
          id={`${idPrefix}-anio`}
          value={filters.anio ?? ""}
          onChange={(e) => onUpdate({ anio: e.target.value || undefined })}
          className={selectClass}
        >
          <option value="">Todos los años</option>
          {AVAILABLE_YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function CatalogSidebar({
  filters,
  onUpdate,
  mobileOpen,
  onMobileOpenChange,
}: CatalogSidebarProps) {
  return (
    <>
      <aside className="hidden min-w-0 lg:block lg:w-64 lg:shrink-0">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-lg border border-border bg-surface-subtle p-5">
          <h2 className="mb-4 font-display text-sm font-bold text-foreground">Filtros</h2>
          <FilterForm filters={filters} onUpdate={onUpdate} idPrefix="desktop-filter" />
        </div>
      </aside>

      <div className="min-w-0 lg:hidden">
        <Button
          variant="outline"
          type="button"
          onClick={() => onMobileOpenChange(!mobileOpen)}
          className="h-auto min-h-11 gap-2 rounded-md border-border bg-surface-subtle px-3.5 py-2 text-sm font-semibold text-foreground shadow-none hover:border-accent-strong"
          aria-expanded={mobileOpen}
          aria-controls="mobile-catalog-filters"
        >
          {mobileOpen ? (
            <>
              <X className="h-4 w-4 text-primary" />
              Ocultar filtros
            </>
          ) : (
            <>
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              Filtros
            </>
          )}
        </Button>

        {mobileOpen && (
          <div
            id="mobile-catalog-filters"
            className="mt-3 rounded-lg border border-border bg-surface-subtle p-5"
          >
            <FilterForm filters={filters} onUpdate={onUpdate} idPrefix="mobile-filter" />
          </div>
        )}
      </div>
    </>
  );
}
