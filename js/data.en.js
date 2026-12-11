/* =====================================================================
   CONTENIDO EN INGLÉS
   ---------------------------------------------------------------------
   Este archivo solo contiene la traducción. Todo lo que no aparezca
   aquí (enlaces, fechas, rutas, ids...) se toma de data.js.

   Cómo se combinan:
     - Nodos y tecnologías: por su "id".
     - El resto de listas: por posición (el 1.º con el 1.º, etc.).
     - Listas de textos (bullets, did, stackText): se sustituyen enteras.

   Si añades algo en data.js, añade aquí su traducción. Si no lo haces,
   se mostrará en español: no se rompe nada.
   ===================================================================== */

window.PORTFOLIO_EN = {
  config: {
    role: "Junior Cloud Architect",
    cvPdf: "assets/cv-guillermo-gomez-rivas-en.pdf",
    seeking: "open to new cloud and DevOps challenges",
    tagline:
      "Computer engineer, always learning, focused on designing and deploying automated, secure and scalable cloud solutions.",
    location: "Rivas-Vaciamadrid (Madrid, Spain)",
    availability:
      "Own vehicle, and open to travelling or relocating, both within Spain and internationally.",
    availabilityShort: "Spain & abroad · own vehicle",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "B1 · working towards B2" },
    ],
  },

  about:
    "I am a computer engineer from the Universidad Politécnica de Madrid and I have worked as a junior cloud architect at Decide Soluciones SL, where I designed and took to production from scratch an AI assistant over the company's technical documentation on Google Cloud. Before that, during my data science internship, I deployed, almost single-handedly, a complete demand forecasting solution on Oracle Cloud Infrastructure, from process automation to access management under the principle of least privilege. I am persistent and curious, and I enjoy explaining complex things simply, something I have developed over more than seven years as a badminton coach. I want to keep growing as a cloud architect or DevOps engineer, taking on new challenges in the cloud and going deeper into infrastructure as code with Terraform and the wider cloud ecosystem.",

  nodes: [
    {
      id: "visitante",
      title: "You",
      sub: "Visitor · recruiter",
      meta: "where the request starts",
      note: "you are here",
    },
    {
      id: "about",
      title: "About me",
      sub: "Entry point",
      meta: "routes to everything else",
      statusText: "Active",
    },
    {
      id: "actividades",
      title: "Coach and tutor",
      sub: "Club Bádminton Rivas · IPAFD",
      meta: "7+ years",
      statusText: "Active",
      note: "7+ years at the same club",
      items: [
        { title: "Badminton coach", org: "Club Bádminton Rivas", time: "7+ years", text: "Groups of children aged 6 to 10." },
        { title: "Badminton coach", org: "IPAFD", time: "1 year", text: "Secondary school students." },
        { title: "Private maths tutor", org: "Final year of upper secondary school (2.º Bachillerato)", time: "1 year", text: "" },
      ],
    },
    {
      id: "datos",
      title: "Data Scientist",
      type: "Curricular internship",
      statusText: "Completed",
      bullets: [
        "Responsible for the cloud deployment of a demand forecasting system for an electricity-sector company: full automation on Oracle Cloud Infrastructure, access management, and technical point of contact with Oracle and the client (see project {{demand}}).",
        "Started building an Azure solution based on an AI agent that acts as an internal consultant for a transport-sector company.",
      ],
    },
    {
      id: "cloud",
      title: "Jr. Cloud Architect",
      fullTitle: "Junior Cloud Architect",
      type: "Extracurricular internship",
      statusText: "Completed",
      bullets: [
        "Designed and built from scratch an AI assistant over the company's technical documentation, deployed on Google Cloud with Terraform, with single sign-on and per-user permissions (see the {{mcp}} project).",
        "Weekly progress presentations to the team, where everyone's latest work was shown each week: a very rewarding experience that has made me comfortable presenting to different audiences.",
        "Learned the right way to run a project from start to finish: documented architecture decisions, versioning, infrastructure as code and documentation for whoever maintains it next.",
      ],
    },
    {
      id: "acm",
      sub: "Bachelor's thesis",
      statusText: "Live",
      long: "A Critical Mind (Bachelor's thesis): a web application for browsing and analysing professional film reviews",
      problem:
        "On the most popular film platforms, professional reviews sit alongside thousands of non-expert opinions with no hierarchy at all, and end up overshadowed.",
      solution:
        "A web application where only verified critics can rate films and publish reviews, while viewers browse film pages, enjoy multimedia content (trailers, interviews and making-of videos) and vote reviews up or down to build a relevance ranking.",
      role: "Solo project, from the initial idea and the thesis user testing all the way to publishing it online. I have kept improving it since I submitted it, and the new version is now live.",
      did: [
        "<b>Validating the need:</b> designed, distributed (in Spanish and English) and analysed surveys aimed at critics and viewers.",
        "<b>Legal and regulatory study:</b> rights over audiovisual material and personal data protection.",
        "<b>Analysis and design:</b> requirements, a three-tier client-server architecture and database modelling (ER and EER diagrams).",
        "<b>Full-stack development:</b> a Java backend with Spring Boot (entities, repositories, services and a REST API returning JSON) and an accessible, mobile-friendly frontend in HTML5, CSS3 and JavaScript with ES modules.",
        "<b>Going live:</b> the backend runs in a Docker container (multi-stage image, non-root user and a JVM tuned for 512 MB) on Render, the frontend as a static site, and the database is managed on TiDB Cloud (MySQL-compatible), with the deployment defined as code and secrets kept out of the repository.",
        "<b>Security:</b> JWT authentication, BCrypt-hashed passwords, rate limits on sign-ins and sign-ups, a strict Content Security Policy (CSP), and a penetration test before going live.",
        "<b>Admin panel</b> with two permission levels (admin and super admin): reviewing critics' applications and their CVs, managing the catalogue and user accounts, and an audit log of every action.",
        "<b>New features:</b> a catalogue of more than 8,000 films imported from the TMDB API (replacing the original web scraping), search with suggestions and combinable filters, user profiles, guest mode and GDPR compliance (consent, editing and deleting your own account).",
        "<b>Testing:</b> API tests with Postman, frontend–backend integration tests and usability tests with real users for each profile; later, JUnit unit tests and automated end-to-end tests with Playwright.",
      ],
      stackText: ["Java 21", "Spring Boot", "Spring Security (JWT)", "MySQL", "TiDB Cloud", "Docker", "Render", "REST API", "TMDB API", "HTML5", "CSS3", "JavaScript", "Postman", "JUnit", "Playwright"],
      result:
        "A live website anyone can use, with critic, viewer, guest and admin profiles, each with its own permissions. The thesis MVP was validated with real users through end-to-end testing, and the current version builds on it with everything above.",
      gallery: [
        { alt: "A Critical Mind home page, where you choose to enter as a viewer, a critic or a guest" },
        { alt: "Filtered search: films directed by Pedro Almodóvar, newest first" },
      ],
    },
    {
      id: "demand",
      sub: "Electricity-sector company",
      statusText: "Deployed",
      long: "Demand Forecast for an Electricity-Sector Company",
      problem:
        "The company needed to anticipate the monthly demand for its products by customer and product reference from its sales history, and to receive those forecasts automatically and on a recurring basis.",
      role:
        "Team project in which I owned the deployment, automation and security of the solution in the cloud; the rest of the team handled data processing and modelling.",
      did: [
        "<b>Deployment on OCI Data Science:</b> a custom Conda environment published to Object Storage, scripts packaged as Jobs managed through the SDK and orchestrated in four Pipelines (data cleaning, training, retraining on the last three years, and consolidation and validation of results), with scheduled runs through Schedules.",
        "<b>Security:</b> authentication through Resource Principal, dynamic groups and IAM policies that grant only the permissions each service strictly needs (Jobs, Pipelines and Schedules).",
        "<b>Documentation:</b> complete technical documentation of the deployment so the solution can be reproduced and maintained.",
        "<b>Meetings</b> with the cloud provider (Oracle) and the client to coordinate requirements and the go-live of the deployment.",
      ],
      result:
        "An end-to-end cloud solution that automatically and periodically produces demand forecasts ready for the client to use, with no manual intervention.",
      privateNote: "The code is not public (client project). The diagram has been anonymised.",
    },
    {
      id: "mcp",
      title: "MCP Server",
      sub: "AI assistant over the documentation",
      statusText: "In use",
      note: "from scratch to production",
      long: "MCP Server: an AI Assistant over the Company's Technical Documentation",
      problem:
        "The company's technical documentation was centralised in an internal wiki. Finding anything meant searching by hand through thousands of pages, and the need was to ask it questions directly, in natural language and without writing code, from the AI assistant the team already uses. On top of that, part of the documentation is confidential and not everyone may see it.",
      solution:
        "An MCP server deployed on Google Cloud Platform that connects the AI assistant to that documentation: it searches by keyword and by meaning, answers like an expert while citing its sources, and only uses what the person asking is allowed to see. It includes a web wiki to read, search, edit and create documentation without AI, and it updates itself every night.",
      role:
        "My own project, which I designed and built from scratch, from the initial analysis to going live. My supervisor guided me in choosing the technologies and instilled good practices and an orderly way of working; the design, development, deployment and rollout were all done by me. Beyond delivering it, I have learned a great deal about how to run a project properly from start to finish.",
      did: [
        "<b>Architecture design</b> on Google Cloud based on the need, with every technical decision recorded and justified in an ADR (Architecture Decision Record).",
        "<b>Documentation ingestion:</b> a pipeline that brings in the wiki's documentation, cleans it, checks its quality and splits it with a custom chunker adapted to its structure.",
        "<b>Hybrid search:</b> by keyword (BM25) and by meaning (embeddings with Vertex AI), combined with RRF fusion. I chose it by evaluating a set of 50 questions with known answers, and it got all 50 right.",
        "<b>Infrastructure as code with Terraform</b> on GCP (Madrid region): Cloud Run Services for the server and the portal, Cloud Run Jobs for ingestion and indexing, and automatic nightly updates with Cloud Scheduler and Workflows.",
        "<b>Security:</b> single sign-on with Microsoft Entra ID (OAuth 2.0 with PKCE), per-user read and write permissions enforced inside the search itself (what someone cannot see is never even searched), one service account per component with least privilege, and no stored secrets.",
        "<b>Permissions portal</b> where the responsible team assigns each person the documentation they can read or edit, with every query, access and change audited in Cloud Logging and email alerts.",
        "<b>Web wiki and collaborative writing:</b> documentation can be read, searched, edited and created from the browser or from the AI itself, with drafts reviewed by their author, a visual editor and locking so that two people never edit the same page at once.",
        "<b>A Claude skill</b> that teaches it how to work with the tool: when to look up the documentation without being asked, how to cite its sources and how to save or publish new documentation.",
        "<b>Meetings with the team</b> to gather requirements, review progress and agree on next steps, and <b>coordination with the support and security teams</b> to register the application in Entra ID and manage access to the documentation.",
        "<b>Billing control</b> of the project's cloud costs to stay within budget.",
        "<b>Project documentation</b> in three documents (architecture, user manual and evolution guide) in HTML format.",
      ],
      stackText: ["Python", "MCP (FastMCP)", "SQLite FTS5", "Vertex AI", "Cloud Run (Services and Jobs)", "Cloud Storage", "Cloud Scheduler", "Workflows", "Cloud Logging and Monitoring", "Artifact Registry", "Cloud Build", "IAM", "Terraform", "Docker", "Microsoft Entra ID (OAuth 2.0)"],
      result:
        "A tool in use within the company: the AI assistant answers over more than 25,000 pages of documentation while citing its sources, and each person sees only what they are entitled to. I presented it to the whole team and it was very well received, and although it was a long piece of work, I managed to finish everything I wanted with a high degree of usability and a very modest cloud cost.",
      privateNote: "The code is not public (internal project). The diagram is simplified.",
    },
    {
      id: "upm",
      title: "Computer Engineering",
      sub: "Universidad Politécnica de Madrid",
      statusText: "Graduated",
      note: "where it all began",
    },
    {
      id: "cursos",
      title: "Continuous learning",
      meta: "8 objects",
      statusText: "Still growing",
    },
  ],

  /* Etiquetas de las conexiones, en el mismo orden que en data.js */
  edges: [{}, {}, {}, {}, { label: "evolution" }, {}, {}, { label: "thesis" }, { label: "continuous learning" }],

  tiers: [
    { label: "edge · profile" },
    { label: "subnet · experience" },
    { label: "subnet · projects" },
    { label: "storage · education" },
  ],

  courses: [
    {
      group: "Cloud, networking and infrastructure",
      items: [{}, {}, {}, {}],
    },
    {
      group: "Artificial intelligence and data",
    },
  ],

  stack: [
    { group: "Cloud", items: [
      { id: "oci", desc: "Complete, almost single-handed deployment of a demand forecasting solution with OCI Data Science (Jobs, Pipelines and Schedules), Object Storage, Autonomous Database and IAM." },
      { id: "gcp", desc: "Designed and deployed the {{mcp}} from scratch: Cloud Run (Services and Jobs), Cloud Storage, Vertex AI, Workflows and Cloud Scheduler, Cloud Logging and Monitoring, Artifact Registry, Cloud Build and IAM, all with Terraform." },
      { id: "azure", desc: "First steps building a solution based on an AI agent." },
      { id: "paas", full: "Render and TiDB Cloud", desc: "Publishing {{acm}}: the backend in a Docker container and the static frontend on Render, a managed database on TiDB Cloud, and the deployment defined as code, with configuration and secrets in environment variables." },
    ]},
    { group: "Infrastructure as code", items: [
      { id: "terraform", desc: "All of the {{mcp}} infrastructure on GCP defined and deployed as code: Cloud Run services and jobs, storage, nightly updates, auditing, alerts and IAM permissions." },
    ]},
    { group: "Version control", items: [
      { id: "git", desc: "Version control in all my projects: GitLab for the {{mcp}}, with feature branches, SemVer versioning and a CHANGELOG, and GitHub for my personal projects, such as {{acm}} and this portfolio." },
    ]},
    { group: "Security and identity", items: [
      { id: "iam", name: "IAM · least privilege", desc: "Designing IAM policies on OCI ({{demand}}) and one service account per component on GCP ({{mcp}}) that grant only the permissions each role strictly needs." },
      { id: "sso", full: "SSO and access control", desc: "Single sign-on with Microsoft Entra ID (OAuth 2.0 with PKCE) and per-user read and write permissions in the {{mcp}}, enforced inside the search itself and managed from an audited admin portal." },
      { id: "appsec", name: "Web security", full: "Web application security", desc: "JWT authentication, BCrypt passwords, rate limiting, a strict CSP and role-based permissions in {{acm}}, checked with a penetration test before going live." },
    ]},
    { group: "Containers and systems", items: [
      { id: "docker", desc: "Containerising the {{acm}} backend for deployment on Render (multi-stage image, non-root user, JVM tuned for 512 MB) and building the {{mcp}} images with Cloud Build for Cloud Run." },
      { id: "linux", full: "Linux (Ubuntu) and Bash", desc: "Deploying and managing Ubuntu virtual machines locally to work with Linux systems and the Bash shell." },
    ]},
    { group: "Languages", items: [
      { id: "python", desc: "The programming language I have used throughout both of my internships." },
      { id: "java", desc: "My main programming language during the degree and in the backend of my Bachelor's thesis ({{acm}})." },
      { id: "sql", desc: "Used throughout the degree to work with databases." },
    ]},
    { group: "Databases", items: [
      { id: "mysql", desc: "Relational database management system used throughout the degree and in my Bachelor's thesis ({{acm}}), which runs on MySQL-compatible TiDB Cloud in production." },
      { id: "adb", desc: "Stores the sales history and the results of the {{demand}} project, read and written from OCI Jobs and Pipelines." },
    ]},
    { group: "Backend and frontend", items: [
      { id: "spring", desc: "Designing and building web applications with Spring Data JPA and Spring Security, such as my Bachelor's thesis ({{acm}}), now live online." },
      { id: "rest", name: "REST APIs", desc: "Designing and building REST APIs that connect the database to the frontend in web applications, such as my Bachelor's thesis ({{acm}})." },
      { id: "web", full: "HTML5, CSS3, JavaScript and Bootstrap", desc: "Building web interfaces connected to a REST API, such as my Bachelor's thesis ({{acm}})." },
    ]},
    { group: "Other languages (secondary)", items: [
      { id: "c", desc: "Programming a mini shell with basic Linux commands such as “ls”." },
      { id: "matlab", desc: "Used in several courses during the degree." },
      { id: "prolog", desc: "Basic programs in one course during the degree." },
      { id: "r", desc: "Used in two courses during the degree to handle data, and also studied in complementary training." },
    ]},
  ],

  policiesIntro:
    'My main strengths, based on the results of the <a href="https://www.viacharacter.org/character-strengths" target="_blank" rel="noopener">VIA Character Strengths Survey</a>, a scientifically validated questionnaire developed by the VIA Institute on Character, and backed by real experience:',

  policies: [
    { action: "perseverance:*", name: "Perseverance and results orientation", text: "I finish what I start, despite the obstacles.", proof: "I deployed a complete project on OCI almost single-handedly ({{demand}}), kept improving my thesis after submitting it until it went live ({{acm}}), and have been at the same club for more than 7 years." },
    { action: "learning:*", name: "Continuous learning and technical curiosity", text: "I keep myself up to date, through both formal training and self-study.", proof: "Complementary training (Coursera, Cisco, Santander, in-house courses) and the move from data science to cloud architecture." },
    { action: "creativity:SolveProblems", name: "Creativity applied to problem solving", text: "I look for new solutions and approaches.", proof: "The {{mcp}}, which lets people ask the company's documentation questions in natural language, and this very portfolio." },
    { action: "team:Lead", name: "Leadership and teamwork", text: "I motivate a group towards a common goal while looking after relationships.", proof: "Badminton coach for groups of children and secondary school students." },
    { action: "communication:Explain", name: "Communication", text: "I explain complex concepts in a simple way.", proof: "Private maths tutor and coach. At work, weekly progress presentations to the team and presenting the {{mcp}} to the whole team." },
    { action: "security:LeastPrivilege", name: "Prudence and rigour in security", text: "I make decisions carefully and assess the risks before acting.", proof: "In {{demand}}, instead of granting broad policies, we defined the minimum ones we needed to do our job. In the {{mcp}}, single sign-on and per-user permissions so that each person sees only the documentation they are entitled to. And before publishing {{acm}}, I put it through a penetration test." },
    { action: "team:GoodVibes", name: "Approachability and sense of humour", text: "I help create a good atmosphere in the team.", proof: "It is my number one strength in the VIA survey. Open the console and try <code>terraform destroy</code> to see for yourself." },
  ],
};
