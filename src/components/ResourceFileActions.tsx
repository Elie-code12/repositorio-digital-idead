import { Download, Eye } from "lucide-react";
import { Link } from "@tanstack/react-router";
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
  if (!file) return null;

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
        asChild
        variant="outline"
        className="h-auto min-h-11 gap-2 whitespace-normal px-4 py-3 shadow-none"
      >
        <a href={file.downloadUrl} download={file.filename}>
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          {file.kind === "html" ? "Descargar ZIP" : "Descargar PDF"}
        </a>
      </Button>
    </div>
  );
}
