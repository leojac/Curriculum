import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export interface ImagenProyecto {
  src: string;
  alt: string;
}

const EXTENSIONES = /\.(webp|png|jpe?g|avif|gif|svg)$/i;
const PORTADA = /^portada\.[a-z0-9]+$/i;

/** public/proyectos, resuelto desde la raíz del proyecto (donde corre `astro dev` / `astro build`). */
const RAIZ_PUBLICA = join(process.cwd(), 'public', 'proyectos');

/**
 * Lee las imágenes de public/proyectos/<carpeta>/ y arma `portada` e `imagenes` solas.
 * Así solo hay que soltar los archivos en la carpeta: no hace falta editar cv.ts.
 *
 *  - Las fotos del carrusel se ordenan por nombre natural: 1, 2, 3 ... 10.
 *  - Un archivo llamado `portada.*` (ej. portada.webp) es solo la miniatura de la tarjeta.
 *    Sin él, la miniatura es la primera imagen.
 *  - Carpeta vacía o inexistente → no devuelve nada y el proyecto muestra su banner.
 *  - Texto alternativo: `alts` (opcional, uno por imagen, en el mismo orden) o, si falta,
 *    "<nombre> screenshot N".
 *
 * Uso dentro de un proyecto:  ...fotosDe('file-manager', 'File Manager', ['Main view', 'Upload dialog'])
 */
export function fotosDe(
  carpeta: string,
  nombre: string,
  alts: string[] = [],
  raiz: string = RAIZ_PUBLICA,
): { portada?: ImagenProyecto; imagenes?: ImagenProyecto[] } {
  const dir = join(raiz, carpeta);
  if (!existsSync(dir)) return {};

  const archivos = readdirSync(dir)
    .filter((archivo) => EXTENSIONES.test(archivo))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

  const archivoPortada = archivos.find((archivo) => PORTADA.test(archivo));
  const galeria = archivos.filter((archivo) => archivo !== archivoPortada);

  const imagenes = galeria.map((archivo, index) => ({
    src: `/proyectos/${carpeta}/${archivo}`,
    alt: alts[index] ?? `${nombre} screenshot ${index + 1}`,
  }));

  const portada = archivoPortada
    ? { src: `/proyectos/${carpeta}/${archivoPortada}`, alt: `${nombre} cover` }
    : undefined;

  return {
    ...(portada && { portada }),
    ...(imagenes.length > 0 && { imagenes }),
  };
}
