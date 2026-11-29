import { describe, expect, it } from 'vitest';
import { normalizeBaseHref, withBase } from './base';

describe('normalizeBaseHref', () => {
  const casos: [string | null | undefined, string][] = [
    [undefined, '/'],
    [null, '/'],
    ['', '/'],
    ['   ', '/'],
    ['/', '/'],
    ['mi-cv', '/mi-cv/'],
    ['/mi-cv', '/mi-cv/'],
    ['/mi-cv/', '/mi-cv/'],
    ['//a//b//', '/a/b/'],
  ];

  it.each(casos)('normaliza %j como %s', (entrada, esperado) => {
    expect(normalizeBaseHref(entrada)).toBe(esperado);
  });
});

describe('withBase', () => {
  it('no cambia nada cuando el sitio vive en la raíz', () => {
    expect(withBase('/foto.webp', '/')).toBe('/foto.webp');
    expect(withBase('foto.webp', '/')).toBe('/foto.webp');
  });

  it('antepone el subpath a rutas internas', () => {
    expect(withBase('/foto.webp', '/mi-cv/')).toBe('/mi-cv/foto.webp');
    expect(withBase('cv.pdf', '/mi-cv')).toBe('/mi-cv/cv.pdf');
  });

  it('respeta URLs externas, correos y anclas', () => {
    expect(withBase('https://github.com/x', '/mi-cv/')).toBe('https://github.com/x');
    expect(withBase('mailto:a@b.com', '/mi-cv/')).toBe('mailto:a@b.com');
    expect(withBase('//cdn.example.com/a.js', '/mi-cv/')).toBe('//cdn.example.com/a.js');
    expect(withBase('#experiencia', '/mi-cv/')).toBe('#experiencia');
  });

  it('usa BASE_URL de Vite cuando no se pasa base', () => {
    expect(withBase('/foto.webp')).toBe(`${normalizeBaseHref(import.meta.env.BASE_URL)}foto.webp`);
  });
});
