import { describe, expect, it } from 'vitest';
import { nextTheme, parseTheme } from './theme';

describe('parseTheme', () => {
  it('acepta solo temas válidos', () => {
    expect(parseTheme('claro')).toBe('claro');
    expect(parseTheme('oscuro')).toBe('oscuro');
    expect(parseTheme('otro')).toBeNull();
    expect(parseTheme('')).toBeNull();
    expect(parseTheme(null)).toBeNull();
    expect(parseTheme(undefined)).toBeNull();
  });
});

describe('nextTheme', () => {
  it('alterna entre claro y oscuro', () => {
    expect(nextTheme('claro')).toBe('oscuro');
    expect(nextTheme('oscuro')).toBe('claro');
  });

  it('sin tema definido pasa a oscuro', () => {
    expect(nextTheme(null)).toBe('oscuro');
    expect(nextTheme(undefined)).toBe('oscuro');
  });
});
