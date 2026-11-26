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
  const isPracticas = location.pathname === "/catalogo" && activeTipo === "Práctica pedagógica";

  const navLinkClass = (active: boolean) =>
    cn(
      "flex min-h-11 items-center justify-center border-b-2 py-2 text-sm font-semibold transition-colors whitespace-nowrap",
      active
        ? "border-primary text-primary"
        : "border-transparent text-foreground hover:text-primary-dark",
    );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-y-2 px-4 py-3 sm:px-6 lg:flex lg:justify-between lg:gap-6 lg:px-8">
          <Link
            to="/"
            className="col-span-2 mx-auto grid w-full min-w-0 max-w-[29rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-5 lg:mx-0 lg:w-[29rem] lg:shrink-0"
            aria-label="Inicio — Repositorio Digital del IDEAD, Universidad del Tolima"
          >
            <img
              src={utLogo.url}
              alt="Universidad del Tolima"
              className="h-14 w-full min-w-0 object-contain sm:h-18 lg:h-20"
            />
            <span aria-hidden="true" className="h-12 w-px shrink-0 bg-border sm:h-16" />
            <img
              src={ideadLogo.url}
              alt="IDEAD en los Territorios"
              className="h-14 w-full min-w-0 object-contain sm:h-18 lg:h-20"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="col-span-2 mx-auto grid min-w-0 grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-4 sm:gap-7 lg:mx-0 lg:shrink-0"
          >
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
          Instituto de Educación a Distancia de la Universidad del Tolima 2026
        </div>
      </footer>
    </div>
  );
}
