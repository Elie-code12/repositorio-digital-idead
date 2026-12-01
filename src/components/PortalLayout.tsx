import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import utLogo from "@/assets/ut-logo.png.asset.json";
import ideadLogo from "@/assets/idead-logo.png.asset.json";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function PortalLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      searchStr: state.location.searchStr,
    }),
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.searchStr]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const params = new URLSearchParams(location.searchStr);
  const activeTipo = params.get("tipo");
  const isHome = location.pathname === "/";
  const isOva = location.pathname === "/catalogo" && activeTipo === "OVA";
  const isPracticas = location.pathname === "/catalogo" && activeTipo === "Práctica pedagógica";
  const isFilterGuide = location.pathname === "/como-filtrar";

  const navLinkClass = (active: boolean) =>
    cn(
      "flex min-h-10 items-center justify-center border-b-2 py-1 text-sm font-semibold transition-colors whitespace-nowrap",
      active
        ? "border-primary text-primary"
        : "border-transparent text-foreground hover:text-primary-dark",
    );

  const mobileNavLinkClass = (active: boolean) =>
    cn(
      "flex min-h-11 items-center rounded-md border-l-2 px-3 py-2 text-sm font-semibold transition-colors",
      active
        ? "border-primary bg-surface-subtle text-primary"
        : "border-transparent text-foreground hover:bg-surface-subtle hover:text-primary-dark",
    );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-1.5 sm:px-6 lg:flex lg:justify-between lg:gap-6 lg:px-8">
          <Link
            to="/"
            className="grid w-full min-w-0 max-w-[20rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:max-w-[26rem] sm:gap-5 lg:w-[29rem] lg:shrink-0"
            aria-label="Inicio — Repositorio Digital del IDEAD, Universidad del Tolima"
          >
            <img
              src={utLogo.url}
              alt="Universidad del Tolima"
              className="h-10 w-full min-w-0 object-contain sm:h-11 lg:h-14"
            />
            <span aria-hidden="true" className="h-8 w-px shrink-0 bg-border sm:h-9 lg:h-11" />
            <img
              src={ideadLogo.url}
              alt="IDEAD en los Territorios"
              className="h-10 w-full min-w-0 object-contain sm:h-11 lg:h-14"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 lg:flex lg:shrink-0"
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
            <Link to="/como-filtrar" className={navLinkClass(isFilterGuide)}>
              Cómo filtrar
            </Link>
          </nav>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="h-10 w-10 shrink-0 rounded-md text-foreground hover:bg-surface-subtle hover:text-primary-dark lg:hidden [&_svg]:size-5"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-primary-nav"
            aria-label="Navegación móvil"
            className="border-t border-border bg-background px-4 py-2 sm:px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass(isHome)}
              >
                Inicio
              </Link>
              <Link
                to="/catalogo"
                search={{ tipo: "OVA" }}
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass(isOva)}
              >
                OVA
              </Link>
              <Link
                to="/catalogo"
                search={{ tipo: "Práctica pedagógica" }}
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass(isPracticas)}
              >
                Prácticas Pedagógicas
              </Link>
              <Link
                to="/como-filtrar"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileNavLinkClass(isFilterGuide)}
              >
                Cómo filtrar
              </Link>
            </div>
          </nav>
        )}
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
