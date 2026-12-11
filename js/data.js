/* =====================================================================
   CONTENIDO DEL PORTFOLIO
   ---------------------------------------------------------------------
   Todo el texto de la web sale de este archivo. Para actualizar algo
   (un enlace, un curso nuevo, una certificación...) solo tienes que
   editar aquí; el diseño se genera solo.

   PENDIENTES (déjalos en "" y no se muestran):
     - config.linkedin  -> URL de tu perfil
     - config.github    -> URL de tu perfil
     - config.photo     -> ruta a tu foto, p. ej. "assets/img/foto.jpg"
     - config.cvPdf     -> sube tu CV a esa ruta (si no existe, el botón
                           abre el modo lectura)
   ===================================================================== */

window.PORTFOLIO = {
  config: {
    name: "Guillermo Gómez Rivas",
    first: "Guillermo",
    last: "Gómez Rivas",
    initials: "Guillermo Gómez Rivas",
    role: "Arquitecto Cloud Junior",
    tagline:
      "Ingeniero informático en constante aprendizaje, enfocado en diseñar y desplegar soluciones en la nube automatizadas, seguras y escalables.",
    email: "guillermogr13@yahoo.es",
    linkedin: "https://www.linkedin.com/in/guillermo-gomez-rivas",
    github: "https://github.com/guillermogomezr",
    photo: "assets/img/foto-perfil.jpg",
    cvPdf: "assets/cv-guillermo-gomez-rivas.pdf",
    tfgUrl: "https://oa.upm.es/98407/", // TFG publicado en el Archivo Digital UPM
    location: "Rivas-Vaciamadrid (Madrid)",
    availability:
      "Vehículo propio y disponibilidad para desplazarme o cambiar de residencia, a nivel nacional e internacional.",
    availabilityShort: "Nacional e internacional · vehículo propio",
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "B1 · preparando el B2" },
    ],
    seeking: "abierto a nuevos retos en cloud y DevOps",
    revision: "v1.1",
    date: "12/2026",
  },

  about:
    "Soy ingeniero informático por la Universidad Politécnica de Madrid y he trabajado como arquitecto cloud junior en Decide Soluciones SL, donde diseñé y puse en producción desde cero un asistente de IA sobre la documentación técnica de la empresa en Google Cloud. Antes, en mis prácticas como científico de datos, desplegué de forma prácticamente autónoma una solución completa de previsión de la demanda en Oracle Cloud Infrastructure, desde la automatización de los procesos hasta la gestión de accesos bajo el principio de mínimo privilegio. Soy constante, curioso y disfruto explicando lo complejo de forma sencilla, algo que he cultivado durante más de siete años como entrenador de bádminton. Busco seguir creciendo como arquitecto cloud o ingeniero DevOps, enfrentándome a nuevos retos en la nube y profundizando en la infraestructura como código con Terraform y en las tecnologías del ecosistema cloud.",

  /* -------------------------------------------------------------------
     NODOS DEL PLANO
     tier: fila del plano (0 perfil, 1 experiencia, 2 proyectos, 3 formación)
     col:  columna (1, 2 o 3). span: columnas que ocupa.
     status: running | done | deploying | live
     ------------------------------------------------------------------- */
  nodes: [
    {
      id: "visitante",
      slug: "visitante",
      tier: 0, col: 1, icon: "user", kind: "visitor",
      title: "Tú",
      sub: "Visitante · reclutador",
      meta: "origen de la petición",
      note: "estás aquí",
      noteSide: "below",
      passive: true,
    },
    {
      id: "about",
      slug: "sobre-mi",
      tier: 0, col: 2, icon: "balancer", kind: "gateway",
      address: "module.perfil.sobre_mi",
      title: "Sobre mí",
      sub: "Punto de entrada",
      meta: "enruta hacia todo lo demás",
      status: "live", statusText: "Activo",
    },
    {
      id: "actividades",
      slug: "actividades",
      tier: 1, col: 1, icon: "shuttle", kind: "activity",
      address: "module.experiencia.docencia_y_deporte",
      title: "Entrenador y profesor",
      sub: "Club Bádminton Rivas · IPAFD",
      meta: "+7 años",
      status: "live", statusText: "Activo",
      note: "+7 años en el mismo club",
      noteSide: "below",
      items: [
        { title: "Entrenador de bádminton", org: "Club Bádminton Rivas", time: "Más de 7 años", text: "Grupos de niños de entre 6 y 10 años." },
        { title: "Entrenador de bádminton", org: "IPAFD", time: "1 año", text: "Alumnos de secundaria." },
        { title: "Profesor particular de matemáticas", org: "2.º de Bachillerato", time: "1 año", text: "" },
      ],
    },
    {
      id: "datos",
      slug: "cientifico-de-datos",
      tier: 1, col: 2, icon: "compute", kind: "experience",
      address: "module.experiencia.cientifico_datos",
      title: "Científico de datos",
      sub: "Decide Soluciones SL",
      meta: "02/2026 — 06/2026",
      type: "Prácticas curriculares",
      status: "done", statusText: "Completado",
      bullets: [
        'Responsable del despliegue en la nube de un sistema de previsión de la demanda para una empresa del sector eléctrico: automatización completa en Oracle Cloud Infrastructure, gestión de accesos e interlocución técnica con Oracle y con el cliente (ver proyecto {{demand}}).',
        "Inicio del desarrollo de una solución en Azure basada en un agente de IA que actúa como consultor interno para una empresa del sector del transporte.",
      ],
      stackText: ["Python", "OCI Data Science", "Oracle Autonomous Database", "OCI Object Storage", "OCI IAM", "Azure"],
    },
    {
      id: "cloud",
      slug: "arquitecto-cloud",
      tier: 1, col: 3, icon: "compute", kind: "experience",
      address: "module.experiencia.arquitecto_cloud_jr",
      title: "Arquitecto Cloud Jr.",
      fullTitle: "Arquitecto Cloud Junior",
      sub: "Decide Soluciones SL",
      meta: "09/2026 — 12/2026",
      type: "Prácticas extracurriculares",
      status: "done", statusText: "Completado",
      bullets: [
        "Diseño y desarrollo desde cero de un asistente de IA sobre la documentación técnica de la empresa, desplegado en Google Cloud con Terraform, con inicio de sesión único y permisos por usuario (ver proyecto {{mcp}}).",
        "Presentación semanal de avances ante el equipo, donde cada semana se mostraban las novedades de todos los proyectos: una experiencia muy enriquecedora que me ha dado soltura para presentar ante distintos públicos.",
        "Aprendizaje de la forma correcta de llevar un proyecto de principio a fin: decisiones de arquitectura documentadas, versionado, infraestructura como código y documentación para quien lo mantenga después.",
      ],
      stackText: ["GCP", "Terraform", "Python", "Docker", "Vertex AI", "Microsoft Entra ID"],
    },
    {
      id: "acm",
      slug: "a-critical-mind",
      tier: 2, col: 1, icon: "clapper", kind: "project",
      address: "module.proyectos.a_critical_mind",
      title: "A Critical Mind",
      sub: "Trabajo de Fin de Grado",
      meta: "Spring Boot · Docker · Render",
      status: "live", statusText: "En producción",
      long: "A Critical Mind (Trabajo de Fin de Grado): Aplicación Web para la Consulta y Análisis de Críticas Cinematográficas Profesionales",
      problem:
        "En las plataformas de cine más populares, las críticas profesionales conviven sin ninguna jerarquía con miles de opiniones no expertas y quedan eclipsadas.",
      solution:
        "Aplicación web en la que solo críticos verificados pueden valorar películas y publicar reseñas, mientras que los espectadores consultan las fichas, disfrutan de contenido multimedia (tráileres, entrevistas o making-of) y votan las críticas con «me gusta» o «no me gusta» para establecer un ranking por relevancia.",
      role: "Proyecto individual, desde la idea y las pruebas con usuarios del TFG hasta su publicación en internet. Tras entregarlo lo he seguido mejorando y la nueva versión ya está en producción.",
      did: [
        "<b>Validación de la necesidad:</b> diseño, difusión (en español e inglés) y análisis de encuestas dirigidas a críticos y a espectadores.",
        "<b>Estudio legal y normativo:</b> derechos sobre el material audiovisual y protección de datos personales.",
        "<b>Análisis y diseño:</b> requisitos, arquitectura cliente-servidor de tres capas y modelado de la base de datos (diagramas entidad-relación y EER).",
        "<b>Desarrollo full stack:</b> backend en Java con Spring Boot (entidades, repositorios, servicios y una API REST con respuestas en JSON) y frontend en HTML5, CSS3 y JavaScript, con módulos ES, accesible y adaptado a móvil.",
        "<b>Publicación en internet:</b> backend en un contenedor Docker (imagen multi-stage, usuario sin privilegios y JVM ajustada a 512 MB) en Render, frontend como sitio estático y base de datos gestionada en TiDB Cloud (compatible con MySQL), con el despliegue descrito como código y los secretos fuera del repositorio.",
        "<b>Seguridad:</b> autenticación con JWT, contraseñas cifradas con BCrypt, límites de intentos de inicio de sesión y de registros, política de seguridad de contenidos (CSP) estricta y revisión con una prueba de penetración antes de publicar.",
        "<b>Panel de administración</b> con dos niveles de permisos (administrador y superadministrador): aprobación de las solicitudes de críticos revisando su CV, gestión del catálogo y de las cuentas, y registro de auditoría de todas las acciones.",
        "<b>Nuevas funcionalidades:</b> catálogo de más de 8000 películas importado de la API de TMDB (sustituye al web scraping inicial), búsqueda con sugerencias y filtros combinables, perfil de usuario, modo invitado y cumplimiento del RGPD (consentimiento, edición y borrado de la cuenta).",
        "<b>Pruebas:</b> de la API con Postman, de integración entre frontend y backend y de usabilidad con usuarios reales para cada perfil; después, tests unitarios con JUnit y pruebas end-to-end automatizadas con Playwright.",
      ],
      stackText: ["Java 21", "Spring Boot", "Spring Security (JWT)", "MySQL", "TiDB Cloud", "Docker", "Render", "API REST", "API de TMDB", "HTML5", "CSS3", "JavaScript", "Postman", "JUnit", "Playwright"],
      result:
        "Web publicada y abierta a cualquiera, con perfiles de crítico, espectador, invitado y administrador, cada uno con sus permisos. El MVP del TFG se validó con usuarios reales mediante pruebas end-to-end y la versión actual lo amplía con todo lo anterior.",
      gallery: [
        { src: "assets/img/acm-portada.jpg", alt: "Portada de A Critical Mind, desde la que se elige entrar como espectador, crítico o invitado" },
        { src: "assets/img/acm-filtros.jpg", alt: "Búsqueda con filtros: películas dirigidas por Pedro Almodóvar, de la más reciente a la más antigua" },
      ],
      live: "https://a-critical-mind.onrender.com/",
      download: "tfg",
    },
    {
      id: "demand",
      slug: "demand-forecast",
      tier: 2, col: 2, icon: "forecast", kind: "project",
      address: "module.proyectos.demand_forecast",
      title: "Demand Forecast",
      sub: "Empresa del sector eléctrico",
      meta: "OCI · 4 pipelines",
      status: "done", statusText: "Desplegado",
      long: "Demand Forecast para una Empresa del Sector Eléctrico",
      problem:
        "La empresa necesitaba anticipar la demanda mensual de sus productos por cliente y referencia a partir de su histórico de ventas, y disponer de esas previsiones de forma automática y recurrente.",
      role:
        "Proyecto en equipo en el que me encargué del despliegue, la automatización y la seguridad de la solución en la nube; el tratamiento de los datos y el modelado los desarrolló el resto del equipo.",
      did: [
        "<b>Despliegue en OCI Data Science:</b> entorno Conda personalizado publicado en Object Storage, scripts encapsulados en Jobs gestionados mediante SDK y orquestados en cuatro Pipelines (limpieza de datos, entrenamiento, reentrenamiento con los últimos tres años y consolidación y validación de resultados), con ejecución programada mediante Schedules.",
        "<b>Seguridad:</b> autenticación mediante Resource Principal, grupos dinámicos y políticas IAM que conceden únicamente los permisos imprescindibles para cada servicio (Jobs, Pipelines y Schedules).",
        "<b>Documentación</b> técnica completa del despliegue para que la solución pueda reproducirse y mantenerse.",
        "<b>Reuniones</b> con el proveedor cloud (Oracle) y con el cliente para coordinar los requisitos y la puesta en marcha del despliegue.",
      ],
      stackText: ["OCI Data Science (Notebook Sessions, Jobs, Pipelines, Schedules)", "OCI Object Storage", "Oracle Autonomous Database", "OCI IAM", "Conda", "Python", "SQL"],
      result:
        "Solución end-to-end en la nube que genera de forma automática y periódica previsiones de demanda listas para que el cliente las consuma, sin intervención manual.",
      diagram: "demand",
      privateNote: "El código no es público (proyecto para cliente). El diagrama está anonimizado.",
    },
    {
      id: "mcp",
      slug: "servidor-mcp",
      tier: 2, col: 3, icon: "plug", kind: "project",
      address: "module.proyectos.servidor_mcp",
      title: "Servidor MCP",
      sub: "Asistente de IA sobre la documentación",
      meta: "GCP · Terraform · Entra ID",
      status: "live", statusText: "En uso",
      note: "de cero a producción",
      noteSide: "right",
      long: "Servidor MCP: Asistente de IA sobre la Documentación Técnica de la Empresa",
      problem:
        "La documentación técnica de la empresa estaba centralizada en una wiki interna. Para encontrar algo había que buscarlo a mano entre miles de páginas, y la necesidad era poder preguntarle directamente, en lenguaje natural y sin escribir código, desde el asistente de IA que ya usa el equipo. Además, parte de esa documentación es confidencial y no todo el mundo puede verla.",
      solution:
        "Servidor MCP desplegado en Google Cloud Platform que conecta el asistente de IA con esa documentación: busca por palabras clave y por significado, responde como un experto citando sus fuentes y solo utiliza lo que la persona que pregunta tiene permiso para ver. Incluye una wiki web para leer, buscar, editar y crear documentación sin IA, y se actualiza sola cada noche.",
      role:
        "Proyecto propio que diseñé y desarrollé desde cero, desde el análisis inicial a la puesta en producción. Mi supervisor me orientó en la elección de las tecnologías y me inculcó las buenas prácticas y una forma ordenada de proceder; el diseño, el desarrollo, el despliegue y la puesta en marcha los hice yo. Además de sacarlo adelante, he aprendido muchísimo sobre cómo llevar correctamente un proyecto de principio a fin.",
      did: [
        "<b>Diseño de la arquitectura</b> en Google Cloud a partir de la necesidad, con cada decisión técnica registrada y justificada en un ADR (Architecture Decision Record).",
        "<b>Ingesta de la documentación:</b> pipeline que incorpora la documentación de la wiki, la limpia, valida su calidad y la trocea con un troceador propio adaptado a su estructura.",
        "<b>Búsqueda híbrida:</b> por palabras clave (BM25) y por significado (embeddings con Vertex AI), combinadas mediante fusión RRF. La elegí evaluando una batería de 50 preguntas con respuesta conocida, y acertó las 50.",
        "<b>Infraestructura como código con Terraform</b> en GCP (región de Madrid): Cloud Run Services para el servidor y el portal, Cloud Run Jobs para la ingesta y la indexación, y actualización automática cada noche con Cloud Scheduler y Workflows.",
        "<b>Seguridad:</b> inicio de sesión único con Microsoft Entra ID (OAuth 2.0 con PKCE), permisos de lectura y escritura por usuario aplicados dentro de la propia búsqueda (lo que alguien no puede ver ni siquiera se busca), una cuenta de servicio por componente con mínimo privilegio y ningún secreto almacenado.",
        "<b>Portal de permisos</b> desde el que el equipo responsable asigna a cada persona qué documentación puede consultar o editar, con auditoría de cada consulta, acceso y cambio en Cloud Logging y alertas por correo.",
        "<b>Wiki web y escritura colaborativa:</b> la documentación se puede leer, buscar, editar y crear desde el navegador o desde la propia IA, con borradores que revisa su autor, editor visual y bloqueo para que dos personas no editen la misma página a la vez.",
        "<b>Skill para Claude</b> que le enseña a operar con la herramienta: cuándo consultar la documentación sin que haya que pedírselo, cómo citar las fuentes y cómo guardar o publicar documentación nueva.",
        "<b>Reuniones con el equipo</b> para recoger los requisitos, revisar los avances y acordar los siguientes pasos, y <b>coordinación con los equipos de soporte y seguridad</b> para dar de alta la aplicación en Entra ID y gestionar los accesos a la documentación.",
        "<b>Control de la facturación</b> del proyecto en la nube para no salirnos del presupuesto.",
        "<b>Documentación</b> del proyecto en tres documentos (arquitectura, manual de uso y guía de evolución) en formato HTML.",
      ],
      stackText: ["Python", "MCP (FastMCP)", "SQLite FTS5", "Vertex AI", "Cloud Run (Services y Jobs)", "Cloud Storage", "Cloud Scheduler", "Workflows", "Cloud Logging y Monitoring", "Artifact Registry", "Cloud Build", "IAM", "Terraform", "Docker", "Microsoft Entra ID (OAuth 2.0)"],
      result:
        "Herramienta en uso dentro de la empresa: el asistente de IA responde sobre más de 25.000 páginas de documentación citando sus fuentes, y cada persona ve solo lo que le corresponde. La presenté a todo el equipo con muy buena acogida y, aunque ha sido un trabajo largo, me ha dado tiempo a terminar todo lo que quería con un alto grado de usabilidad y un coste en la nube muy contenido.",
      diagram: "mcp",
      privateNote: "El código no es público (proyecto interno). El diagrama está simplificado.",
    },
    {
      id: "upm",
      slug: "ingenieria-informatica",
      tier: 3, col: 1, icon: "database", kind: "education",
      address: "module.formacion.grado_ingenieria_informatica",
      title: "Ingeniería Informática",
      sub: "Universidad Politécnica de Madrid",
      meta: "2022 — 2026",
      status: "done", statusText: "Graduado",
      note: "aquí empezó todo",
      noteSide: "below",
    },
    {
      id: "cursos",
      slug: "cursos",
      tier: 3, col: 2, span: 2, icon: "bucket", kind: "courses",
      address: "module.formacion.bucket_formacion_continua",
      title: "Formación continua",
      sub: "Cisco · Coursera · Decide · Santander",
      meta: "8 objetos",
      status: "running", statusText: "Sigue creciendo",
    },
  ],

  edges: [
    { from: "visitante", to: "about" },
    { from: "about", to: "actividades" },
    { from: "about", to: "datos" },
    { from: "about", to: "cloud" },
    { from: "datos", to: "cloud", label: "evolución" },
    { from: "datos", to: "demand" },
    { from: "cloud", to: "mcp" },
    { from: "upm", to: "acm", label: "TFG" },
    { from: "upm", to: "cursos", label: "formación continua" },
  ],

  tiers: [
    { name: "perfil", label: "edge · perfil", cidr: "10.0.0.0/24" },
    { name: "experiencia", label: "subred · experiencia", cidr: "10.0.1.0/24" },
    { name: "proyectos", label: "subred · proyectos", cidr: "10.0.2.0/24" },
    { name: "formacion", label: "almacenamiento · formación", cidr: "10.0.3.0/24" },
  ],

  /* Formación: cuando tengas certificaciones oficiales añádelas aquí.
     Formato: { name, org, year, url } -> aparecerán por encima de los cursos. */
  certifications: [],

  courses: [
    {
      group: "Cloud, redes e infraestructura",
      items: [
        { name: "Cloud & DevOps", org: "Decide Soluciones SL", year: "2026" },
        { name: "CCNA: Introduction to Networks", org: "Cisco", year: "2025" },
        { name: "CCNA: Switching, Routing and Wireless Essentials", org: "Cisco", year: "2025" },
        { name: "CCNA: Enterprise Networking, Security, and Automation", org: "Cisco", year: "2025" },
      ],
    },
    {
      group: "Inteligencia artificial y datos",
      items: [
        { name: "GenAI", org: "Decide Soluciones SL", year: "2026" },
        { name: "IBM: Data Science Methodology", org: "Coursera", year: "2026" },
        { name: "Universidad de los Andes: Fundamentos del uso de IA generativa", org: "Coursera", year: "2025" },
        { name: "Introducción a la Ciencia de Datos", org: "Santander", year: "2024" },
      ],
    },
  ],

  /* STACK: used = ids de los nodos donde se usa (resalta el plano al filtrar) */
  stack: [
    { group: "Cloud", items: [
      { id: "oci", name: "OCI", full: "Oracle Cloud Infrastructure", used: ["datos", "demand"], desc: "Despliegue completo y prácticamente autónomo de una solución de previsión de la demanda con OCI Data Science (Jobs, Pipelines y Schedules), Object Storage, Autonomous Database e IAM." },
      { id: "gcp", name: "GCP", full: "Google Cloud Platform", used: ["cloud", "mcp"], desc: "Diseño y despliegue desde cero del {{mcp}}: Cloud Run (Services y Jobs), Cloud Storage, Vertex AI, Workflows y Cloud Scheduler, Cloud Logging y Monitoring, Artifact Registry, Cloud Build e IAM, todo mediante Terraform." },
      { id: "azure", name: "Azure", full: "Microsoft Azure", used: ["datos"], desc: "Primeros pasos en el desarrollo de una solución basada en un agente de IA." },
      { id: "paas", name: "Render · TiDB", full: "Render y TiDB Cloud", used: ["acm"], desc: "Publicación de {{acm}}: backend en un contenedor Docker y frontend estático en Render, base de datos gestionada en TiDB Cloud y despliegue descrito como código, con la configuración y los secretos en variables de entorno." },
    ]},
    { group: "Infraestructura como código", items: [
      { id: "terraform", name: "Terraform", used: ["cloud", "mcp"], desc: "Toda la infraestructura del {{mcp}} en GCP definida y desplegada como código: servicios y jobs de Cloud Run, almacenamiento, actualización nocturna, auditoría, alertas y permisos IAM." },
    ]},
    { group: "Control de versiones", items: [
      { id: "git", name: "Git", used: ["cloud", "mcp", "acm"], desc: "Control de versiones en todos mis proyectos: GitLab en el {{mcp}}, con ramas de trabajo, versionado SemVer y CHANGELOG, y GitHub en mis proyectos personales, como {{acm}} y este portfolio." },
    ]},
    { group: "Seguridad e identidades", items: [
      { id: "iam", name: "IAM · mínimo privilegio", used: ["demand", "mcp"], desc: "Diseño de políticas IAM en OCI ({{demand}}) y de una cuenta de servicio por componente en GCP ({{mcp}}) que conceden únicamente los permisos imprescindibles para cada función." },
      { id: "sso", name: "SSO", full: "SSO y control de accesos", used: ["mcp"], desc: "Inicio de sesión único con Microsoft Entra ID (OAuth 2.0 con PKCE) y permisos de lectura y escritura por usuario en el {{mcp}}, aplicados dentro de la propia búsqueda y gestionados desde un portal de administración con auditoría." },
      { id: "appsec", name: "Seguridad web", full: "Seguridad de aplicaciones web", used: ["acm"], desc: "Autenticación con JWT, contraseñas con BCrypt, límites de intentos, CSP estricta y permisos por rol en {{acm}}, revisado con una prueba de penetración antes de publicarlo." },
    ]},
    { group: "Contenedores y sistemas", items: [
      { id: "docker", name: "Docker", used: ["acm", "mcp"], desc: "Contenedor del backend de {{acm}} para su despliegue en Render (imagen multi-stage, usuario sin privilegios y JVM ajustada a 512 MB) e imágenes del {{mcp}} construidas con Cloud Build y desplegadas en Cloud Run." },
      { id: "linux", name: "Linux · Bash", full: "Linux (Ubuntu) y Bash", used: [], desc: "Despliegue y administración de máquinas virtuales Ubuntu en entorno local para trabajar con sistemas Linux y la terminal Bash." },
    ]},
    { group: "Lenguajes", items: [
      { id: "python", name: "Python", used: ["datos", "cloud", "demand", "mcp"], desc: "Lenguaje de programación usado durante mis prácticas, tanto curriculares como extracurriculares." },
      { id: "java", name: "Java", used: ["upm", "acm"], desc: "Lenguaje de programación principal en la carrera y en el backend de mi Trabajo de Fin de Grado ({{acm}})." },
      { id: "sql", name: "SQL", used: ["upm", "demand", "acm"], desc: "Usado a lo largo de toda la carrera para comunicarse con las bases de datos." },
    ]},
    { group: "Bases de datos", items: [
      { id: "mysql", name: "MySQL", used: ["upm", "acm"], desc: "Sistema gestor de bases de datos relacional utilizado a lo largo de la carrera y en mi Trabajo de Fin de Grado ({{acm}}), que en producción usa TiDB Cloud, compatible con MySQL." },
      { id: "adb", name: "Autonomous DB", full: "Oracle Autonomous Database", used: ["demand"], desc: "Almacenamiento del histórico de ventas y de los resultados del proyecto {{demand}}, con lectura y escritura desde los Jobs y Pipelines de OCI." },
    ]},
    { group: "Backend y frontend", items: [
      { id: "spring", name: "Spring Boot", used: ["acm"], desc: "Diseño y desarrollo de aplicaciones web con Spring Data JPA y Spring Security, como mi Trabajo de Fin de Grado ({{acm}}), hoy publicado en internet." },
      { id: "rest", name: "APIs REST", used: ["acm"], desc: "Diseño y desarrollo de APIs REST para comunicar la base de datos con el frontend en aplicaciones web, como en mi Trabajo de Fin de Grado ({{acm}})." },
      { id: "web", name: "HTML · CSS · JS", full: "HTML5, CSS3, JavaScript y Bootstrap", used: ["acm"], desc: "Desarrollo de interfaces web conectadas a una API REST, como en mi Trabajo de Fin de Grado ({{acm}})." },
    ]},
    { group: "Otros lenguajes (en segundo plano)", minor: true, items: [
      { id: "c", name: "C", used: ["upm"], desc: "Programación de un minishell con comandos básicos de Linux como «ls»." },
      { id: "matlab", name: "Matlab", used: ["upm"], desc: "Usado en varias asignaturas de la carrera." },
      { id: "prolog", name: "Prolog", used: ["upm"], desc: "Programas básicos en una asignatura de la carrera." },
      { id: "r", name: "R", used: ["upm"], desc: "Usado en dos asignaturas de la carrera para manejar datos y estudiado también en cursos de formación complementaria." },
    ]},
  ],

  policiesIntro:
    'Mis principales fortalezas, basadas en el resultado del <a href="https://www.viacharacter.org/character-strengths" target="_blank" rel="noopener">VIA Character Strengths Survey</a>, un cuestionario validado científicamente y desarrollado por el VIA Institute on Character, y respaldadas por experiencias reales:',

  policies: [
    { action: "perseverancia:*", name: "Perseverancia y orientación a resultados", text: "Termino lo que empiezo a pesar de los obstáculos.", proof: "Desplegué un proyecto completo en OCI prácticamente sin ayuda ({{demand}}), seguí mejorando mi TFG tras entregarlo hasta publicarlo en internet ({{acm}}) y llevo más de 7 años en el mismo club." },
    { action: "aprendizaje:*", name: "Aprendizaje continuo y curiosidad técnica", text: "Me actualizo de forma constante, tanto por vía formal como autodidacta.", proof: "Formación complementaria (Coursera, Cisco, Santander, cursos internos) y el paso de la ciencia de datos a la arquitectura cloud." },
    { action: "creatividad:ResolverProblemas", name: "Creatividad aplicada a la resolución de problemas", text: "Busco soluciones y enfoques nuevos.", proof: "El {{mcp}}, que permite preguntar en lenguaje natural a la documentación de la empresa, y este mismo portfolio." },
    { action: "equipo:Liderar", name: "Liderazgo y trabajo en equipo", text: "Motivo a un grupo hacia un objetivo común cuidando las relaciones.", proof: "Entrenador de bádminton de grupos de niños y de alumnos de secundaria." },
    { action: "comunicacion:Explicar", name: "Comunicación", text: "Explico conceptos complejos de forma sencilla.", proof: "Profesor particular de matemáticas y entrenador. En la empresa, presentaciones semanales de avances ante el equipo y la presentación del {{mcp}} a todo el equipo." },
    { action: "seguridad:MinimoPrivilegio", name: "Prudencia y rigor en seguridad", text: "Tomo decisiones con cautela y evalúo los riesgos antes de actuar.", proof: "En {{demand}}, en lugar de conceder políticas amplias, definimos las mínimas que nos permitían cumplir nuestra función. En el {{mcp}}, inicio de sesión único y permisos por usuario para que cada persona vea solo la documentación que le corresponde. Y antes de publicar {{acm}}, lo sometí a una prueba de penetración." },
    { action: "equipo:BuenAmbiente", name: "Cercanía y sentido del humor", text: "Contribuyo a un buen ambiente de trabajo en el equipo.", proof: "Es mi fortaleza nº 1 en el test VIA. Si abres la consola y pruebas <code>terraform destroy</code>, lo compruebas." },
  ],
};
