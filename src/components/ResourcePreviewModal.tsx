import { FileText, Globe } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { RepositoryResource } from "@/data/resources";

interface ResourcePreviewModalProps {
  resource: RepositoryResource;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResourcePreviewModal({
  resource,
  open,
  onOpenChange,
}: ResourcePreviewModalProps) {
  const isPdf = resource.formats.includes("PDF");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display text-lg text-foreground">
            {isPdf ? (
              <FileText className="h-5 w-5 shrink-0 text-primary" />
            ) : (
              <Globe className="h-5 w-5 shrink-0 text-primary" />
            )}
            <span>Vista previa del recurso</span>
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {resource.formatSizeAccess}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto rounded-md border border-border bg-surface-subtle p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {isPdf ? "Documento PDF — Simulación de consulta" : "Recurso HTML — Simulación de consulta"}
          </p>

          {resource.previewSections && resource.previewSections.length > 0 ? (
            <div className="space-y-4">
              {resource.previewSections.map((section) => (
                <div key={section.heading} className="rounded-md border border-border bg-background p-4">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    {section.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Este recurso corresponde a un registro de ejemplo del prototipo sin archivo externo vinculado.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}