import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { ChevronLeft, ChevronRight, LoaderCircle, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PdfViewer({ url }: { url: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [pageText, setPageText] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;
    setError("");
    setLoading(true);
    setPdf(null);
    setPageNumber(1);
    void (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        const response = await fetch(url, { credentials: "same-origin" });
        if (!response.ok) {
          throw new Error(`No se pudo descargar el PDF (${response.status}).`);
        }
        const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
        if (contentType.includes("text/html")) {
          throw new Error("La ubicación del PDF no está disponible.");
        }
        const data = await response.arrayBuffer();
        if (data.byteLength === 0) {
          throw new Error("El PDF está vacío.");
        }
        const task = pdfjs.getDocument({ data });
        destroy = () => {
          void task.destroy();
        };
        const document = await task.promise;
        if (!cancelled) setPdf(document);
      } catch {
        if (!cancelled) {
          setError("No se pudo cargar el PDF.");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [url, retry]);

  useEffect(() => {
    if (!pdf) return;
    let cancelled = false;
    let renderTask: RenderTask | undefined;
    setLoading(true);
    setPageText("");
    void (async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas unavailable");
        const viewport = page.getViewport({ scale: (1.7 * zoom) / 100 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        renderTask = page.render({ canvas, canvasContext: context, viewport });
        await renderTask.promise;
        const text = await page.getTextContent();
        if (!cancelled) {
          setPageText(text.items.map((item) => ("str" in item ? item.str : "")).join(" "));
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError("No se pudo mostrar esta página.");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, zoom]);

  return (
    <section aria-label="Documento PDF" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-2">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Página anterior"
            title="Página anterior"
            disabled={!pdf || pageNumber === 1}
            onClick={() => setPageNumber((n) => n - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span
            aria-live="polite"
            className="min-w-24 text-center text-sm tabular-nums text-foreground"
          >
            {pdf ? `${pageNumber} / ${pdf.numPages}` : "— / —"}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label="Página siguiente"
            title="Página siguiente"
            disabled={!pdf || pageNumber === pdf.numPages}
            onClick={() => setPageNumber((n) => n + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Reducir zoom"
            title="Reducir zoom"
            disabled={zoom <= 75}
            onClick={() => setZoom((n) => n - 25)}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="min-w-12 text-center text-sm tabular-nums text-muted-foreground">
            {zoom}%
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Ampliar zoom"
            title="Ampliar zoom"
            disabled={zoom >= 200}
            onClick={() => setZoom((n) => n + 25)}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {error ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 py-12 text-sm text-muted-foreground"
        >
          <p>{error}</p>
          <Button variant="outline" onClick={() => setRetry((n) => n + 1)}>
            Reintentar
          </Button>
        </div>
      ) : (
        <div
          aria-busy={loading}
          className="relative mt-4 min-h-64 overflow-auto border border-border bg-surface-subtle"
        >
          {loading && (
            <p
              role="status"
              className="absolute inset-x-0 top-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"
            >
              <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" />
              Cargando PDF…
            </p>
          )}
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Página ${pageNumber} del documento`}
            className={
              zoom > 100
                ? "mx-auto block h-auto max-w-none"
                : "mx-auto block h-auto w-full max-w-4xl"
            }
          />
          <p className="sr-only">{pageText}</p>
        </div>
      )}
    </section>
  );
}
