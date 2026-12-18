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
      'Helped build the QA function from scratch: testing standards, automation tooling, quality reporting, and team training.',
    puntos: [
      'Helped establish the QA department, defining QA standards for automation, backend, and security testing and documenting how analysts review each area.',
      'Contributed to QAcore, the internal QA platform: Playwright browser recording and execution, API testing for REST, GraphQL, WebSocket, and SSE, and quality reports, with pytest suites behind a coverage gate.',
      'Wrote 18 SQL verification queries that check module configuration and aggregate inventory movements by branch and warehouse, used to prepare test scenarios and validate results against the database.',
      'Designed and taught four internal courses: T-SQL, service and API testing (load, stress, and soak testing, p95/p99 latency, IEEE 829), FastAPI, and MongoDB.',
      'Contributed to the BI product line: dashboard designer, runtime, and indicator viewer front ends, the shared BI component library, and backend features such as MongoDB storage for dashboards and Keycloak authentication tied to the ERP.',
    ],
  },
  {
    puesto: 'Technical Support Analyst | SITIC Software',
    fecha: 'May 2023 - December 2024',
    resumen:
      'Solved ERP data issues with SQL, automated bulk data loads, and improved support processes and reporting.',
    puntos: [
      'Built and documented a knowledge base of 77 SQL Server solutions across more than 15 ERP modules (sales, inventory, receivables, payables, treasury, accounting, and electronic invoicing), used by the support team to resolve recurring issues.',
      'Automated customer bulk data loads (items, vehicle units, and equivalences) with staging tables, BULK INSERT, data cleanup, and catalog validation, always validated on a backup copy before running in production.',
      'Optimized ticket follow-up routines and response times; the ticket backlog went down and month-end closed with no tickets left in progress.',
      'Designed Freshdesk dashboards and reporting structures to monitor operational KPIs, ticket trends, workload distribution, and SLA performance.',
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
    fecha: 'August 2022 - November 2022',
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
//   file-manager · personal-blog · panini-fake · fittrack · ai-principles
// Pon ahí tus capturas como 1.webp, 2.webp, ... y descomenta las líneas de `imagenes`.
// Los SVG de ilustración actuales (/proyectos/*.svg) siguen funcionando mientras tanto.
export const proyectos: Proyecto[] = [
  {
    titulo: 'File Manager',
    descripcion:
      'A file processing tool (FastAPI API + React interface) that runs batch image pipelines and PDF conversions, backed by an automated quality gate with pytest, coverage thresholds, static analysis, and dependency auditing.',
    detalles: [
      'Automated quality gate: a single verify script (also run by the pre-push hook and CI) runs ruff, ruff format, mypy, project rule checks, pip-audit, and pytest with an 80% minimum coverage; the front end adds ESLint, Stylelint, TypeScript, Vitest coverage thresholds, and a bundle size budget.',
      'Batch pipelines over whole folders (dragged in with their subfolders, or uploaded as a ZIP): input → validation (paths with ".." or drive letters rejected, entry count, uncompressed size, and upload size limits) → transformation (optimize, or standardize every image to JPG, PNG, or WebP) → output as a ZIP that keeps the folder structure.',
      'Optimization keeps format and transparency, strips EXIF, honors orientation, accepts an optional maximum side, keeps the original when it would not shrink, and reports the size saved as a before/after indicator.',
      'Also converts images (PNG, JPG, WebP, ICO), builds PDFs from images or folders, and converts DOCX to PDF; operations run under timeout and concurrency limits, and every error returns a consistent { detail, request_id } body for traceability.',
      'Built on my shared engineering standards: Conventional Commits enforced by hooks and CI, Docker images verified through /health in CI, and Nginx with a strict Content Security Policy.',
    ],
    tags: [
      'Python',
      'pytest',
      'FastAPI',
      'React',
      'TypeScript',
      'Vitest',
      'GitHub Actions',
      'Docker',
      'Pillow',
    ],
    githubUrl: 'https://github.com/leojac/Manejador_archivos',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('file-manager', 'File Manager'),
  },
  {
    titulo: 'Personal Blog',
    descripcion:
      'A bilingual (Spanish/English) blog about data analysis with Excel, Python, SQL, and machine learning, built with Astro and the same automated quality pipeline as my other projects.',
    detalles: [
      'Content focused on data analysis: pivot tables, data cleaning with pandas, SQL joins, and a first regression model, organized by category with filters and text search.',
      'Articles are Markdown content collections validated against a typed schema, so a missing or invalid field fails the build instead of reaching production.',
      'Quality automation: Vitest with coverage thresholds, ESLint (including layer boundaries), Stylelint, Prettier, astro check, and a bundle size budget, all behind one verify command that runs locally, in CI, and in the Docker build.',
      'Husky and commitlint enforce Conventional Commits; CI builds the Docker image and checks /health, and Nginx serves it with security headers, including a CSP that allows the theme script by hash instead of unsafe-inline.',
    ],
    tags: ['Astro', 'TypeScript', 'Vitest', 'GitHub Actions', 'Markdown', 'Docker', 'Nginx'],
    githubUrl: 'https://github.com/leojac/Blog_personal',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('personal-blog', 'Personal Blog'),
  },
  {
    titulo: 'Panini Fake',
    descripcion:
      'An unofficial redesign concept of a manga store front end with URL-driven catalog filters, cart, and wishlist over a mock API, covered by component tests and an automated CI pipeline.',
    detalles: [
      'Disclaimer: unofficial redesign concept built for portfolio purposes; not affiliated with or endorsed by Panini. Brand names and cover art belong to their respective owners.',
      'Catalog with accordion filters (category, status, price, format, series, authors), sorting, active-filter tags, and pagination; filters live in the URL, so any view can be shared, reloaded, or revisited with the back button.',
      'Quality automation: Testing Library and Vitest with coverage thresholds, ESLint, Stylelint, Prettier, TypeScript, and a bundle size budget in one verify command, enforced by Husky, commitlint, and CI.',
      'Data access through TanStack Query over an asynchronous mock API with simulated latency, shaped to be swapped for real HTTP calls; cart and wishlist state with Zustand, persisted in localStorage.',
      'Layered architecture (app → pages → widgets → features → entities → shared) enforced by ESLint, with loading, empty, and error states on every screen; shipped as a Docker image on Nginx with security headers.',
    ],
    tags: [
      'React',
      'TypeScript',
      'Vitest',
      'GitHub Actions',
      'TanStack Query',
      'Zustand',
      'React Router',
      'Docker',
    ],
    githubUrl: 'https://github.com/leojac/Panini_fake',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('panini-fake', 'Panini Fake'),
  },
  {
    titulo: 'FitTrack',
    descripcion:
      'An offline Android app that tracks workouts for several people on one phone, turning each session into progress indicators: personal records, estimated 1RM, and CSV exports.',
    detalles: [
      'Performance indicators: training history by day with per-person filter and search, personal records (PRs), and estimated one-rep max using the Epley formula.',
      'Data export for analysis: history can be shared as CSV, and full or single-day backups can be restored, merging day backups without deleting existing data.',
      'Log exercises with different reps and weight per set, load saved routines, and use the weight percentage and kg/lb converters.',
      'The interface is a single-file web app inside an Android WebView; native Java code adds what the web cannot: AlarmManager scheduling, a foreground service for the rest alarm (it rings with the screen locked), and a countdown notification.',
    ],
    tags: ['Android', 'Java', 'JavaScript', 'WebView', 'CSV', 'Gradle'],
    githubUrl: 'https://github.com/leojac/FitTrack',
    // demoUrl: 'https://tu-pagina.com', // descomenta cuando tenga página publicada
    ...fotosDe('fittrack', 'FitTrack'),
  },
  {
    titulo: 'AI Principles',
    descripcion:
      'Jupyter notebooks from my master’s degree in artificial intelligence, covering data analysis and visualization, machine learning, language and image processing, and neural networks in Python.',
    detalles: [
      'Data analysis and visualization with pandas, NumPy, Matplotlib, seaborn, and Plotly: dataset exploration, function visualization, and model evaluation with confusion matrices.',
      'Machine learning with scikit-learn: classification, clustering (including hierarchical clustering), decision trees, genetic programming, and route optimization.',
      'Language, vision, and deep learning: BERT and GPT models, a Hidden Markov Model tagger, Pix2Pix, RANSAC, face and object detection, and neural networks with TensorFlow and Hugging Face Transformers; plus an IBM Watson pipeline.',
      '28 notebooks in four modules, with a reproducible Python 3.11 environment whose pinned constraints keep TensorFlow, NumPy, and pandas compatible; credentials are read from a local .env excluded from the repository.',
    ],
    tags: [
      'Python',
      'pandas',
      'scikit-learn',
      'Matplotlib',
      'NumPy',
      'seaborn',
      'Plotly',
      'Jupyter',
      'TensorFlow',
      'Transformers',
      'OpenCV',
      'IBM Watson',
    ],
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
      'Dashboard Designer: a visual builder with per-device layouts (desktop, tablet, mobile) where datasets, metrics, filters, and views are configured; it produces a JSON contract (config, items, layout, data) and previews it with the same runtime used in production.',
      'Components include KPIs (sparkline, bar, progress, radial, and gauge variants with secondary metrics), ECharts visualizations, advanced tables, kanban boards, and dynamic filters, with data from REST APIs and server-sent events.',
      'Dynamic Dashboard Runtime: renders any published dashboard from its JSON contract without rebuilding the front end, inside the company launcher with shared session and theme.',
      'Indicator Viewer: lists the indicators each user is allowed to see (favorites, most used, and by section), resolving permissions from the backend before opening them.',
      'Backend (FastAPI): MongoDB storage for the dashboard JSON contracts (create, list, update, delete), Keycloak authentication tied to the ERP, permission and favorites endpoints for the viewer, and an email notification endpoint with an HTML template, all with pytest tests.',
      'Quality automation in each repository: a verify pipeline (component usage check, ESLint, Stylelint, TypeScript, Vitest with coverage, build, and bundle size budgets), Husky with commitlint and branch naming rules, CI, and Docker images.',
    ],
    tags: [
      'Business Intelligence',
      'Dashboards',
      'KPIs',
      'ECharts',
      'React',
      'TypeScript',
      'Vitest',
      'JSON Configuration',
      'FastAPI',
      'MongoDB',
      'Docker',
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
      'Browser test automation with Playwright: interactive recording in a dedicated recorder service, automated execution, and evidence capture (screenshots, history, and failure analysis).',
      'API testing for REST, GraphQL, WebSocket, and SSE endpoints, organized into test plans and execution cycles that can be run, cancelled, or re-run for failed cases only.',
      'Quality reporting: quality, stability, error, and endpoint performance reports with ECharts, live execution monitoring over WebSockets, and HTML/PDF export rendered with Chromium.',
      'Tested itself: pytest suites (including isolated MongoDB and real-browser tests) behind a coverage gate, ruff and mypy, Vitest and Playwright end-to-end tests on the front end, an API contract check against the OpenAPI schema, and pre-push hooks running the full verify pipeline.',
      'Built to scale: a MongoDB-backed job queue with separate workers, Prometheus-style metrics, and Docker Compose profiles with replicated API instances behind an Nginx gateway.',
    ],
    tags: [
      'Playwright',
      'Pytest',
      'Python',
      'FastAPI',
      'API Testing',
      'React',
      'TypeScript',
      'MongoDB',
      'WebSockets',
    ],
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
    titulo: 'ERP Data Operations - SQL Bulk Loads, Support & QA Queries | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'A library of SQL Server processes I wrote for the company ERP: bulk data loads, data corrections and reports for support, and verification queries for QA, organized by module.',
    detalles: [
      'Bulk data loads (items, vehicle units, and unit-of-measure equivalences): Excel layout → tab-delimited file → staging table → BULK INSERT → cleanup of special characters → validation against related catalogs (adding missing brands, colors, or categories) → load into production tables.',
      'Every load runs first on a backup copy for the customer to validate, and only then on the production database.',
      '77 documented support solutions across more than 15 ERP modules (sales, inventory, accounts receivable and payable, treasury, accounting, purchasing, payroll, daily close), including balance recalculation, document and status corrections, and resolution of electronic invoicing (CFDI) stamping errors.',
      'Operational SQL reports: invoices with outstanding balances by payment method, monthly transport documents, unfinished service orders, customer data extracts, and web session activity.',
      '18 QA queries that check module configuration and aggregate inventory movements by branch and warehouse, used to prepare test scenarios and verify results against the database.',
    ],
    tags: [
      'SQL Server',
      'T-SQL',
      'ETL',
      'Data Validation',
      'BULK INSERT',
      'Reporting',
      'ERP',
      'CFDI',
    ],
    portada: foto(
      'erp-data-operations',
      '1.webp',
      'Bulk load pipeline from Excel layout to production, with support metrics and a sample SQL validation query (illustrative representation)',
    ),
    imagenes: [
      foto(
        'erp-data-operations',
        '1.webp',
        'Bulk load pipeline from Excel layout to production, with support metrics and a sample SQL validation query (illustrative representation)',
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
      'Designed and taught internal courses for the QA team: T-SQL from basics to intermediate level with hands-on exercise scripts, service and API testing (load, stress, spike, and soak testing, IEEE 829 test documentation, and SLO/SLA metrics such as p95 and p99 latency), FastAPI, and MongoDB.',
      'Contributed to process improvement initiatives across QA, Technical Support, and Systems Implementation departments, focusing on workflow optimization, standardization, and operational efficiency.',
      'Developed reporting structures, KPI dashboards, and data management workflows to improve operational visibility, performance tracking, and decision-making.',
      'Supported the establishment of QA methodologies, testing workflows, implementation procedures, and support monitoring processes, contributing to departmental development, continuous improvement, analytics, and operational optimization.',
    ],
    tags: ['Process Optimization', 'KPI Dashboards', 'QA', 'Continuous Improvement', 'Analytics'],
    portada: foto(
      'departmental-process-improvement',
      '1.webp',
      'Continuous improvement overview: DMAIC phases, initiatives by department, internal courses, and outcomes (illustrative representation)',
    ),
    imagenes: [
      foto(
        'departmental-process-improvement',
        '1.webp',
        'Continuous improvement overview: DMAIC phases, initiatives by department, internal courses, and outcomes (illustrative representation)',
      ),
    ],
  },
  {
    titulo: 'SITIC BI Components - Dashboard Component Library | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'The shared React component library behind the BI dashboards: KPIs, tables, charts, maps, and filters, versioned and published as npm packages and as a CDN bundle.',
    detalles: [
      'Monorepo with a core package (types, number formats, dataset reading, and Excel export) and a UI package of atoms, molecules, and organisms exposed through 26 granular subpath imports, consumed by the Dashboard Designer, the dynamic runtime, ETL Studio, and IAneth.',
      'Components include KPI cards, data tables and expandable tables, chart frames, geographic maps with MapLibre, dynamic filters, kanban boards, and detail modals.',
      'Performance work documented in the changelog: memoizing the expandable table cut expansion with 20,000 rows from about 280 ms to about 54 ms, and the CDN bundle has a size budget (320 KiB raw, 94 KiB gzip).',
      'Quality and release process: Vitest suites with 80% line, function, and statement coverage thresholds on the core, smoke tests of the built output, subpath resolution checks, a release preflight script, a changelog per version, and documentation for each component family.',
      'The CDN bundle is served from a Cloudflare Worker that only answers HMAC-signed, expiring URLs.',
    ],
    tags: [
      'React',
      'TypeScript',
      'Component Library',
      'Business Intelligence',
      'Vitest',
      'Rspack',
      'Turborepo',
      'MapLibre',
      'Cloudflare Workers',
    ],
    // Usa las capturas del Dashboard Designer y del runtime dinámico: la librería se hizo para ellos.
    portada: foto(
      'bi-dashboard-ecosystem',
      '2.webp',
      'Dynamic dashboard runtime built with the library: KPI cards, a ranking table, and trend charts (illustrative representation)',
    ),
    imagenes: [
      foto(
        'bi-dashboard-ecosystem',
        '1.webp',
        'Dashboard Designer composing a dashboard from library components with a properties panel (illustrative representation)',
      ),
      foto(
        'bi-dashboard-ecosystem',
        '2.webp',
        'Dynamic dashboard runtime built with the library: KPI cards, a ranking table, and trend charts (illustrative representation)',
      ),
    ],
  },
  {
    titulo: 'ETL Studio - Visual ETL Pipeline Designer | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'Front end of a visual wizard to design, validate, schedule, publish, and run ETL pipelines that move data from SQL databases, CSV, and Excel files into analytical destinations.',
    detalles: [
      'Built the React front end; pipelines are executed by the ETL Studio API (SQL Server to Apache Doris), for which I containerized the service with Docker Compose and a release script.',
      'Sources: tables, views, stored procedures, free SQL queries, CSV, and Excel, with schema, file, and sheet exploration, parameter discovery, and data preview before saving.',
      'Transformation and load: column selection with aliases and order, filters and calculated columns, and SQL Server or Apache Doris destinations with load modes, batches, keys, and partitions.',
      'Operations: manual, daily, weekly, monthly, or cron schedules, JSON export and import, builds that can be published or unpublished, and a preview mode when the API is unavailable.',
      'Quality automation: Vitest and Testing Library, ESLint, Stylelint, a bundle size budget, Husky with commitlint and branch naming rules, CI, and Docker images.',
    ],
    tags: [
      'ETL',
      'SQL',
      'Data Pipelines',
      'React',
      'TypeScript',
      'SQL Server',
      'Apache Doris',
      'Vitest',
    ],
    portada: foto(
      'etl-studio',
      '1.webp',
      'ETL Studio pipeline list with status KPIs and the actions menu (illustrative representation)',
    ),
    imagenes: [
      foto(
        'etl-studio',
        '1.webp',
        'ETL Studio pipeline list with status KPIs and the actions menu (illustrative representation)',
      ),
      foto(
        'etl-studio',
        '2.webp',
        'Pipeline summary step: source, transformations, destination, and schedule (illustrative representation)',
      ),
    ],
  },
  {
    titulo: 'IAneth - AI Data Assistant | SITIC Software',
    demoUrl: 'https://siticsoftware.com/',
    demoEtiqueta: 'Company site',
    descripcion:
      'Front end and ERP authentication layer of the company AI assistant, a chat that answers questions about operational data (sales, customers, CRM, inventory) with tables and charts.',
    detalles: [
      'Built the React front end: streamed answers over server-sent events, model and context selection, attachments, and a conversation history with search, pin, rename, duplicate, export, and delete.',
      'Tabular answers are turned into tables and ECharts visualizations using the shared BI component library; also includes a monthly usage view.',
      'ERP integration and security: the app runs standalone or inside the company launcher, reuses the ERP session token so the backend resolves user, company, and permissions, shows suggestions only for the areas the user is authorized for, and loads protected files through signed URLs.',
      'Backend ERP connection (FastAPI): JWT validation with Keycloak (RS256 against cached JWKS, issuer and expiry checks), per-tenant database resolution from token claims, and a permission-based authorization context applied to the agent endpoints, covered by offline pytest tests.',
      'Quality automation: Vitest suites, ESLint, Stylelint, encoding and component usage checks, a size budget for the charts chunk, Husky with commitlint, a CI pipeline for the backend image, and Docker images.',
    ],
    tags: [
      'AI Assistant',
      'React',
      'TypeScript',
      'FastAPI',
      'Keycloak',
      'JWT',
      'ECharts',
      'SSE',
      'pytest',
    ],
    portada: foto(
      'ianeth',
      '2.webp',
      'IAneth answer with a results table, bar chart, and conversation history (illustrative representation)',
    ),
    imagenes: [
      foto(
        'ianeth',
        '1.webp',
        'IAneth welcome screen with suggested questions (illustrative representation)',
      ),
      foto(
        'ianeth',
        '2.webp',
        'IAneth answer with a results table, bar chart, and conversation history (illustrative representation)',
      ),
    ],
  },
];

export const habilidades: GrupoHabilidades[] = [
  {
    categoria: 'QA & Test Automation',
    items: [
      'QA Automation',
      'Playwright',
      'Pytest',
      'Vitest',
      'Postman',
      'API Testing (REST, GraphQL, WebSocket, SSE)',
      'Performance Testing',
      'Test Case Design',
      'Test Plans & Cycles',
    ],
  },
  {
    categoria: 'Business Intelligence & Analytics',
    items: [
      'Power BI',
      'KPI Dashboards & Reporting',
      'ECharts',
      'Data Visualization',
      'Data Analytics',
      'Pandas',
    ],
  },
  {
    categoria: 'Data & Databases',
    items: [
      'SQL',
      'SQL Server (T-SQL)',
      'MongoDB',
      'ETL Processes',
      'Bulk Data Loads',
      'Data Validation',
    ],
  },
  {
    categoria: 'Programming & Backend',
    items: ['Python', 'FastAPI', 'REST APIs', 'React', 'TypeScript', 'JavaScript'],
  },
  {
    categoria: 'DevOps & Methodologies',
    items: [
      'Git',
      'Docker',
      'CI/CD',
      'Lean Six Sigma',
      'Continuous Improvement',
      'Process Optimization',
      'Agile & Scrum',
      'Technical Training',
    ],
  },
];
