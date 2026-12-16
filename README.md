# CV con Astro

Sitio estático de CV hecho con Astro y TypeScript. Todo el contenido está en `src/data/cv.ts`.

## Requisitos

- Node.js `22.23.5` y npm `>=10.8.2` (ver `.nvmrc` y `package.json`).

## Primeros pasos

```bash
npm install        # genera package-lock.json (súbelo a Git)
npm run format     # una sola vez, para alinear el formato con Prettier
npm run dev        # http://localhost:4321 (DEV_PORT)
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

## Tema

Tres modos: sistema (inicial), claro y oscuro. La lógica está en `src/shared/theme.ts`; la elección se
guarda en `localStorage`.

## Subpath

Para publicar bajo un subpath (por ejemplo GitHub Pages en `/mi-cv/`):

```bash
BASE_HREF=/mi-cv/ npm run build
```

Los assets y links internos pasan por `withBase()`, así que funcionan en `/` y en el subpath.

## Docker

```bash
docker build --target production --build-arg BASE_HREF=/ -t cv-astro .
docker run --rm -p 8081:80 cv-astro
# http://localhost:8081/  y  http://localhost:8081/health
```

O con Compose: `docker compose -f docker-compose.prod.yml up --build` → `http://localhost:8081`.

Puertos (se cambian en `.env`, ver `.env.example`): `DEV_PORT=4321` para `npm run dev`/`preview` y
`APP_PORT=8081` para el contenedor de `docker-compose.prod.yml`. Son los asignados a este proyecto en la
tabla de puertos de los estándares, así que puede correr a la vez que los demás.

El estándar completo está en `docs/ESTANDAR_ASTRO.md`.

## Dependencias

`package.json` reemplaza `css-what` y `css-select` dentro de `svgo` (los trae Astro) porque las versiones
que pide tienen avisos de seguridad. Se quita cuando `svgo` las actualice: borra `overrides`, corre
`npm install` y comprueba que `npm audit` siga en 0. El lockfile se genera con Node 22 y su npm 10.
