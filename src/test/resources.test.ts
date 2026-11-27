import { describe, expect, it } from "vitest";
import { DEWEY_CLASSES, RESOURCES, filterResources, getRelatedResources } from "@/data/resources";

describe("Repositorio IDEAD — datos y filtros", () => {
  it("incluye únicamente los 5 recursos con enlace o archivo real entregado", () => {
    expect(RESOURCES).toHaveLength(5);
    expect(RESOURCES.filter((r) => r.type === "OVA")).toHaveLength(3);
    expect(RESOURCES.filter((r) => r.type === "Práctica pedagógica")).toHaveLength(2);

    for (const resource of RESOURCES) {
      expect(Boolean(resource.externalUrl || resource.file)).toBe(true);
    }

    expect(RESOURCES[0]?.identifier).toBe("UT-IDEAD-OVA-2026-001");
    expect(RESOURCES[0]?.externalUrl).toBe(
      "https://sites.google.com/ut.edu.co/ova-diana-roxana-navarro/introducci%C3%B3n",
    );
    expect(RESOURCES[1]?.identifier).toBe("UT-IDEAD-OVA-2026-002");
    expect(RESOURCES[1]?.externalUrl).toBe(
      "https://sites.google.com/ut.edu.co/inglesenmovimiento/home?authuser=0",
    );
    expect(RESOURCES[2]?.identifier).toBe("UT-IDEAD-PP-2026-001");
    expect(RESOURCES[2]?.externalUrl).toBe(
      "https://practicaspedagogicasyady.netlify.app/html/institucion-educativa-bilbao-sede-ilusion",
    );
  });

  it("expone las 10 clases principales de Dewey (000 a 900)", () => {
    expect(DEWEY_CLASSES.map((c) => c.code)).toEqual([
      "000",
      "100",
      "200",
      "300",
      "400",
      "500",
      "600",
      "700",
      "800",
      "900",
    ]);
  });

  it("mantiene solo descriptores temáticos en las palabras clave", () => {
    const noTematicas = new Set([
      "ova",
      "idead",
      "html",
      "html5",
      "pdf",
      "enlace web",
      "práctica pedagógica",
    ]);

    for (const resource of RESOURCES) {
      expect(resource.keywords.length).toBeGreaterThanOrEqual(3);
      for (const keyword of resource.keywords) {
        expect(noTematicas.has(keyword.toLowerCase())).toBe(false);
      }
    }
  });

  it("combina filtros de tipo, Dewey, CAT, formato, año, palabra clave y texto libre", () => {
    expect(filterResources(RESOURCES, { tipo: "OVA", dewey: "300" })).toHaveLength(1);
    expect(
      filterResources(RESOURCES, {
        tipo: "Práctica pedagógica",
        cat: "Chaparral",
        anio: "2026",
      })[0]?.identifier,
    ).toBe("UT-IDEAD-PP-2026-001");
    expect(filterResources(RESOURCES, { formato: "PDF" })).toHaveLength(1);
    expect(filterResources(RESOURCES, { tag: "Planadas" })[0]?.identifier).toBe(
      "UT-IDEAD-PP-2026-001",
    );
    expect(filterResources(RESOURCES, { q: "Diana Roxana" })[0]?.identifier).toBe(
      "UT-IDEAD-OVA-2026-001",
    );
  });

  it("resuelve relaciones válidas para cada recurso", () => {
    for (const resource of RESOURCES) {
      const related = getRelatedResources(resource);
      expect(related.length).toBeGreaterThan(0);
    }
  });

  it("ofrece consulta HTML y descarga ZIP del OVA de investigación", () => {
    const resource = RESOURCES.find((item) => item.id === "ut-idead-ova-investigacion");
    expect(resource?.file?.kind).toBe("html");
    expect(resource?.file?.onlineUrl).toBe("/ovas/investigacion/index.html");
    expect(resource?.file?.filename).toBe("ova-investigacion.zip");
    expect(resource?.file?.downloadUrl).toMatch(/^\/__l5e\/assets-v1\/[^/]+\/investigacion\.zip$/);
  });

  it("ofrece el mismo PDF original para consulta y descarga de la práctica preescolar", () => {
    const resource = RESOURCES.find((item) => item.id === "ut-idead-pp-didactica-preescolar");
    expect(resource?.file?.kind).toBe("pdf");
    expect(resource?.file?.filename).toBe("didactica-en-edad-preescolar.pdf");
    expect(resource?.file?.onlineUrl).toMatch(
      /^\/__l5e\/assets-v1\/[^/]+\/didactica-preescolar\.pdf$/,
    );
    expect(resource?.file?.downloadUrl).toBe(resource?.file?.onlineUrl);
  });

  it("mantiene las relaciones recíprocas: si A menciona a B, B menciona a A", () => {
    for (const resource of RESOURCES) {
      for (const related of getRelatedResources(resource)) {
        expect(related.relatedIds).toContain(resource.id);
      }
    }
  });

  it("asigna una imagen real de vista previa a cada recurso", () => {
    for (const resource of RESOURCES) {
      expect(resource.image?.url).toMatch(/^\/__l5e\/assets-v1\/[^/]+\/[^/]+\.png$/);
      expect(resource.image?.alt.trim().length).toBeGreaterThan(0);
    }
  });
});
