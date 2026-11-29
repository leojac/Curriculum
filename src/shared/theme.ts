export type Theme = 'claro' | 'oscuro';

export const THEME_KEY = 'tema';

/** Devuelve el tema si es válido; null en cualquier otro caso (valor corrupto, vacío, etc.). */
export function parseTheme(valor: string | null | undefined): Theme | null {
  return valor === 'claro' || valor === 'oscuro' ? valor : null;
}

/** Alterna el tema. Sin tema definido, el siguiente es "oscuro". */
export function nextTheme(actual: Theme | null | undefined): Theme {
  return actual === 'oscuro' ? 'claro' : 'oscuro';
}
