import { describe, expect, it } from "vitest";
import { getCircularOffset, wrapCarouselIndex } from "@/lib/carousel";

describe("Carrusel infinito de recursos recientes", () => {
  it("continúa del último recurso al primero", () => {
    expect(wrapCarouselIndex(5, 5)).toBe(0);
  });

  it("vuelve del primer recurso al último", () => {
    expect(wrapCarouselIndex(-1, 5)).toBe(4);
  });

  it("mantiene el primer recurso a la derecha cuando el último está activo", () => {
    expect(getCircularOffset(0, 4, 5)).toBe(1);
  });

  it("mantiene el último recurso a la izquierda cuando el primero está activo", () => {
    expect(getCircularOffset(4, 0, 5)).toBe(-1);
  });
});
