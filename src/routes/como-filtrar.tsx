import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  CalendarDays,
  Download,
  Eye,
  FileText,
  Lightbulb,
  Monitor,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/como-filtrar")({
  head: () => ({
    meta: [
      { title: "Cómo encontrar recursos — Repositorio Digital del IDEAD" },
      {
        name: "description",
        content:
          "Guía ilustrada para buscar y filtrar Objetos Virtuales de Aprendizaje y Prácticas Pedagógicas en el Repositorio Digital del IDEAD.",
      },
      { property: "og:title", content: "Cómo encontrar recursos — Repositorio Digital del IDEAD" },
      {
        property: "og:description",
        content:
          "Aprende a buscar recursos, elegir filtros y consultar fichas en el Repositorio Digital del IDEAD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FilterGuidePage,
});

function StudentIllustration() {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-labelledby="student-illustration-title"
      className="mx-auto h-auto w-full max-w-[34rem]"
    >
      <title id="student-illustration-title">Estudiante consultando el repositorio en su portátil</title>
      <path
        d="M75 186c-8-69 42-132 117-140 52-6 79 20 123 12 53-10 91-25 151 3 66 31 109 98 99 161-12 77-86 104-193 105-119 1-282-33-297-141Z"
        fill="#F8E9DF"
      />
      <circle cx="488" cy="93" r="31" fill="#F2D5CE" />
      <path d="M108 108c27-25 55-32 78-29" fill="none" stroke="#DDAFA4" strokeLinecap="round" strokeWidth="4" />
      <path d="m454 61 5 12 13 2-10 8 3 13-11-7-11 7 3-13-10-8 13-2 5-12Z" fill="#D9A94F" />
      <path d="M140 267V170" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="5" />
      <path d="M140 194c-26-13-38-33-32-53 24 6 39 22 39 44" fill="#9BAF8A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M141 219c24-14 34-32 28-50-22 8-34 24-34 42" fill="#C5CFAE" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M113 266h55l-7 14h-41l-7-14Z" fill="#D99B76" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M247 204c-28 3-42 23-39 49l8 24h202l10-65c2-13-9-24-22-25l-159 17Z" fill="#E5B49B" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M260 146c-3-34 17-62 51-65 33-3 56 19 58 51 3 34-17 58-48 61-32 3-58-15-61-47Z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M267 124c-2-29 17-51 43-53 26-2 44 14 49 37-14-10-23-20-26-32-12 15-31 25-66 28v20Z" fill="#402D2A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M274 137c9-7 18-9 27-6m25-2c7 0 13 3 17 8" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="3" />
      <circle cx="292" cy="144" r="2.8" fill="#6A1017" />
      <circle cx="335" cy="142" r="2.8" fill="#6A1017" />
      <path d="M304 160c8 7 17 7 24 0" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="3" />
      <path d="M251 187c-14 13-21 27-21 43m117-45c21 9 29 24 32 43" fill="none" stroke="#6A1017" strokeLinecap="round" strokeWidth="4" />
      <path d="M109 276h424v26H109z" fill="#D9A94F" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M156 302v23m329-23v23" stroke="#6A1017" strokeLinecap="round" strokeWidth="5" />
      <path d="M182 242h75v15h-75z" fill="#F2D5CE" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M188 226h66v16h-66z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M195 210h52v16h-52z" fill="#E7C77F" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M347 191h131v82H347z" fill="#FFF9F2" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="m332 273 161 0-19 15H350l-18-15Z" fill="#D7D1C8" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M376 219c13-14 32-14 45 0 13-14 32-14 45 0v28h-90v-28Z" fill="#F2D5CE" />
      <path d="M391 243h60" stroke="#9E1B26" strokeLinecap="round" strokeWidth="4" />
      <path d="M369 255h87" stroke="#D8B9A7" strokeLinecap="round" strokeWidth="3" />
      <path d="M369 255c-14-13-26-18-39-15-9 3-14 11-10 17 5 8 18 7 30 9m112-11c14-9 28-10 37-3 7 5 6 13-1 17-8 5-19 1-29-2" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="4" />
      <path d="M522 266v-53m0 14c-19-4-30-15-31-31 18 1 30 10 34 25m-3 26c17-11 26-25 22-41-17 7-25 19-25 34" fill="#9BAF8A" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
      <path d="M501 266h44l-5 12h-34l-5-12Z" fill="#C77C59" stroke="#6A1017" strokeLinejoin="round" strokeWidth="3" />
    </svg>
  );
}

type DigitalNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  shape: "dot" | "square" | "ring";
};

function DigitalNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTimestamp = 0;
    const nodes: DigitalNode[] = Array.from({ length: 40 }, (_, index) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 5 + Math.random() * 10;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.5 + Math.random() * 1.5,
        shape: index % 3 === 0 ? "dot" : index % 3 === 1 ? "square" : "ring",
      };
    });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      const previousWidth = width;
      const previousHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (previousWidth && previousHeight) {
        nodes.forEach((node) => {
          node.x = (node.x / previousWidth) * width;
          node.y = (node.y / previousHeight) * height;
        });
      }
    };

    const draw = (timestamp: number) => {
      const elapsed = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.05) : 0;
      lastTimestamp = timestamp;
      context.clearRect(0, 0, width, height);

      nodes.forEach((node) => {
        node.x += node.vx * elapsed;
        node.y += node.vy * elapsed;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        node.x = Math.max(0, Math.min(width, node.x));
        node.y = Math.max(0, Math.min(height, node.y));
      });

      for (let first = 0; first < nodes.length; first += 1) {
        const node = nodes[first];
        if (!node) continue;

        for (let second = first + 1; second < nodes.length; second += 1) {
          const neighbor = nodes[second];
          if (!neighbor) continue;
          const dx = node.x - neighbor.x;
          const dy = node.y - neighbor.y;
          if (dx * dx + dy * dy > 145 * 145) continue;

          context.beginPath();
          context.strokeStyle =
            (first + second) % 2 === 0
              ? "rgba(179, 0, 0, 0.18)"
              : "rgba(255, 191, 191, 0.2)";
          context.lineWidth = 0.8;
          context.moveTo(node.x, node.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }
      }

      nodes.forEach((node, index) => {
        context.beginPath();
        context.fillStyle =
          index % 2 === 0 ? "rgba(179, 0, 0, 0.22)" : "rgba(255, 191, 191, 0.25)";
        context.strokeStyle = "rgba(179, 0, 0, 0.2)";
        if (node.shape === "square") {
          context.fillRect(
            node.x - node.radius,
            node.y - node.radius,
            node.radius * 2,
            node.radius * 2,
          );
        } else {
          context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          if (node.shape === "ring") context.stroke();
          else context.fill();
        }
      });

      if (!reduceMotion) frameId = window.requestAnimationFrame(draw);
    };

    const handleResize = () => {
      resize();
      if (reduceMotion) {
        window.cancelAnimationFrame(frameId);
        frameId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    frameId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function revealStateClass(isVisible: boolean) {
  return isVisible
    ? "translate-y-0 scale-100 opacity-100"
    : "translate-y-6 scale-[0.98] opacity-0";
}

function FilterGuidePage() {
  const firstStep = useScrollReveal<HTMLLIElement>();
  const secondStep = useScrollReveal<HTMLLIElement>();
  const thirdStep = useScrollReveal<HTMLLIElement>();
  const fourthStep = useScrollReveal<HTMLLIElement>();
  const noteReveal = useScrollReveal<HTMLElement>();

  return (
    <div
      className="relative isolate min-h-full overflow-hidden bg-[#FAF6F0] px-4 py-8 sm:px-6 sm:py-12"
      style={{
        backgroundImage: "radial-gradient(rgba(106, 16, 23, 0.06) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <DigitalNetworkBackground />
      <article className="relative z-10 mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-[#E8D8CF] bg-[#FFFCF8] shadow-[0_24px_70px_rgba(106,16,23,0.10)]">
        <div
          aria-hidden="true"
          className="h-1.5 bg-gradient-to-r from-[#F2D5CE] via-[#9E1B26] to-[#F2D5CE]"
        />
        <div className="px-5 pb-8 pt-9 sm:px-10 sm:pb-12 sm:pt-12">
          <header className="text-center">
            <h1 className="mx-auto mt-5 max-w-xl font-serif text-3xl leading-tight text-[#6A1017] sm:text-4xl">
              Guía paso a paso: ¿Cómo encontrar lo que buscas?
            </h1>
            <p className="mt-3 font-serif text-lg italic text-[#9E1B26] sm:text-xl">
              Aprende a navegar el Repositorio IDEAD
            </p>
            <div className="mx-auto mt-3 h-px w-16 bg-[#D9A99A]" />
          </header>

          <div className="relative mx-auto mt-5 max-w-lg sm:mt-7">
            <div
              aria-hidden="true"
              className="absolute -left-2 top-1/3 h-12 w-12 rounded-full bg-[#F2D5CE]/60 blur-xl sm:-left-5"
            />
            <StudentIllustration />
          </div>

          <div className="relative mt-3 sm:mt-5">
            <div
              aria-hidden="true"
              className="absolute bottom-10 left-[1.2rem] top-8 border-l-2 border-dotted border-[#D9A99A]"
            />
            <ol className="relative space-y-4 sm:space-y-5">
              <li ref={firstStep.ref} className="group relative pl-12 sm:pl-14">
                <StepNumber number="1" isVisible={firstStep.isVisible} delay={0} />
                <section
                  className={`rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:p-5 ${revealStateClass(firstStep.isVisible)}`}
                  style={{ transitionDelay: firstStep.isVisible ? "120ms" : "0ms" }}
                >
                  <StepHeading
                    title="Explora o busca"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Escribe un título, tema, autor o palabra clave en el buscador principal.
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-4 flex min-w-0 items-center gap-2 rounded-xl border border-[#E6D8CF] bg-[#FBF8F3] px-3 py-2.5 text-xs text-[#8B7B73] sm:text-sm"
                  >
                    <span className="min-w-0 flex-1 truncate">
                      Título, tema, autor o palabra clave
                    </span>
                    <Search className="h-4 w-4 shrink-0 text-[#9E1B26]" />
                  </div>
                </section>
              </li>

              <li ref={secondStep.ref} className="group relative pl-12 sm:pl-14">
                <StepNumber number="2" isVisible={secondStep.isVisible} delay={100} />
                <section
                  className={`rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:p-5 ${revealStateClass(secondStep.isVisible)}`}
                  style={{ transitionDelay: secondStep.isVisible ? "220ms" : "0ms" }}
                >
                  <StepHeading
                    icon={<BookOpen className="h-4 w-4" />}
                    title="Define el tipo de recurso"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Elige qué quieres consultar. El catálogo habilitará los filtros especiales para
                    ese tipo de recurso.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="group/item flex items-start gap-3 rounded-2xl border border-[#F0D8CF] bg-[#FBF2EC] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9E1B26] shadow-sm transition-transform duration-300 group-hover/item:scale-110">
                        <Monitor className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-base text-[#6A1017]">
                          Objetos Virtuales de Aprendizaje
                        </h3>
                      </div>
                    </div>
                    <div className="group/item flex items-start gap-3 rounded-2xl border border-[#E9DFD1] bg-[#F8F5EC] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#9E1B26] shadow-sm transition-transform duration-300 group-hover/item:scale-110">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-serif text-base text-[#6A1017]">
                          Prácticas Pedagógicas
                        </h3>
                      </div>
                    </div>
                  </div>
                </section>
              </li>

              <li ref={thirdStep.ref} className="group relative pl-12 sm:pl-14">
                <StepNumber number="3" isVisible={thirdStep.isVisible} delay={200} />
                <section
                  className={`rounded-[1.5rem] border border-[#EADDD2] bg-white/80 p-4 shadow-[0_5px_18px_rgba(106,16,23,0.04)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:p-5 ${revealStateClass(thirdStep.isVisible)}`}
                  style={{ transitionDelay: thirdStep.isVisible ? "320ms" : "0ms" }}
                >
                  <StepHeading
                    icon={<SlidersHorizontal className="h-4 w-4" />}
                    title="Combina filtros clave"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Afina la búsqueda con los campos que mejor describen el recurso.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <FilterNote
                      label="Para OVA"
                      description="Área de conocimiento"
                      icon={<Monitor className="h-4 w-4" />}
                    />
                    <FilterNote
                      label="Para Prácticas"
                      description="CAT (Centros de Atención)"
                      icon={<Users className="h-4 w-4" />}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[#EADDD2] bg-[#FBF8F3] px-3 py-3">
                    <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#9E1B26]">
                      Comunes
                    </span>
                    <FilterChip icon={<FileText className="h-3.5 w-3.5" />} label="Formato" />
                    <FilterChip icon={<CalendarDays className="h-3.5 w-3.5" />} label="Año" />
                  </div>
                </section>
              </li>

              <li ref={fourthStep.ref} className="group relative pl-12 sm:pl-14">
                <StepNumber number="4" isVisible={fourthStep.isVisible} delay={300} />
                <section
                  className={`rounded-[1.5rem] border border-[#E9C9BE] bg-[#F9EAE2] p-4 shadow-[0_5px_18px_rgba(106,16,23,0.05)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none sm:p-5 ${revealStateClass(fourthStep.isVisible)}`}
                  style={{ transitionDelay: fourthStep.isVisible ? "420ms" : "0ms" }}
                >
                  <StepHeading
                    icon={<Download className="h-4 w-4" />}
                    title="¡Listo para consultar!"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-[#594A45]">
                    Visualiza la ficha para conocer cada recurso o descárgalo para revisarlo con
                    calma.
                  </p>
                  <Link
                    to="/catalogo"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#B30000] underline decoration-[#B30000]/35 underline-offset-4 transition-colors duration-300 hover:text-[#6A1017] hover:decoration-[#B30000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B30000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9EAE2]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    Catálogo
                  </Link>
                </section>
              </li>
            </ol>
          </div>

          <aside
            ref={noteReveal.ref}
            className={`ml-12 mt-5 flex items-start gap-3 rounded-2xl border border-[#E8D8CF] bg-[#FFF9F1] p-4 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:ml-14 sm:p-5 ${revealStateClass(noteReveal.isVisible)}`}
            style={{ transitionDelay: noteReveal.isVisible ? "120ms" : "0ms" }}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2D5CE] text-[#6A1017]">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="pt-1 text-sm leading-relaxed text-[#594A45]">
              <span className="font-bold text-[#6A1017]">¿Sin resultados?</span> Quita un filtro o
              dale a «Limpiar filtros» para volver a empezar.
            </p>
          </aside>

          <footer className="mt-8 flex items-center justify-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#A48679]">
            <span className="h-px w-8 bg-[#D9A99A]" />
            Explora · Lea · Aprenda
            <span className="h-px w-8 bg-[#D9A99A]" />
          </footer>
        </div>
      </article>
    </div>
  );
}

function StepNumber({
  number,
  isVisible,
  delay,
}: {
  number: string;
  isVisible: boolean;
  delay: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#FFFCF8] bg-[#9E1B26] font-serif text-lg font-bold text-white shadow-[0_0_0_1px_#D9A99A] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-md motion-reduce:transition-none ${revealStateClass(isVisible)}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
    >
      {number}
    </span>
  );
}

function StepHeading({
  icon,
  title,
}: {
  icon?: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="font-serif text-xl leading-tight text-[#6A1017] sm:text-2xl">{title}</h2>
      </div>
      {icon && (
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F0D8CF] bg-[#FBF2EC] text-[#9E1B26] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
        >
          {icon}
        </span>
      )}
    </div>
  );
}

function FilterNote({
  label,
  description,
  icon,
}: {
  label: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="group/item flex gap-3 rounded-xl border border-[#EADDD2] bg-[#FBF8F3] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F2D5CE] text-[#6A1017] transition-transform duration-300 group-hover/item:scale-110"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#9E1B26]">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-[#6A1017]">{description}</p>
      </div>
    </div>
  );
}

function FilterChip({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D8CF] bg-white px-3 py-1.5 text-xs font-semibold text-[#6A1017] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9A99A] hover:shadow-sm">
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
}
