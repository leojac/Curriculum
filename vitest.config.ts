import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const ruta = (relativa: string) => fileURLToPath(new URL(relativa, import.meta.url));

// Los alias deben coincidir con tsconfig.json y eslint.config.js
export default defineConfig({
  resolve: {
    alias: {
      '@data': ruta('./src/data'),
      '@shared': ruta('./src/shared'),
      '@components': ruta('./src/components'),
      '@layouts': ruta('./src/layouts'),
      '@assets': ruta('./src/assets'),
      '@styles': ruta('./src/styles'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      // "text" imprime la tabla de cobertura en la terminal al correr verify
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/*.d.ts'],
      // Umbrales graduales: súbelos conforme crezca el proyecto, nunca los bajes
      thresholds: {
        statements: 80,
        branches: 70,
        functions: 80,
        lines: 80,
      },
    },
  },
});
