import { defineConfig } from 'astro/config';
import { normalizeBaseHref } from './src/shared/config/base';

// BASE_HREF permite publicar el sitio bajo un subpath (ej. /mi-cv/). Por defecto vive en "/".
export default defineConfig({
  base: normalizeBaseHref(process.env.BASE_HREF),
});
