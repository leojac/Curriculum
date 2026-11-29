/**
 * Normaliza un base href: siempre empieza y termina con "/".
 * "" | "/" | undefined → "/"      "mi-cv" | "/mi-cv" → "/mi-cv/"
 */
export function normalizeBaseHref(value?: string | null): string {
  const segmentos = (value ?? '').trim().split('/').filter(Boolean);
  return segmentos.length === 0 ? '/' : `/${segmentos.join('/')}/`;
}

// URLs que no deben recibir el prefijo del base path (https:, mailto:, //cdn, #ancla)
const URL_EXTERNA = /^([a-z][a-z0-9+.-]*:|\/\/|#)/i;

/**
 * Antepone el base path a una ruta interna (ej. "/foto.webp" → "/mi-cv/foto.webp").
 * Usar siempre para assets y links internos, para que funcionen en "/" y en un subpath.
 */
export function withBase(ruta: string, base: string = import.meta.env.BASE_URL): string {
  if (URL_EXTERNA.test(ruta)) return ruta;
  return `${normalizeBaseHref(base)}${ruta.replace(/^\/+/, '')}`;
}
