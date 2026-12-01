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

export interface Proyecto {
  titulo: string;
  descripcion: string;
  tags: string[];
  url?: string;
  imagen?: string;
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
    'QA Automation Engineer with a background in data analytics, process optimization, and continuous improvement. Experienced in building scalable QA workflows, KPI dashboards, and automation-driven solutions using Python, SQL, REST APIs, and Power BI. Skilled in test automation, operational analytics, ETL processes, and cross-functional collaboration to improve software quality and business efficiency. Interested in backend systems, automation architecture, and data engineering.',
  email: 'LeonardoMorjac@outlook.es',
  telefono: '+52 871 410 2881',
  ubicacion: 'Torreón, Coahuila, Mexico',
  links: [
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/leonardomorjac/', icono: 'linkedin' },
    { nombre: 'GitHub', url: 'https://github.com/leojac', icono: 'github' },
    { nombre: 'Download resume', url: '/cv.pdf', icono: 'cv' },
  ],
};

export const educacion: Educacion[] = [
  {
    titulo: "Master's Degree in Artificial Intelligence",
    institucion: 'Universidad Tecmilenio',
    fecha: 'December 2023',
    detalles: [
      'Artificial intelligence fundamentals and applied AI methodologies',
      'AI project management and solution development',
      'Machine learning and deep learning models',
      'Natural language processing and computer vision concepts',
    ],
  },
  {
    titulo: "Bachelor's Degree in Industrial Engineering",
    institucion: 'Universidad Tecmilenio',
    fecha: 'May 2022',
    detalles: [
      'Total quality management (TQM)',
      'Mechanical systems automation',
      'Precision mechanics and process optimization',
      'Continuous improvement and operational analysis',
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
      'Builds scalable quality assurance workflows and automation practices across development teams.',
    puntos: [
      'Designed and automated front-end and API test workflows using Python-based automation frameworks and REST API testing methods.',
      'Built KPI dashboards and QA reporting workflows that improved release visibility and accelerated defect tracking.',
      'Helped establish backend testing standards, operational controls, automation strategies, and traceability processes.',
      'Contributed to QAcore, an internal web platform designed to simplify automated endpoint testing for non-technical users.',
      'Supported QAcore workflows for managing endpoint tests and explored future security and mobile testing integrations.',
      'Contributed to a JSON-driven dashboard engine that generates KPIs, filters, tables, and ECharts visualizations from configurable definitions.',
      'Improved manual and automated test follow-up, operational traceability, and release quality workflows.',
    ],
  },
  {
    puesto: 'Technical Support Analyst | SITIC Software',
    fecha: 'May 2023 - December 2024',
    resumen:
      'Resolved technical incidents and improved support operations through analysis and process optimization.',
    puntos: [
      'Resolved technical incidents through SQL analysis and troubleshooting, improving resolution efficiency.',
      'Analyzed support tickets to identify recurring trends, bottlenecks, and opportunities to improve SLA compliance.',
      'Optimized support workflows, documentation, and operational procedures with cross-functional teams.',
      'Created Freshdesk dashboards and reporting structures, organizing support data and KPI tracking to improve follow-up and SLA visibility.',
    ],
  },
  {
    puesto: 'Systems Implementation Analyst | SITIC Software',
    fecha: 'November 2022 - May 2023',
    resumen: 'Improved implementation workflows and system deployment processes.',
    puntos: [
      'Redesigned internal documentation and operational processes to improve efficiency and standardization.',
      'Analyzed implementation bottlenecks and proposed improvements that streamlined system deployments.',
      'Supported workflow restructuring, process documentation, and operational optimization initiatives.',
    ],
  },
  {
    puesto: 'Support Engineer | ADS Advanced Data Services',
    fecha: 'August 2021 - November 2022',
    resumen: 'Provided technical support and equipment deployment across multiple branches.',
    puntos: [
      'Supported branch operations through equipment deployment and timely incident resolution.',
      'Created technical documentation and administrative controls to improve organization and traceability.',
      'Standardized workflows and support procedures as part of continuous improvement initiatives.',
    ],
  },
];

export const proyectos: Proyecto[] = [
  {
    titulo: 'File Manager',
    descripcion: 'A web application for organizing and managing files.',
    tags: ['Astro', 'FastAPI'],
    imagen: '/proyectos/manejador-archivos.svg',
  },
  {
    titulo: 'Personal Blog',
    descripcion: 'A personal space for publishing ideas and articles.',
    tags: ['Astro'],
    imagen: '/proyectos/blog-personal.svg',
  },
  {
    titulo: 'Panini Fake',
    descripcion: 'A practice project exploring a digital collectibles experience.',
    tags: ['React'],
    imagen: '/proyectos/panini-fake.svg',
  },
  {
    titulo: 'FitTrack',
    descripcion: 'A mobile app that presents a web experience inside a WebView.',
    tags: ['WebView', 'Mobile'],
    imagen: '/proyectos/fittrack.svg',
  },
  {
    titulo: 'AI Principles',
    descripcion: 'An artificial intelligence project developed with Python.',
    tags: ['Python', 'Artificial Intelligence'],
    imagen: '/proyectos/principio-ia.svg',
  },
];

export const proyectosProfesionales: Proyecto[] = [
  {
    titulo: 'QAcore - Internal QA Automation Platform | SITIC Software',
    descripcion:
      'Contributed to a web platform that helps non-technical users manage automated endpoint tests, with room for future security and mobile testing integrations.',
    tags: ['QA Automation', 'Endpoint Testing'],
  },
  {
    titulo: 'Dynamic Dashboard Engine | SITIC Software',
    descripcion:
      'Contributed to a JSON-driven dashboard engine for configurable KPIs, filters, tables, and ECharts visualizations with responsive layouts.',
    tags: ['JSON', 'ECharts', 'Analytics'],
  },
  {
    titulo: 'QA Process & Automation Structure | SITIC Software',
    descripcion:
      'Helped define endpoint testing workflows, automation strategies, operational traceability, and release quality practices.',
    tags: ['QA Workflows', 'Test Automation'],
  },
  {
    titulo: 'Support Analytics & Workflow Optimization | SITIC Software',
    descripcion:
      'Improved support operations using Freshdesk dashboards, reporting structures, and KPI tracking for follow-up and SLA visibility.',
    tags: ['Freshdesk', 'KPI Dashboards', 'Process Improvement'],
  },
];

export const tecnologias: string[] = [
  'Python',
  'SQL',
  'FastAPI',
  'REST APIs',
  'MongoDB',
  'QA Automation',
  'API Testing',
  'Playwright',
  'Postman',
  'Front-End Testing',
  'Backend Testing',
  'Test Case Design',
  'Automated Testing Workflows',
  'Power BI',
  'ETL Processes',
  'KPI Dashboards',
  'Data Analytics',
  'Data Visualization',
  'Machine Learning Fundamentals',
  'Git',
  'Agile',
  'Scrum',
  'Lean Six Sigma',
  'Continuous Improvement',
  'Process Optimization',
  'Astro',
  'React',
  'WebView',
];
