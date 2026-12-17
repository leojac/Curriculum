import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';
import { normalizeBaseHref } from './src/shared/config/base';

// Astro lee esta configuración antes de cargar .env: se carga aquí sin pisar variables ya
// definidas (las de la terminal, CI o Docker ganan).
if (existsSync('.env')) process.loadEnvFile();

// BASE_HREF permite publicar el sitio bajo un subpath (ej. /mi-cv/). Por defecto vive en "/".
export default defineConfig({
  // Dirección pública: la usan la URL canónica y la imagen al compartir.
  site: 'https://curriculum.leonardomorjac.workers.dev/',
  base: normalizeBaseHref(process.env.BASE_HREF),
  // Puerto asignado al proyecto; se cambia en .env con DEV_PORT.
  server: { port: Number(process.env.DEV_PORT) || 4321 },
  vite: {
    server: { strictPort: true },
    preview: { strictPort: true },
    // Sin scripts empaquetados en línea: la CSP solo necesita el hash del script de tema.
    build: { assetsInlineLimit: 0 },
  },
});
