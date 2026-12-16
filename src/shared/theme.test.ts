import { describe, expect, it } from 'vitest';
import { parseTheme, readTheme, resolveTheme } from './theme';

describe('parseTheme', () => {
  it('acepta los tres modos', () => {
    expect(parseTheme('sistema')).toBe('sistema');
    expect(parseTheme('claro')).toBe('claro');
    expect(parseTheme('oscuro')).toBe('oscuro');
  });

  it('usa el sistema si el valor no es válido', () => {
    expect(parseTheme('otro')).toBe('sistema');
    expect(parseTheme('')).toBe('sistema');
    expect(parseTheme(null)).toBe('sistema');
    expect(parseTheme(undefined)).toBe('sistema');
  });
});

describe('resolveTheme', () => {
  it('en modo sistema sigue al sistema operativo', () => {
    expect(resolveTheme('sistema', true)).toBe('oscuro');
    expect(resolveTheme('sistema', false)).toBe('claro');
  });

  it('la elección manual prevalece', () => {
    expect(resolveTheme('claro', true)).toBe('claro');
    expect(resolveTheme('oscuro', false)).toBe('oscuro');
  });
});

describe('readTheme', () => {
  it('lee la preferencia guardada', () => {
    expect(readTheme(() => 'oscuro')).toBe('oscuro');
  });

  it('usa el sistema si el almacenamiento está bloqueado', () => {
    expect(
      readTheme(() => {
        throw new Error('bloqueado');
      }),
    ).toBe('sistema');
  });
});
