# Estándar para sitios con Astro

Guía base para proyectos hechos con **Astro + TypeScript**: sitios de contenido, portafolios,
CV, landings, blogs y documentación. Define cómo se estructura el código, qué buenas prácticas
se siguen y qué criterios debe cumplir un proyecto para darse por terminado.

Principios:

1. **Cero JavaScript por defecto.** Astro entrega HTML; el JS se agrega solo donde hace falta.
2. **El contenido es datos tipados**, no texto regado en los componentes.
3. **La lógica vive en módulos `.ts` puros**, para poder probarla y medir su cobertura.
4. **Lo que se valida en local es lo mismo que se valida en CI** (`npm run verify`).

## 1. Definición de terminado

Obligatorio:

- [ ] Versión de Node fijada en `engines` y `.nvmrc`; las dependencias no emiten `EBADENGINE`.
- [ ] `package-lock.json` versionado; `npm ci` funciona desde una instalación limpia.
- [ ] `package.json` expone `dev`, `build`, `preview`, `typecheck`, `test`, `test:coverage`,
      `lint`, `stylelint`, `format`, `format:check`, `check`, `perf:budget`, `perf:check`
      y `verify`.
- [ ] `npm run verify` termina con código `0` desde una instalación limpia.
- [ ] TypeScript estricto y `astro check` sin errores ni advertencias.
- [ ] Funciona en `/` y bajo un subpath (`BASE_HREF`); ningún asset ni link interno está
      escrito con ruta absoluta a mano.
- [ ] Existe `GET {base}/health`.
- [ ] Imágenes optimizadas; el presupuesto de bundle pasa.
- [ ] Cada página tiene `lang`, `title`, `description` y un solo `h1`.
- [ ] Sin secretos en Git, en el HTML generado ni en capas de Docker.
- [ ] Dockerfile multi-stage con `npm ci`; imagen final solo con el contenido de `dist/`.
- [ ] CI ejecuta `verify`, valida commits y construye la imagen.
- [ ] README y `.env.example` explican cómo correr, probar y desplegar.

Recomendado:

- [ ] Lighthouse (rendimiento, accesibilidad, SEO) revisado antes de publicar.
- [ ] Imagen Docker probada con su healthcheck.
- [ ] Sitemap y `robots.txt` si el sitio es público.

## 2. Stack de referencia

```text
Node.js LTS (>= lo que exijan las dependencias)
Astro + TypeScript (extiende astro/tsconfigs/strict)
@astrojs/check
Vitest + @vitest/coverage-v8
ESLint (typescript-eslint + eslint-plugin-astro) + Stylelint + Prettier (+ prettier-plugin-astro)
Husky + Commitlint
Docker multi-stage + Nginx
```

No copies números de versión indefinidamente: al crear el proyecto confirma compatibilidad y
deja las versiones resueltas en `package-lock.json`. Un aviso `EBADENGINE` se resuelve
actualizando Node; un aviso `deprecated` de una dependencia transitiva se anota y se espera a
que el paquete padre lo actualice.

## 3. Estructura

```text
src/
  components/   piezas de UI reutilizables (.astro)
  layouts/      plantillas de página (head, header, footer)
  pages/        rutas (cada archivo es una URL)
  content/      colecciones de contenido (Markdown/MDX/JSON), si aplica
  data/         contenido tipado en .ts, con sus pruebas
  shared/       lógica pura y utilidades sin UI (base path, formatos, tema)
  assets/       imágenes que Astro debe optimizar
  styles/       CSS global
public/         archivos estáticos que se sirven tal cual (favicon, robots.txt, PDF)
scripts/        herramientas de repositorio (presupuesto de bundle, etc.)
```

Dirección permitida de dependencias:

```text
pages → layouts → components → data → shared
```

- `shared` y `data` **no importan** componentes ni layouts (se hace cumplir con
  `no-restricted-imports` en ESLint).
- Las páginas componen; no contienen lógica de negocio.
- Un componente que crece demasiado se divide, no se llena de condicionales.

### Alias

```text
@components, @layouts, @data, @shared, @assets, @styles
```

Deben coincidir en `tsconfig.json` (`paths`), `vitest.config.ts` y ESLint. Un alias que solo
entiende el editor rompe el build o los tests.

## 4. Componentes `.astro`

- Un componente, una responsabilidad. Nombres en `PascalCase` (`Hero.astro`).
- Props siempre tipadas con `interface Props`:

```astro
---
interface Props {
  titulo: string;
  nivel?: 2 | 3;
}
const { titulo, nivel = 2 } = Astro.props;
const Etiqueta = `h${nivel}` as const;
---

<Etiqueta>{titulo}</Etiqueta>
```

- Datos y condiciones se resuelven en el frontmatter; la plantilla solo pinta.
- Listas con `.map()` y un identificador estable; evita lógica pesada dentro del HTML.
- Usa `<slot />` para composición en vez de pasar bloques de HTML por props.
- No uses `set:html` con contenido que no controles (riesgo de XSS).
- Enlaces externos con `target="_blank"` llevan `rel="noopener"`.

### Estilos

- Prefiere `<style>` dentro del componente (con alcance local) para estilos propios.
- Lo global (variables, reset, tipografía) vive en `src/styles/global.css`, importado desde el
  layout. Usa variables CSS (`--color-fondo`) para temas.
- Nada de `!important` ni selectores por id para estilizar; usa clases.
- Respeta `prefers-reduced-motion` y `prefers-color-scheme` cuando haya animación o tema.

## 5. Islas e interactividad

Astro no envía JS al navegador salvo que lo pidas. Elige el mecanismo más barato que alcance:

| Necesidad                                     | Solución                                           |
| --------------------------------------------- | -------------------------------------------------- |
| Interacción simple (botón, tema, copiar)      | `<script>` dentro del componente `.astro`          |
| Debe ejecutarse antes de pintar (evitar flash) | `<script is:inline>` mínimo                        |
| UI compleja con estado (formulario, widget)   | Componente de framework (React, Svelte…) como isla |

Reglas:

- Los `<script>` de componente se empaquetan con Vite: **importan su lógica desde
  `src/shared/`**, no la escriben dentro del script. Así queda probada y cubierta.
- `is:inline` solo para lo imprescindible; no se procesa ni se tipa igual.
- Directivas de cliente, de la más barata a la más cara: `client:visible` (al entrar en
  pantalla), `client:idle` (cuando el navegador está libre), `client:media`, `client:load`
  (inmediato). `client:only` solo si el componente no puede renderizarse en servidor.
- Una isla es pequeña y autónoma; el estado no se comparte entre islas con globals: usa
  eventos, `nanostores` o el URL.
- Si una isla no necesita estado, probablemente debió ser un componente `.astro`.

## 6. Contenido y datos

- El texto del sitio (experiencia, proyectos, listas) vive en `src/data/*.ts` con
  **interfaces exportadas**; agregar contenido es agregar un objeto.
- Cada archivo de datos tiene una prueba que valida su forma: campos obligatorios, fechas con
  año, URLs válidas, sin duplicados.
- Para volumen (blog, documentación) usa **Content Collections**: `src/content.config.ts` con
  loader y esquema Zod; los errores de frontmatter fallan en build, no en producción.
- Datos remotos se piden en build (frontmatter) y se tipan; no se hace `fetch` en el cliente
  si el dato puede resolverse en build.

## 7. Imágenes, iconos y assets

- Las imágenes que Astro puede optimizar van en `src/assets/` y se usan con `<Image />` o
  `<Picture />` (`astro:assets`): genera tamaños, formatos modernos y evita saltos de layout.
- Lo que va en `public/` se sirve sin procesar: optimízalo **antes** (WebP/AVIF, tamaño real
  de uso). Una foto de 1.8 MB para un avatar de 160 px es un error de presupuesto.
- Toda `<img>` tiene `alt` (vacío `alt=""` si es decorativa), `width` y `height`.
- Imágenes bajo el pliegue usan `loading="lazy"`; la imagen principal, no.
- Fuentes: autoalojadas, `font-display: swap`, solo los pesos que se usan.

### Iconos

Cuando un proyecto necesite iconos se usa [Lucide](https://lucide.dev/icons/). Es el único set
de iconos del proyecto: no se mezcla con otro para cosas que Lucide ya trae, y no se usan
emojis como iconos (cambian de aspecto según el sistema y no heredan el color).

- Paquete: `@lucide/astro`, con **importación nombrada** de cada icono, para que solo se
  incluya lo que se usa:

```astro
---
import { Moon, Sun } from '@lucide/astro';
---

<Moon size={22} />
```

- Tamaño con `size` (24 por defecto) usando una escala corta y consistente (16, 20, 24, 28).
  El grosor (`stroke-width`, 2 por defecto) es el mismo en todo el proyecto.
- El color es `currentColor`: hereda el del texto, así el tema claro/oscuro funciona sin
  código extra.
- **Accesibilidad:** en Lucide v1 los iconos llevan `aria-hidden="true"` por defecto. Un
  icono junto a texto es decorativo y no necesita nada más. Un `<a>` o `<button>` que solo
  tiene icono lleva `aria-label` (y opcionalmente `title`) en el propio elemento.
- **Iconos que cambian de estado** (tema claro/oscuro, "copiado"): se renderizan ambos
  dentro de un `<span>` cada uno y el CSS muestra uno según un atributo (`data-tema`,
  `data-copiado`). El JS solo cambia el atributo, nunca el DOM del icono.
- Los componentes de Lucide no se estilizan por clase directamente: se envuelven en un
  elemento propio (`<span class="…">`) y se estiliza el envoltorio.
- **Logos de marca** (GitHub, LinkedIn, etc.): Lucide v1 eliminó los iconos de marca. Se crean
  como componentes locales en `src/components/icons/` con el mismo estilo (viewBox 24,
  `stroke="currentColor"`, `stroke-width="2"`, extremos redondeados) o se usan los de
  [Simple Icons](https://simpleicons.org/); se respetan las guías de marca de cada empresa.

## 8. Base path, rutas y healthcheck

El sitio no puede asumir que vive en `/`.

```ts
// src/shared/config/base.ts
export function normalizeBaseHref(value?: string | null): string {
  const segmentos = (value ?? '').trim().split('/').filter(Boolean);
  return segmentos.length === 0 ? '/' : `/${segmentos.join('/')}/`;
}

const URL_EXTERNA = /^([a-z][a-z0-9+.-]*:|\/\/|#)/i;

export function withBase(ruta: string, base: string = import.meta.env.BASE_URL): string {
  if (URL_EXTERNA.test(ruta)) return ruta;
  return `${normalizeBaseHref(base)}${ruta.replace(/^\/+/, '')}`;
}
```

```ts
// astro.config.ts
export default defineConfig({ base: normalizeBaseHref(process.env.BASE_HREF) });
```

- Todo asset de `public/` y todo link interno pasa por `withBase()`.
- `src/pages/health.astro` contiene `<div>OK</div>`; responde sin autenticación y sin
  llamadas externas.
- Si el sitio es público, define `site` en la configuración (necesario para URLs canónicas y
  sitemap).

Pruebas mínimas:

```text
{origen}/            {origen}/health
{origen}/mi-sitio/   {origen}/mi-sitio/health
```

## 9. Configuración y variables de entorno

- Una variable accesible desde el navegador es pública, aunque se llame "token". Los secretos
  nunca van al HTML, a `PUBLIC_*` ni a la imagen.
- Valores de solo servidor/build se leen en el frontmatter; los públicos llevan prefijo
  `PUBLIC_`. Para validarlos al arrancar usa el esquema de `astro:env`.
- `.env.example` lista nombres y valores seguros; `.env*` reales están en `.gitignore`.
- Un sitio estático cambia de ambiente reconstruyendo con otro `BASE_HREF`/`.env`. Si
  necesitas una sola imagen para varios ambientes, usa un `config.js` generado al iniciar el
  contenedor y léelo desde un único módulo `shared/config`.

## 10. SEO y accesibilidad

SEO (en el layout, parametrizable por página):

- `<title>` único y `<meta name="description">`.
- `<link rel="canonical">`, Open Graph (`og:title`, `og:description`, `og:image`).
- `lang` en `<html>`, `robots.txt` y sitemap (`@astrojs/sitemap`) si es público.

Accesibilidad (se revisa antes de dar por terminada una página):

- HTML semántico: `header`, `nav`, `main`, `section`, `footer`; un `h1` por página y niveles
  sin saltos.
- Todo lo clicable es `<a>` o `<button>`; los botones solo-icono llevan `aria-label`.
- Contraste suficiente en claro y oscuro; foco visible; navegable con teclado.
- Enlace "saltar al contenido" si hay una navegación larga.
- No transmitir información solo con color.

## 11. Scripts y puerta de calidad

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "typecheck": "astro check",
    "test": "vitest run",
    "test:coverage": "vitest run --coverage",
    "lint": "eslint . --quiet",
    "lint:fix": "eslint . --fix",
    "stylelint": "stylelint \"src/**/*.css\" --allow-empty-input",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "check": "npm run lint && npm run stylelint && npm run format:check && npm run typecheck",
    "perf:budget": "node scripts/check-bundle-budget.mjs",
    "perf:check": "npm run build && npm run perf:budget",
    "verify": "npm run check && npm run test:coverage && npm run perf:check",
    "prepare": "husky"
  }
}
```

- `verify` es no interactivo, determinista, **no corrige archivos** y es idéntico a lo que
  corre CI. Corregir se hace aparte (`lint:fix`, `format`).
- `check` agrupa lo estático y rápido; `perf:budget` solo inspecciona `dist/`; `perf:check`
  construye y luego inspecciona; `verify` los encadena y se detiene en el primer fallo.
- El build ejecuta `astro check`; compilar sin tipos no es suficiente.

### TypeScript

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist", "coverage", "node_modules"],
  "compilerOptions": {
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

Con `verbatimModuleSyntax` (incluido en la base de Astro) los tipos se importan con
`import type`. Excepciones a reglas de TS o ESLint: puntuales y justificadas.

### Pruebas y cobertura

- Se prueba **lógica pura**: normalizadores, helpers de rutas, formateo, validación de datos,
  decisiones de tema, parsers.
- El v8 de Vitest mide solo archivos `.ts`/`.js`. Lo que quede dentro de `.astro` o de scripts
  inline no entra en la métrica: por eso la lógica se extrae a `src/shared/`.
- Las pruebas viven junto al código (`base.ts` + `base.test.ts`) y no dependen de red ni
  de navegador.
- Para componentes se puede usar la API de contenedor de Astro, y para flujos completos
  Playwright; ambos son opcionales y no sustituyen las pruebas de lógica.

```ts
coverage: {
  provider: 'v8',
  reporter: ['text', 'html', 'lcov'], // "text" imprime la tabla en terminal
  include: ['src/**/*.ts'],
  exclude: ['src/**/*.test.ts', 'src/**/*.d.ts'],
  thresholds: { statements: 80, branches: 70, functions: 80, lines: 80 },
}
```

Los umbrales se suben conforme el proyecto crece y nunca se bajan. No excluyas archivos solo
para mejorar el número.

### Rendimiento

`scripts/check-bundle-budget.mjs` revisa `dist/` y falla si:

- falta un archivo obligatorio (`index.html`, `health/index.html`);
- un JS pasa de 500 KB raw, un CSS de 100 KB, un HTML de 100 KB, una imagen de 200 KB o una
  fuente de 150 KB;
- el gzip total de JS, CSS o HTML supera su tope.

Ajusta los límites a tu proyecto, pero no los subas para esconder una regresión.

## 12. Git, ramas y commits

```text
feature/…   fix/…   hotfix/…   release/…   chore/…   docs/…   refactor/…   ci/…   test/…
```

Commits convencionales:

```text
feat(hero): agrega foto circular
fix(base): respeta el subpath en links
docs(readme): documenta despliegue
test(theme): cubre alternancia de tema
chore(deps): actualiza astro
```

Hooks con Husky: `commit-msg` ejecuta commitlint; `pre-commit` ejecuta `npm run check`.
Los hooks locales se pueden omitir, así que CI repite la validación. No uses `--no-verify` de
forma habitual. En Docker/CI sin `.git` define `HUSKY=0`.

## 13. Docker y despliegue

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
ENV HUSKY=0
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS builder
ARG BASE_HREF=/
ENV BASE_HREF=$BASE_HREF
COPY . .
RUN npm run verify

FROM nginx:alpine AS production
ARG BASE_HREF=/
ENV BASE_HREF=$BASE_HREF
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html${BASE_HREF}
HEALTHCHECK CMD wget -qO /dev/null "http://127.0.0.1${BASE_HREF}health" || exit 1
```

- `npm ci`, nunca `npm install`, en builds reproducibles.
- Tokens de registros privados con `RUN --mount=type=secret`; nunca `ARG`, `ENV` ni `COPY`.
- La imagen final no incluye código fuente ni `node_modules`.
- Versiona imágenes con tag o SHA; no dependas solo de `latest`.
- El `BASE_HREF` del build y el de la ruta publicada deben coincidir.

Nginx para un sitio estático multipágina:

```nginx
location ~* /_astro/.+\.(js|css|woff2?|png|jpe?g|webp|avif|svg)$ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    try_files $uri =404;
}

location / {
    add_header Cache-Control "no-cache";
    try_files $uri $uri/index.html =404;
}
```

Assets con hash (`/_astro/`) con caché de un año; HTML siempre revalidado. Si el sitio se va
a mostrar dentro de un `iframe`, no agregues `X-Frame-Options: DENY`; define `frame-ancestors`
en CSP con los dominios reales.

Si publicas en un hosting estático (GitHub Pages, Netlify, Cloudflare Pages), Docker no es
necesario; `verify` y el presupuesto siguen aplicando en CI.

## 14. CI

```text
npm ci → npm run verify → docker build → prueba de /health → publicar imagen versionada
```

En pull requests: validar Conventional Commits, ejecutar el mismo `npm run verify`, construir
la imagen sin publicarla y revisar dependencias (`npm audit`). En ramas de despliegue: etiquetar
con versión o SHA y desplegar exactamente la imagen validada.

## 15. Archivos mínimos del repositorio

```text
.github/workflows/ci.yml        .husky/commit-msg        .husky/pre-commit
.dockerignore                   .editorconfig            .env.example
.gitignore                      .nvmrc                   .prettierignore
.stylelintrc.json               astro.config.ts          commitlint.config.cjs
docker-compose.prod.yml         Dockerfile               eslint.config.js
nginx.conf                      package.json            package-lock.json
prettier.config.js              README.md                tsconfig.json
vitest.config.ts                scripts/check-bundle-budget.mjs
src/env.d.ts                    src/pages/health.astro
```

## 16. Errores comunes

- Rutas absolutas (`/foto.png`) en un sitio que se publica en un subpath.
- Escribir la lógica dentro de `<script>` o del frontmatter y quedarse con 0 % de cobertura.
- Usar `client:load` en todo por costumbre, o una isla de framework para algo que era HTML.
- Imágenes enormes en `public/`; imágenes sin `width`/`height` ni `alt`.
- Dejar texto del contenido repartido en varios componentes en lugar de `src/data`.
- Secretos en variables `PUBLIC_*`.
- `npm install` en CI y obtener dependencias distintas al lockfile.
- Subir los límites del presupuesto para que pase.
- Desactivar reglas de ESLint o de TypeScript globalmente.
- Un `verify` local distinto del de CI.
- Documentar rutas, puertos o scripts que ya no existen.

## 17. Mantenimiento

Cuando cambie este estándar, actualiza juntos: esta guía, el proyecto o plantilla de
referencia, los workflows de CI y el checklist del equipo. La plantilla sirve como evidencia,
no como sustituto de las pruebas de cada proyecto nuevo.
