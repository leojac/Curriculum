import { describe, expect, it } from 'vitest';
import { experiencia, perfil, proyectos, tecnologias } from './cv';

const esUrlValida = (url: string) => url.startsWith('/') || /^https?:\/\//.test(url);

describe('datos del CV', () => {
  it('el perfil tiene los campos básicos', () => {
    expect(perfil.nombre).not.toBe('');
    expect(perfil.descripcion).not.toBe('');
    expect(perfil.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(perfil.telefono).not.toBe('');
    expect(perfil.ubicacion).not.toBe('');
  });

  it('los links son internos (/) o http(s)', () => {
    for (const link of perfil.links) {
      expect(link.nombre).not.toBe('');
      expect(esUrlValida(link.url)).toBe(true);
    }
  });

  it('cada experiencia tiene puesto, fecha con año y al menos un punto', () => {
    expect(experiencia.length).toBeGreaterThan(0);
    for (const item of experiencia) {
      expect(item.puesto).not.toBe('');
      expect(item.fecha).toMatch(/\d{4}/);
      expect(item.resumen).not.toBe('');
      expect(item.puntos.length).toBeGreaterThan(0);
    }
  });

  it('cada proyecto tiene título, tags y url válida', () => {
    for (const proyecto of proyectos) {
      expect(proyecto.titulo).not.toBe('');
      expect(proyecto.tags.length).toBeGreaterThan(0);
      if (proyecto.url) expect(esUrlValida(proyecto.url)).toBe(true);
    }
  });

  it('las tecnologías no se repiten', () => {
    expect(new Set(tecnologias).size).toBe(tecnologias.length);
  });
});
