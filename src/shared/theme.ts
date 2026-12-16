export const THEMES = ['sistema', 'claro', 'oscuro'] as const;
export type Theme = (typeof THEMES)[number];
export type ResolvedTheme = Exclude<Theme, 'sistema'>;

export const THEME_KEY = 'tema';

/** Devuelve la preferencia si es válida; "sistema" en cualquier otro caso (corrupta, vacía, etc.). */
export function parseTheme(valor: string | null | undefined): Theme {
  return THEMES.find((tema) => tema === valor) ?? 'sistema';
}

/** Tema que se pinta: la elección manual prevalece sobre la del sistema operativo. */
export function resolveTheme(preferencia: Theme, sistemaOscuro: boolean): ResolvedTheme {
  if (preferencia !== 'sistema') return preferencia;
  return sistemaOscuro ? 'oscuro' : 'claro';
}

/** `localStorage` puede no existir o lanzar (modo privado, datos bloqueados). */
export function readTheme(leer: () => string | null): Theme {
  try {
    return parseTheme(leer());
  } catch {
    return 'sistema';
  }
}
