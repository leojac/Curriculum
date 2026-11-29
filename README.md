# CV con Astro

Sitio estático de CV hecho con Astro y TypeScript. Todo el contenido está en `src/data/cv.ts`.

## Requisitos

- Node.js `>=22.19.0` (ver `.nvmrc`). Con una versión menor, `npm install` muestra avisos `EBADENGINE`.

## Primeros pasos

```bash
npm install        # genera package-lock.json (súbelo a Git)
npm run format     # una sola vez, para alinear el formato con Prettier
npm run dev        # http://localhost:4321
```

Después de la primera instalación usa `npm ci` para instalaciones reproducibles.

## Scripts

| Comando                 | Qué hace                                                      |
| ----------------------- | ------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo                                        |
| `npm run build`         | Typecheck + build a `dist/`                                   |
| `npm test`              | Pruebas                                                       |
| `npm run test:coverage` | Pruebas con tabla de cobertura y umbrales                     |
| `npm run check`         | ESLint, Stylelint, Prettier (solo revisa) y typecheck         |
| `npm run perf:check`    | Build + presupuesto de bundle                                 |
| `npm run verify`        | `check` + `test:coverage` + `perf:check` (lo mismo que en CI) |

`verify` no modifica archivos. Para corregir: `npm run lint:fix` y `npm run format`.

## Agregar contenido

- Experiencia, proyectos, tecnologías, links: edita `src/data/cv.ts`.
- Nueva sección: crea un componente en `src/components/`, impórtalo en `src/pages/index.astro`
  y agrega su link en `Nav.astro`.
- Lógica nueva (formatos, helpers): ponla en `src/shared/` con su `.test.ts`, así entra en la
  cobertura.
- Imágenes: optimízalas antes de ponerlas en `public/` (el presupuesto limita 200 KB por imagen).

## Subpath

Para publicar bajo un subpath (por ejemplo GitHub Pages en `/mi-cv/`):

```bash
BASE_HREF=/mi-cv/ npm run build
```

Los assets y links internos pasan por `withBase()`, así que funcionan en `/` y en el subpath.

## Docker

```bash
docker build --target production --build-arg BASE_HREF=/ -t cv-astro .
docker run --rm -p 8080:80 cv-astro
# http://localhost:8080/  y  http://localhost:8080/health
```

El estándar completo está en `docs/ESTANDAR_ASTRO.md`.
