import { fotosDe, type ImagenProyecto } from './fotos';

export type { ImagenProyecto };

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
  email: string;
  telefono: string;
  ubicacion: string;
  links: Enlace[];
}

export interface Experiencia {
  puesto: string;
  fecha: string;
  resumen: string;
  puntos: string[];
}

/**
 * Un proyecto (personal o profesional). Todo lo opcional se muestra solo si existe:
 *  - githubUrl → botón "GitHub"
 *  - demoUrl   → botón "Live site" (o el texto de `demoEtiqueta`)
 *  - estado    → etiqueta junto al título (ej. "In planning", "In progress")
 *  - portada   → miniatura de la tarjeta (si no hay, se usa la primera de `imagenes`)
 *  - imagenes  → fotos del carrusel del modal (pueden ser distintas a la portada)
 *
 * Carpeta de imágenes: public/proyectos/<carpeta>/<archivo>
 * Ejemplo con el helper `foto(carpeta, archivo, alt)`:
 *   githubUrl: 'https://github.com/leojac/mi-repo',
 *   demoUrl: 'https://mi-proyecto.com',
 *   portada: foto('mi-proyecto', 'portada.webp', 'Pantalla principal'),
 *   imagenes: [
 *     foto('mi-proyecto', '1.webp', 'Pantalla principal'),
 *     foto('mi-proyecto', '2.webp', 'Vista de reportes'),
 *   ],
 */
export interface Proyecto {
  titulo: string;
  descripcion: string;
  detalles?: string[];
  tags: string[];
  estado?: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Texto del botón de `demoUrl` (por defecto "Live site"; ej. "Company site") */
  demoEtiqueta?: string;
  portada?: ImagenProyecto;
  imagenes?: ImagenProyecto[];
}

/** Atajo para una imagen en public/proyectos/<carpeta>/<archivo>. */
export const foto = (carpeta: string, archivo: string, alt: string): ImagenProyecto => ({
  src: `/proyectos/${carpeta}/${archivo}`,
  alt,
});

export interface GrupoHabilidades {
  categoria: string;
  items: string[];
}

export interface Educacion {
  titulo: string;
  institucion: string;
  fecha: string;
  detalles: string[];
}

export const perfil: Perfil = {
  nombre: 'Leonardo Morales Jacquez',
  descripcion:
    'Industrial Engineer specialized in QA Automation, Business Intelligence, and Process Optimization. I build KPI dashboards, automated testing workflows, and data-driven solutions with Python, SQL, REST APIs, and Power BI, always focused on scalable work that improves efficiency and decision-making.',
  email: 'LeonardoMorjac@outlook.es',
  telefono: '+52 871 410 2881',
  ubicacion: 'Torreón, Coahuila, Mexico',
  links: [
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/leonardomorjac/', icono: 'linkedin' },
    { nombre: 'GitHub', url: 'https://github.com/leojac', icono: 'github' },
    { nombre: 'Download resume', url: '/Leonardo_Morales_Resume.pdf', icono: 'cv' },
  ],
};

export const educacion: Educacion[] = [
  {
    titulo: "Master's Degree in Artificial Intelligence",
    institucion: 'Universidad Tecmilenio',
    fecha: 'August 2023',
    detalles: [
      'Artificial intelligence fundamentals and applied AI methodologies',
      'AI project management and solution development',
      'Machine learning and deep learning',
      'Natural language processing (NLP)',
      'Computer vision',
    ],
  },
  {
    titulo: "Bachelor's Degree in Industrial Engineering",
    institucion: 'Universidad Tecmilenio',
    fecha: 'May 2022',
    detalles: [
      'Total quality management (TQM)',
      'Mechanical systems automation',
      'Precision mechanics',
      'Process optimization and continuous improvement',
    ],
  },
];

export const certificaciones: string[] = [
  'Lean Six Sigma Green Belt - SigmaPro',
  'Scrum Foundation Professional Certificate (SFPC) - CertiProf',
  'Microsoft Office Specialist: Excel - Microsoft',
  'Deep Learning Essentials - IBM',
  'Machine Learning with Python - IBM',
  'IBM Artificial Intelligence Practitioner - IBM',
  'Enterprise Design Thinking Practitioner - IBM',
  'Building Trustworthy AI Enterprise Solutions - IBM',
  'Solid Edge Certified Associate Level 1 - Siemens',
];

export const experiencia: Experiencia[] = [
  {
    puesto: 'QA Automation Analyst | SITIC Software',
    fecha: 'December 2024 - Present',
    resumen:
      'Established QA workflows, testing standards, and quality reporting for the software team.',
    puntos: [
      'Helped establish the QA department by defining endpoint testing strategies, manual testing procedures, automated testing workflows, and quality assurance standards.',
      'Developed KPI dashboards and reporting structures to monitor test execution, defects, software quality, and release performance, supporting data-driven decision-making.',
      'Contributed to the development of QAcore, an internal platform for centralized test management and automated endpoint testing.',
    ],
  },
  {
    puesto: 'Technical Support Analyst | SITIC Software',
    fecha: 'May 2023 - December 2024',
    resumen: 'Improved technical support processes, operational reporting, and service visibility.',
    puntos: [
      'Optimized technical support workflows by analyzing ticket-management processes, identifying operational bottlenecks, and improving follow-up procedures.',
      'Designed Freshdesk dashboards and reporting structures to monitor operational KPIs, ticket trends, workload distribution, and SLA performance.',
      'Structured support data and reporting workflows to improve operational visibility, performance monitoring, and data-driven decision-making.',
    ],
  },
  {
    puesto: 'Systems Implementation Analyst | SITIC Software',
    fecha: 'November 2022 - May 2023',
    resumen: 'Improved implementation workflows and system deployment processes.',
    puntos: [
      'Improved implementation workflows by redesigning internal documentation and operational processes to increase efficiency and standardization.',
      'Analyzed implementation bottlenecks and proposed process improvements that streamlined system deployment activities.',
      'Supported organizational improvements through workflow restructuring, process documentation, and operational optimization initiatives.',
    ],
  },
  {
    puesto: 'Support Engineer | ADS Advanced Data Services',
    fecha: 'August 2021 - November 2022',
    resumen: 'Provided technical support and equipment deployment across multiple branches.',
    puntos: [
      'Provided technical support and equipment deployment across multiple branches, ensuring operational continuity and timely issue resolution.',
      'Developed technical documentation and administrative controls that improved process organization and operational traceability.',
      'Supported continuous improvement initiatives by standardizing workflows and improving internal support procedures.',
    ],
  },
];

// Proyectos personales. Para cada uno puedes agregar (opcional):
//   githubUrl, demoUrl, detalles: [...], portada, imagenes: [...]
//
// Imágenes: `...fotosDe('carpeta', 'Nombre')` lee solas las fotos de public/proyectos/<carpeta>/
// (1.webp, 2.webp, ... en orden; `portada.webp` = miniatura). No hay que listar archivos.
// Carpetas de imágenes, una por proyecto:
//   paper-hub · file-manager · personal-blog · panini-fake · fittrack · ai-principles
// Pon ahí tus capturas como 1.webp, 2.webp, ... y descomenta las líneas de `imagenes`.
// Los SVG de ilustración actuales (/proyectos/*.svg) siguen funcionando mientras tanto.
export const proyectos: Proyecto[] = [
  {
    titulo: 'Paper Hub',
    descripcion:
      'A platform to find, read, and review scientific articles in one place, built like a research network with fast, simple search.',
    detalles: [
      'Search papers quickly by title, author, topic, or keyword, with clear filters to narrow results.',
      'Save articles into personal reading lists and keep notes alongside each paper.',
      'Community layer where researchers can rate, review, and discuss articles.',
      'Goal: make finding relevant research easy, even for people outside a specific field.',
    ],
    tags: ['Research', 'Search', 'Community', 'Web App'],
    estado: 'In planning',
    // githubUrl: 'https://github.com/leojac/<repo>', // descomenta cuando exista el repo
    ...fotosDe('paper-hub', 'Paper Hub'),
  },
  {
    titulo: 'File Manager',
    descripcion: 'A web application for organizing and managing files.',
    tags: ['Astro', 'FastAPI'],
    githubUrl: 'https://github.com/leojac/Manejador_archivos',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('file-manager', 'File Manager'),
  },
  {
    titulo: 'Personal Blog',
    descripcion: 'A personal space for publishing ideas and articles.',
    tags: ['Astro'],
    githubUrl: 'https://github.com/leojac/Blog_personal',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('personal-blog', 'Personal Blog'),
  },
  {
    titulo: 'Panini Fake',
    descripcion: 'A practice project exploring a digital collectibles experience.',
    tags: ['React'],
    githubUrl: 'https://github.com/leojac/Panini_fake',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('panini-fake', 'Panini Fake'),
  },
  {
    titulo: 'FitTrack',
    descripcion: 'A mobile app that presents a web experience inside a WebView.',
    tags: ['WebView', 'Mobile'],
    githubUrl: 'https://github.com/leojac/FitTrack',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('fittrack', 'FitTrack'),
  },
  {
    titulo: 'AI Principles',
    descripcion: 'An artificial intelligence project developed with Python.',
    tags: ['Python', 'Artificial Intelligence'],
    githubUrl: 'https://github.com/leojac/Principio_Ia',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('ai-principles', 'AI Principles'),
  },
];

// Proyectos profesionales (SITIC Software). Son internos y no tienen repositorio público:
// el botón lleva a la página de la empresa (demoUrl + demoEtiqueta) y las imágenes son
// representaciones ilustrativas con datos de ejemplo (con marca de agua), no pantallas reales.
export const proyectosProfesionales: Proyecto[] = [
  {
    titulo: 'Business Intelligence Dashboard Ecosystem | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'A configurable Business Intelligence ecosystem that cut dashboard delivery from months to weeks and query response times from minutes to seconds.',
    detalles: [
      'Impact: dashboards that previously took months to develop are now delivered in weeks, and response times dropped from minutes to seconds through performance improvements and standardization.',
      'Contributed to the development of a configurable Business Intelligence ecosystem, working primarily on frontend development, selected backend functionalities, and technical architecture reviews across the Dashboard Designer, Dynamic Dashboard Runtime, and Indicator Viewer.',
      'Developed interactive dashboard components and configuration workflows supporting datasets, KPIs, filters, advanced tables, ECharts visualizations, and responsive layouts.',
      'Participated in architecture reviews and technical follow-up, supporting JSON-driven configurations, API integrations, reusable components, and scalable dashboard rendering workflows.',
    ],
    tags: [
      'Business Intelligence',
      'Dashboards',
      'ECharts',
      'JSON Configuration',
      'API Integrations',
      'Frontend',
    ],
    portada: foto(
      'bi-dashboard-ecosystem',
      '3.webp',
      'Indicator Viewer with favorite indicators and sections (illustrative representation)',
    ),
    imagenes: [
      foto(
        'bi-dashboard-ecosystem',
        '1.webp',
        'Dashboard Designer: editing a sales analytics dashboard with a chart properties panel (illustrative representation)',
      ),
      foto(
        'bi-dashboard-ecosystem',
        '2.webp',
        'Dynamic dashboard runtime showing sales KPIs, a branch ranking, and monthly trend charts (illustrative representation)',
      ),
      foto(
        'bi-dashboard-ecosystem',
        '3.webp',
        'Indicator Viewer with favorite indicators and a section explorer (illustrative representation)',
      ),
    ],
  },
  {
    titulo: 'QAcore - Internal QA Automation Platform | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'An internal platform that replaced fully manual testing by centralizing manual, automated, and API testing, with real-time monitoring and automated quality reports.',
    detalles: [
      'Impact: before QAcore there was no QA platform and all testing was manual; it introduced centralized test management, automated execution, and repeatable quality reporting.',
      'Contributed to the development of an internal QA platform using React, TypeScript, Python, FastAPI, MongoDB, and Playwright to centralize manual, automated, and API testing workflows.',
      'Implemented and supported testing capabilities including browser recording, automated execution, REST/GraphQL/WebSocket/SSE endpoint validation, test plans, execution cycles, and real-time monitoring through WebSockets.',
      'Supported quality reporting and test traceability through execution history, screenshots, performance metrics, failure analysis, and automated HTML/PDF reports.',
    ],
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'MongoDB', 'Playwright', 'WebSockets'],
    portada: foto(
      'qacore',
      '1.webp',
      'QAcore dashboard with execution KPIs, run trends, and failures by module (illustrative representation)',
    ),
    imagenes: [
      foto(
        'qacore',
        '1.webp',
        'QAcore dashboard with execution KPIs, run trends, and failures by module (illustrative representation)',
      ),
      foto(
        'qacore',
        '2.webp',
        'Test plans list with status, progress, and success rate (illustrative representation)',
      ),
      foto(
        'qacore',
        '3.webp',
        'Test cycle detail with configuration, progress, and the list of cases (illustrative representation)',
      ),
      foto(
        'qacore',
        '4.webp',
        'Execution report with errors grouped by type: timeouts, security, and warnings (illustrative representation)',
      ),
      foto(
        'qacore',
        '5.webp',
        'Endpoint performance report with response times, P95, and error rates (illustrative representation)',
      ),
    ],
  },
  {
    titulo: 'Departmental Process Improvement & Digital Transformation | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'Cross-department initiatives that reduced production errors, cleared pending support tickets by month-end, and standardized QA practices across QA, Technical Support, and Systems Implementation.',
    detalles: [
      'Impact: reduced production errors through new QA practices; in Support, ticket backlog went down and month-end closed with no tickets left in progress, supported by follow-up routines and standardized response times.',
      'Defined QA standards for automation, backend, and security testing, and documented how QA analysts should review each area (the foundation of the QAcore project).',
      'Delivered training and support to Implementation and Support teams to improve consistency and reduce recurring issues.',
      'Contributed to process improvement initiatives across QA, Technical Support, and Systems Implementation departments, focusing on workflow optimization, standardization, and operational efficiency.',
      'Developed reporting structures, KPI dashboards, and data management workflows to improve operational visibility, performance tracking, and decision-making.',
      'Supported the establishment of QA methodologies, testing workflows, implementation procedures, and support monitoring processes, contributing to departmental development, continuous improvement, analytics, and operational optimization.',
    ],
    tags: ['Process Optimization', 'KPI Dashboards', 'QA', 'Continuous Improvement', 'Analytics'],
    portada: foto(
      'departmental-process-improvement',
      '1.webp',
      'QAcore dashboard with execution KPIs, run trends, and failures by module (illustrative representation)',
    ),
    imagenes: [
      foto(
        'departmental-process-improvement',
        '1.webp',
        'QAcore dashboard with execution KPIs, run trends, and failures by module (illustrative representation)',
      ),
    ],
  },
];

export const habilidades: GrupoHabilidades[] = [
  {
    categoria: 'Programming & Backend',
    items: [
      'Python',
      'SQL',
      'FastAPI',
      'REST APIs',
      'MongoDB',
      'React',
      'TypeScript',
      'JavaScript',
      'JSON Configuration',
      'Data Visualization',
      'Dashboard Development',
      'Software Architecture Review',
    ],
  },
  {
    categoria: 'Business Intelligence & Data Analytics',
    items: [
      'Power BI',
      'KPI Dashboards & Reporting',
      'Data Visualization',
      'Data Analytics',
      'ETL Processes',
      'Data Processing',
      'Pandas',
    ],
  },
  {
    categoria: 'QA & Automation',
    items: [
      'QA Automation',
      'Playwright',
      'Postman',
      'API Testing',
      'Front-End Testing',
      'Backend Testing',
      'Test Case Design',
      'Automated Testing Workflows',
    ],
  },
  {
    categoria: 'Tools & Methodologies',
    items: [
      'Git',
      'ECharts',
      'Agile & Scrum',
      'Lean Six Sigma',
      'Continuous Improvement',
      'Process Optimization',
    ],
  },
];
