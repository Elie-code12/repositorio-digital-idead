import { Download, Eye } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { RepositoryResource } from "@/data/resources";

export function ResourceFileActions({
  resource,
  showView = true,
}: {
  resource: RepositoryResource;
  showView?: boolean;
}) {
  const file = resource.file;
  const [downloading, setDownloading] = useState(false);
  if (!file) return null;
  const downloadUrl = file.downloadUrl;
  const filename = file.filename;

  async function downloadFile() {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(downloadUrl, { credentials: "same-origin" });
      if (!response.ok) throw new Error(`Error ${response.status}`);
      const blob = await response.blob();
      if (blob.size === 0 || blob.type.includes("text/html")) {
        throw new Error("El archivo no está disponible");
      }

      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      window.location.assign(downloadUrl);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {showView && (
        <Button asChild className="h-auto min-h-11 gap-2 whitespace-normal px-4 py-3 shadow-none">
          <Link to="/consulta/$id" params={{ id: resource.id }}>
            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            Ver en línea
          </Link>
        </Button>
      )}
      <Button
        variant="outline"
        className="h-auto min-h-11 gap-2 whitespace-normal px-4 py-3 shadow-none"
        disabled={downloading}
        onClick={() => void downloadFile()}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        {downloading
          ? "Preparando descarga…"
          : file.kind === "html"
            ? "Descargar ZIP"
            : "Descargar PDF"}
      </Button>
    </div>
  );
}
