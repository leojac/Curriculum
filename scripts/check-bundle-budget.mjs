// Presupuesto de bundle: inspecciona el dist EXISTENTE y nunca compila.
// Ajusta los límites a los assets reales de tu proyecto; no los subas para ocultar una regresión.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const KB = 1024;
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));

// maxRaw: tamaño máximo por archivo. maxGzipTotal: suma gzip de toda la categoría.
const PRESUPUESTO = {
  js: { extensiones: ['.js', '.mjs'], maxRaw: 500 * KB, maxGzipTotal: 100 * KB },
  css: { extensiones: ['.css'], maxRaw: 100 * KB, maxGzipTotal: 30 * KB },
  // HTML: 130 KB raw porque el CV es una sola página con todo el contenido (tarjetas y diálogos de
  // proyectos). Se subió desde 100 KB al crecer el contenido, después de pasar los iconos repetidos
  // a un sprite; lo que se descarga es el gzip, que sigue muy por debajo de su tope.
  html: { extensiones: ['.html'], maxRaw: 130 * KB, maxGzipTotal: 60 * KB },
  imagenes: {
    extensiones: ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg'],
    maxRaw: 200 * KB,
  },
  fuentes: { extensiones: ['.woff', '.woff2', '.ttf'], maxRaw: 150 * KB },
};

// Archivos que deben existir en dist (falla si el build no los generó)
const OBLIGATORIOS = ['index.html', '404.html', 'health/index.html'];

function listarArchivos(carpeta) {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    return statSync(ruta).isDirectory() ? listarArchivos(ruta) : [ruta];
  });
}

const formato = (bytes) => `${(bytes / KB).toFixed(1)} KB`;

if (!existsSync(DIST)) {
  console.error('✖ No existe dist/. Ejecuta "npm run build" antes (o usa "npm run perf:check").');
  process.exit(1);
}

const errores = [];

for (const obligatorio of OBLIGATORIOS) {
  if (!existsSync(join(DIST, obligatorio))) {
    errores.push(`Falta el archivo obligatorio dist/${obligatorio}`);
  }
}

const archivos = listarArchivos(DIST);
const filas = [];

for (const [categoria, regla] of Object.entries(PRESUPUESTO)) {
  const deCategoria = archivos.filter((ruta) => regla.extensiones.includes(extname(ruta)));
  let gzipTotal = 0;

  for (const ruta of deCategoria) {
    const contenido = readFileSync(ruta);
    const raw = contenido.length;
    const gzip = regla.maxGzipTotal ? gzipSync(contenido).length : 0;
    gzipTotal += gzip;
    filas.push({ categoria, archivo: relative(DIST, ruta), raw, gzip });

    if (raw > regla.maxRaw) {
      errores.push(
        `${relative(DIST, ruta)}: ${formato(raw)} supera el máximo de ${formato(regla.maxRaw)}`,
      );
    }
  }

  if (regla.maxGzipTotal && gzipTotal > regla.maxGzipTotal) {
    errores.push(
      `${categoria}: ${formato(gzipTotal)} gzip en total supera ${formato(regla.maxGzipTotal)}`,
    );
  }
}

console.log('\nPresupuesto de bundle');
console.table(
  filas.map(({ categoria, archivo, raw, gzip }) => ({
    categoria,
    archivo,
    raw: formato(raw),
    gzip: gzip ? formato(gzip) : '-',
  })),
);

if (errores.length > 0) {
  console.error('\n✖ Presupuesto incumplido:');
  for (const error of errores) console.error(`  - ${error}`);
  process.exit(1);
}

console.log('✔ Presupuesto de bundle cumplido');
