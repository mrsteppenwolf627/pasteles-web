// Precios: se leen de Sanity (campo `price`/`precio`, p. ej. "Desde 40€" o 40). Nunca se inventa un precio.
export function parsePrice(raw: unknown): number | null {
  if (typeof raw === 'number' && isFinite(raw) && raw > 0) return raw;
  if (typeof raw === 'string') {
    const m = raw.replace(',', '.').match(/(\d+(?:\.\d+)?)/);
    if (m) {
      const n = parseFloat(m[1]);
      if (n > 0) return n;
    }
  }
  return null;
}

/** "Desde 40 €" o cadena vacía si no hay precio real. */
export function formatPrice(raw: unknown): string {
  const n = parsePrice(raw);
  return n === null ? '' : `Desde ${n.toLocaleString('es-ES')} €`;
}
