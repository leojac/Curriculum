// Aquí vive TODO el contenido del CV.
// Para agregar algo nuevo, solo añade un objeto a la lista correspondiente.

// Iconos disponibles para los links del perfil (ver Hero.astro)
export type IconoEnlace = 'linkedin' | 'github' | 'cv';

export interface Enlace {
  nombre: string;
  url: string;
  icono: IconoEnlace;
}

export interface Perfil {
  nombre: string;
  descripcion: string;
  foto: string;
  email: string;
  links: Enlace[];
}

export interface Experiencia {
  puesto: string;
  fecha: string;
  resumen: string;
  puntos: string[];
}

export interface Proyecto {
  titulo: string;
  tags: string[];
  url: string;
  imagen?: string;
}

export const perfil: Perfil = {
  nombre: 'Leonardo Morales Jacquez',
  descripcion:
    'Soy un ingeniero industrial especializado en metodología, que mezcla los conocimientos de la industria junto a los de programación para conseguir una mejor perspectiva y resultados, aportando valor.',
  foto: '/foto.webp', // archivo en public/foto.webp
  email: 'LeonardoMorjac@outlook.es',
  links: [
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/TU-USUARIO', icono: 'linkedin' },
    { nombre: 'GitHub', url: 'https://github.com/TU-USUARIO', icono: 'github' },
    { nombre: 'CV', url: '/cv.pdf', icono: 'cv' }, // pon tu PDF en public/cv.pdf
  ],
};

export const experiencia: Experiencia[] = [
  {
    puesto: 'SITIC software / Analista de soporte técnico',
    fecha: 'Mayo 2023 - Actualidad',
    resumen:
      'Atención de tickets recientes y seguimiento de tickets viejos, sobre errores o consultas de los clientes.',
    puntos: [
      'Mejora en el diseño y optimización del proceso de manejo de datos para el informe principal del departamento',
      'Solución de errores por base de datos (SQL)',
      'Realizar mejoras para que el proceso sea más ágil',
      'Creación de documentación para facilitar el soporte y beneficiar al cliente',
    ],
  },
  {
    puesto: 'SITIC software / Implementador de sistemas',
    fecha: 'Noviembre 2022 - Mayo 2023',
    resumen:
      'Elaboración de propuestas de mejora en el proceso interno del departamento de implementación, impactando a los implementadores como al cliente.',
    puntos: [
      'Creación y rediseño de documentación',
      'Establecer método de organización',
      'Creación de plan y cronograma de mejoras del departamento',
    ],
  },
  {
    puesto: 'SITIC software / Instalación de equipos',
    fecha: 'Agosto 2022 - Noviembre 2022',
    resumen:
      'Realizaba la instalación de los equipos en sucursales, junto a la guardia por posibles complicaciones que tenga el usuario.',
    puntos: [
      'Creación de un control administrativo y documentación',
      'Creación de plan y cronograma de mejoras del departamento',
    ],
  },
  {
    puesto: 'Industrial B&S de México S.A. de C.V. / Practicante de seguridad e higiene (HSSE)',
    fecha: 'Julio 2021 - Mayo 2022',
    resumen:
      'Reestructuré la organización de los departamentos encargados, cumpliendo las normativas y desarrollando software para facilitar el trabajo.',
    puntos: [
      'Mejora y optimización de proceso ETL en el departamento',
      'Establecer métricas',
      'Seguimiento y llenado de la BD del departamento',
      'Mantenimiento a los software locales del departamento',
      'Creación y rediseño de documentación',
      'Establecer método de organización',
      'Apoyo a demás áreas en temas de control y/o manejo de datos',
    ],
  },
];

export const proyectos: Proyecto[] = [
  {
    titulo: 'Conjunto de códigos de deep learning y machine learning',
    tags: ['Python'],
    url: 'https://github.com/TU-USUARIO/TU-REPO',
    // imagen: '/proyecto-ml.webp', // opcional: pon el archivo en public/
  },
];

export const tecnologias: string[] = [
  'Python',
  'SQL',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Angular',
];
