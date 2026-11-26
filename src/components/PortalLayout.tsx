import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import utLogo from "@/assets/ut-logo.png.asset.json";
import ideadLogo from "@/assets/idead-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function PortalLayout({ children }: { children: ReactNode }) {
  const location = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      searchStr: state.location.searchStr,
    }),
  });

  const params = new URLSearchParams(location.searchStr);
  const activeTipo = params.get("tipo");
  const isHome = location.pathname === "/";
  const isOva = location.pathname === "/catalogo" && activeTipo === "OVA";
  const isPracticas =
    location.pathname === "/catalogo" && activeTipo === "Práctica pedagógica";

  const navLinkClass = (active: boolean) =>
    cn(
      "border-b-2 py-1 text-sm font-semibold transition-colors whitespace-nowrap",
      active
        ? "border-primary text-primary"
        : "border-transparent text-foreground hover:text-primary-dark",
    );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            aria-label="Inicio — Repositorio Digital del IDEAD, Universidad del Tolima"
          >
            <img
              src={utLogo.url}
              alt="Universidad del Tolima"
              className="h-8 w-auto object-contain sm:h-10"
            />
            <span aria-hidden="true" className="h-7 w-px bg-border sm:h-9" />
            <img
              src={ideadLogo.url}
              alt="IDEAD en los Territorios"
              className="h-8 w-auto object-contain sm:h-10"
            />
          </Link>

          <nav aria-label="Navegación principal" className="flex items-center gap-5 sm:gap-7">
            <Link to="/" className={navLinkClass(isHome)}>
              Inicio
            </Link>
            <Link to="/catalogo" search={{ tipo: "OVA" }} className={navLinkClass(isOva)}>
              OVA
            </Link>
            <Link
              to="/catalogo"
              search={{ tipo: "Práctica pedagógica" }}
              className={navLinkClass(isPracticas)}
            >
              Prácticas Pedagógicas
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-surface-subtle">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8 sm:text-sm">
          Unidad de Pedagogía y Mediaciones Tecnológicas (UPMT) · IDEAD · Universidad del Tolima ·
          2026
        </div>
      </footer>
    </div>
  );
}