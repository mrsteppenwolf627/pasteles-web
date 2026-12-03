// Dimensiones reales de una imagen de Sanity a partir de su referencia (image-<id>-<W>x<H>-<ext>).
export function sanityDims(img: any, width: number): { width: number; height: number } {
  const ref: string = img?._ref || img?.asset?._ref || img?._id || '';
  const m = ref.match(/-(\d+)x(\d+)-/);
  if (!m) return { width, height: width };
  return { width, height: Math.round((width * Number(m[2])) / Number(m[1])) };
}
