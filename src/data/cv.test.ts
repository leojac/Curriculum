import { describe, expect, it } from 'vitest';
import { experiencia, habilidades, perfil, proyectos, proyectosProfesionales } from './cv';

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

  it('cada proyecto tiene título, tags, links válidos e imágenes con alt', () => {
    for (const proyecto of [...proyectos, ...proyectosProfesionales]) {
      expect(proyecto.titulo).not.toBe('');
      expect(proyecto.tags.length).toBeGreaterThan(0);
      if (proyecto.githubUrl) expect(esUrlValida(proyecto.githubUrl)).toBe(true);
      if (proyecto.demoUrl) expect(esUrlValida(proyecto.demoUrl)).toBe(true);
      for (const imagen of proyecto.imagenes ?? []) {
        expect(esUrlValida(imagen.src)).toBe(true);
        expect(imagen.alt).not.toBe('');
      }
    }
  });

  it('las habilidades no se repiten dentro de un mismo grupo', () => {
    for (const grupo of habilidades) {
      expect(new Set(grupo.items).size).toBe(grupo.items.length);
    }
  });
});
