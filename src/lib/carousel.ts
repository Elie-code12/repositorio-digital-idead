export function wrapCarouselIndex(index: number, total: number) {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getCircularOffset(index: number, activeIndex: number, total: number) {
  if (total <= 0) return 0;
  let offset = index - activeIndex;
  const half = total / 2;
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}
