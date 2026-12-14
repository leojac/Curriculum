import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fotosDe } from './fotos';

function crearRaiz(carpeta: string, archivos: string[]): string {
  const raiz = mkdtempSync(join(tmpdir(), 'proyectos-'));
  mkdirSync(join(raiz, carpeta));
  for (const archivo of archivos) writeFileSync(join(raiz, carpeta, archivo), '');
  return raiz;
}

describe('fotosDe', () => {
  it('ordena las imágenes de forma natural y ignora archivos que no son imagen', () => {
    const raiz = crearRaiz('demo', ['10.webp', '2.webp', '1.webp', '.gitkeep', 'notas.txt']);

    const { imagenes, portada } = fotosDe('demo', 'Demo', [], raiz);

    expect(imagenes?.map((i) => i.src)).toEqual([
      '/proyectos/demo/1.webp',
      '/proyectos/demo/2.webp',
      '/proyectos/demo/10.webp',
    ]);
    expect(portada).toBeUndefined();
  });

  it('usa portada.* solo como miniatura y no la mete al carrusel', () => {
    const raiz = crearRaiz('demo', ['portada.png', '1.webp']);

    const { imagenes, portada } = fotosDe('demo', 'Demo', [], raiz);

    expect(portada?.src).toBe('/proyectos/demo/portada.png');
    expect(imagenes).toHaveLength(1);
  });

  it('usa los alts dados y genera uno por defecto para el resto', () => {
    const raiz = crearRaiz('demo', ['1.webp', '2.webp']);

    const { imagenes } = fotosDe('demo', 'Demo', ['Main view'], raiz);

    expect(imagenes?.map((i) => i.alt)).toEqual(['Main view', 'Demo screenshot 2']);
  });

  it('devuelve un objeto vacío si la carpeta no existe o no tiene imágenes', () => {
    const raiz = crearRaiz('vacia', ['.gitkeep']);

    expect(fotosDe('vacia', 'Vacía', [], raiz)).toEqual({});
    expect(fotosDe('no-existe', 'Nada', [], raiz)).toEqual({});
  });
});
