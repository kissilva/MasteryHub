import type { ItemStatus } from "@/types/learning";

export interface CareerPillar {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface ExpressSprintDay {
  id: string;
  day: string;
  title: string;
  tasks: Array<{ id: string; label: string }>;
}

export interface DemoProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface CareerRoadmapTask {
  id: string;
  title: string;
  area:
    | "General"
    | "QA"
    | "Backend"
    | "Frontend"
    | "AI/Data"
    | "QA + AI"
    | "Data"
    | "AI/Automation"
    | "Personal Branding"
    | "Inglés"
    | "Freelance"
    | "Emprendimiento";
  priority: "Alta+" | "Alta" | "Media";
  milestone: string;
}

export interface ExternalCourseItem {
  id: string;
  title: string;
  category: "SerenityDojo" | "Automation" | "Security" | "Kobiton" | "AI & Cloud" | "Languages";
  url?: string;
  defaultStatus: ItemStatus;
}

export const CAREER_PILLARS: CareerPillar[] = [
  {
    id: "pillar-qa",
    order: 1,
    title: "Núcleo QA (Consolidar base actual)",
    subtitle: "Core técnico de automatización, performance y seguridad",
    bullets: [
      "Automatización avanzada: Appium + Selenium (Web + Mobile), API testing (Postman + REST Assured + Karate), manejo de flakiness y CI/CD.",
      "Performance testing: k6 (inicial) y JMeter (profundización).",
      "Seguridad y no funcionales: OWASP Top 10 e integración básica con pipelines.",
    ],
  },
  {
    id: "pillar-backend",
    order: 2,
    title: "Backend (Expansión técnica fuerte)",
    subtitle: "Node.js / Python, APIs y bases de datos",
    bullets: [
      "Lenguaje base: Node.js (versatilidad con front y APIs) o Python.",
      "Frameworks: Express.js (Node) o FastAPI (Python).",
      "Bases de datos: PostgreSQL + MongoDB.",
      "Buenas prácticas: API REST + GraphQL, test unitarios (Jest o Pytest).",
    ],
  },
  {
    id: "pillar-frontend",
    order: 3,
    title: "Frontend (Proyectos y freelance)",
    subtitle: "Web moderna y móvil multiplataforma",
    bullets: [
      "Fundamentos: HTML, CSS y JS moderno (ES6+).",
      "Frameworks: React.js para web.",
      "Móvil: Flutter o React Native.",
      "UI Testing: Cypress / Playwright para front web.",
    ],
  },
  {
    id: "pillar-data",
    order: 4,
    title: "Data & Analítica (Diversificación)",
    subtitle: "SQL avanzado, BI y pipelines de datos",
    bullets: [
      "SQL avanzado (consultas optimizadas, joins complejos).",
      "Power BI / Tableau para reporting.",
      "Python Data: Pandas, NumPy, Matplotlib.",
      "ETL básico: Airflow o dbt.",
    ],
  },
  {
    id: "pillar-english",
    order: 5,
    title: "Inglés (Clave para trabajo remoto)",
    subtitle: "Meta: B1 → B2 en 9–12 meses",
    bullets: [
      "Rutina diaria (30 min): app estructurada + podcasts (The Mindset Mentor, Syntax.fm).",
      "Conversación 2x semana (Cambly o intercambio lingüístico).",
      "Examen meta: TOEFL iBT o IELTS General.",
    ],
  },
];

export const CAREER_PRIORITY_ORDER: string[] = [
  "QA + Automatización móvil (consolidar tu core).",
  "En paralelo → Inglés diario.",
  "Una vez consolidado QA → avanzar con Backend (Node.js).",
  "Complementar con Frontend (React / Flutter).",
  "Diversificar con Data & BI para no depender de un solo rol.",
];

export const EXPRESS_WEEK_SPRINT: ExpressSprintDay[] = [
  {
    id: "exp-d1",
    day: "Día 1",
    title: "Kickoff de Portafolio",
    tasks: [
      {
        id: "exp-d1-1",
        label:
          "Crear repositorio GitHub con carpetas qa-automation/, ai-demos/, backend-demos/, frontend-demos/",
      },
      {
        id: "exp-d1-2",
        label: "Escribir README en inglés (quién eres, stack, contenido del repo)",
      },
    ],
  },
  {
    id: "exp-d2",
    day: "Día 2",
    title: "QA Automation Demo #1",
    tasks: [
      {
        id: "exp-d2-1",
        label: "Implementar pruebas automatizadas de login web (Selenium + Java) en qa-automation/login-tests",
      },
      {
        id: "exp-d2-2",
        label: "Documentar pasos + captura GIF/Loom y explicar la demo en 3 frases en inglés",
      },
    ],
  },
  {
    id: "exp-d3",
    day: "Día 3",
    title: "AI Demo #1 — Churn Prediction",
    tasks: [
      {
        id: "exp-d3-1",
        label: "Crear modelo de predicción de churn bancario (Kaggle + Python + Pandas + Scikit-learn)",
      },
      {
        id: "exp-d3-2",
        label: 'Documentar dataset/resultados con gráficos y redactar post corto en inglés: "How AI can detect churn in banking"',
      },
    ],
  },
  {
    id: "exp-d4",
    day: "Día 4",
    title: "QA Automation Demo #2 — API REST",
    tasks: [
      {
        id: "exp-d4-1",
        label: "Crear prueba API REST (Postman + Newman o RestAssured en Java) con reporte HTML",
      },
      {
        id: "exp-d4-2",
        label: "Bonus: grabar walkthrough corto en Loom",
      },
    ],
  },
  {
    id: "exp-d5",
    day: "Día 5",
    title: "AI Demo #2 — Sentiment Analysis",
    tasks: [
      {
        id: "exp-d5-1",
        label: "Implementar clasificación de sentimientos en reviews con Python + HuggingFace Transformers",
      },
      {
        id: "exp-d5-2",
        label: "Documentar ejemplos positivo/negativo/neutro en mini-blog en inglés",
      },
    ],
  },
  {
    id: "exp-d6",
    day: "Día 6",
    title: "Consolidación de Portafolio",
    tasks: [
      {
        id: "exp-d6-1",
        label: "Auditar código limpio, READMEs, screenshots y explicación en inglés en todos los repos",
      },
      {
        id: "exp-d6-2",
        label: "Opcional: grabar video de 2 minutos mostrando el portafolio completo",
      },
    ],
  },
  {
    id: "exp-d7",
    day: "Día 7",
    title: "Inglés + Reflexión",
    tasks: [
      {
        id: "exp-d7-1",
        label: "Grabar pitch de 1 minuto en inglés presentando tu perfil QA Automation + AI",
      },
      {
        id: "exp-d7-2",
        label: "Escribir reflexión semanal (aprendizajes y próximo entregable)",
      },
    ],
  },
];

export const DEMO_PROJECTS: DemoProjectItem[] = [
  {
    id: "demo-churn",
    title: "Predicción simple de churn bancario",
    description: "Datasets públicos de Kaggle vinculados a experiencia en dominio financiero.",
    tags: ["Python", "Scikit-learn", "Kaggle"],
  },
  {
    id: "demo-sentiment",
    title: "Clasificador de sentimientos en reviews",
    description: "Análisis de reseñas de aplicaciones móviles o publicaciones con NLP.",
    tags: ["Python", "HuggingFace", "NLP"],
  },
  {
    id: "demo-anomaly",
    title: "Detección de anomalías en transacciones",
    description: "Mini proyecto estilo detección de fraude bancario con métricas de precisión/recall.",
    tags: ["ML", "FinTech", "Python"],
  },
  {
    id: "demo-gpt-tests",
    title: "Generador automático de casos de prueba con LLM API",
    description: "Demo que convierte historias de usuario en escenarios Gherkin y edge cases.",
    tags: ["QA", "AI", "API"],
  },
  {
    id: "demo-flakiness-ml",
    title: "Detección de flakiness en tests con ML",
    description: "Clasificación de pruebas inestables sobre dataset histórico de ejecuciones.",
    tags: ["QA", "ML", "Analytics"],
  },
  {
    id: "demo-nlp-logs",
    title: "Análisis de logs con NLP",
    description: "Agrupación y clasificación automática de errores recurrentes en pipelines.",
    tags: ["NLP", "Logs", "DevOps"],
  },
  {
    id: "demo-streamlit",
    title: "Dashboard en Streamlit para modelos en vivo",
    description: "Interfaz interactiva en Python para demostrar inferencias y métricas.",
    tags: ["Streamlit", "Python", "UI"],
  },
  {
    id: "demo-docs",
    title: "Documentar demos como mini-productos en GitHub",
    description: "READMEs ejecutivos, arquitectura, capturas y guías de reproducción.",
    tags: ["Portafolio", "GitHub"],
  },
  {
    id: "demo-pandas-ai-rag",
    title: "RAG conversacional sobre SQL/CSV/Parquet con PandasAI",
    description: "Consultas en lenguaje natural sobre datasets estructurados con validación determinista.",
    tags: ["AI", "Python", "PandasAI", "RAG"],
  },
  {
    id: "demo-rubik-flutter-python",
    title: "Flutter + Python AI Rubik's Cube Solver (Open-Source Study)",
    description: "Referencia de arquitectura móvil Flutter integrada con solver IA en Python.",
    tags: ["Flutter", "Python", "AI", "Mobile"],
  },
  {
    id: "demo-pokeapi-python",
    title: "Reto Python PokéAPI + Contratos Automatizados",
    description: "Consumo tipado de API REST, caching local y suite de pruebas de contrato.",
    tags: ["Python", "API", "QA"],
  },
  {
    id: "demo-build-your-own-x",
    title: "Proyectos prácticos desde cero (build-your-own-x / JavaScript30 / 50projects50days)",
    description: "Construcción guiada de mini-sistemas en JS/React/Backend para consolidar fundamentos.",
    tags: ["GitHub", "JS", "React", "Arquitectura"],
  },
];

export const CAREER_ROADMAP_TASKS: CareerRoadmapTask[] = [
  {
    id: "cr-1",
    title: "Crear portafolio en GitHub y README en inglés",
    area: "General",
    priority: "Alta+",
    milestone: "Semana 1",
  },
  {
    id: "cr-2",
    title: "Demo QA #1: Login automation (Selenium/Appium básico)",
    area: "QA",
    priority: "Alta+",
    milestone: "Semana 1",
  },
  {
    id: "cr-3",
    title: "Demo QA #2: API Testing con Postman/RestAssured",
    area: "QA",
    priority: "Alta+",
    milestone: "Semana 1",
  },
  {
    id: "cr-4",
    title: "Demo Backend #1: API bancaria simulada con Spring Boot",
    area: "Backend",
    priority: "Alta+",
    milestone: "Semana 2",
  },
  {
    id: "cr-5",
    title: "Demo Frontend #1: Dashboard React conectado a API",
    area: "Frontend",
    priority: "Alta+",
    milestone: "Semana 2",
  },
  {
    id: "cr-6",
    title: "Demo AI #1: Modelo de churn prediction (Python/Scikit-learn)",
    area: "AI/Data",
    priority: "Alta",
    milestone: "Semana 3",
  },
  {
    id: "cr-7",
    title: "Demo AI #2: Sentiment analysis (HuggingFace Transformers)",
    area: "AI/Data",
    priority: "Alta",
    milestone: "Semana 3",
  },
  {
    id: "cr-8",
    title: "Configurar CI/CD en GitHub Actions para QA",
    area: "QA",
    priority: "Alta",
    milestone: "Semana 4",
  },
  {
    id: "cr-9",
    title: "Demo Backend #2: CRUD con autenticación y Swagger",
    area: "Backend",
    priority: "Alta",
    milestone: "Semana 5",
  },
  {
    id: "cr-10",
    title: "Demo Frontend #2: App Flutter conectada a API",
    area: "Frontend",
    priority: "Media",
    milestone: "Semana 5",
  },
  {
    id: "cr-11",
    title: "Demo AI #3: Agente AI para generar test cases",
    area: "QA + AI",
    priority: "Alta",
    milestone: "Semana 6",
  },
  {
    id: "cr-12",
    title: "Reporte QA con SQL + Power BI",
    area: "Data",
    priority: "Media",
    milestone: "Semana 7",
  },
  {
    id: "cr-13",
    title: "Dashboard de métricas QA/Data con React avanzado",
    area: "Frontend",
    priority: "Media",
    milestone: "Semana 7",
  },
  {
    id: "cr-14",
    title: "Workflow n8n: automatizar tickets de soporte con AI",
    area: "AI/Automation",
    priority: "Alta",
    milestone: "Semana 8",
  },
  {
    id: "cr-15",
    title: "Framework enterprise QA con reportes centralizados",
    area: "QA",
    priority: "Alta+",
    milestone: "Semana 9",
  },
  {
    id: "cr-16",
    title: "Side Project: QA Starter Kit / SaaS simple",
    area: "General",
    priority: "Alta",
    milestone: "Semana 10",
  },
  {
    id: "cr-17",
    title: "Publicar portafolio y demos en LinkedIn",
    area: "Personal Branding",
    priority: "Alta",
    milestone: "Semana 11",
  },
  {
    id: "cr-18",
    title: "Simulaciones de entrevistas en inglés (1 vez/semana)",
    area: "Inglés",
    priority: "Alta",
    milestone: "Permanente",
  },
  {
    id: "cr-19",
    title: "Publicar artículo técnico en inglés (Medium/LinkedIn)",
    area: "Personal Branding",
    priority: "Media",
    milestone: "Semana 12",
  },
  {
    id: "cr-20",
    title: "Preparar certificación de inglés B2 (IELTS/TOEFL)",
    area: "Inglés",
    priority: "Media",
    milestone: "Fin Año 1",
  },
  {
    id: "cr-21",
    title: "Abrir perfil Upwork/Fiverr y aplicar a primeros proyectos",
    area: "Freelance",
    priority: "Alta",
    milestone: "Trimestre 2",
  },
  {
    id: "cr-22",
    title: "Lanzar side project y monetizar plantillas QA/AI",
    area: "Emprendimiento",
    priority: "Media",
    milestone: "Fin Año 1",
  },
];

/**
 * Sanitized & deduplicated catalog from Notion `Student Dashboard / Courses`.
 * All USER/PASS credentials, corporate emails, `[INTERNAL]` courses, password-gated recordings,
 * and empty template placeholders were intentionally excluded.
 */
export const EXTERNAL_COURSES_CATALOG: ExternalCourseItem[] = [
  // SerenityDojo & Automation
  {
    id: "course-serenity-patterns",
    title: "Essential Design Patterns for Test Automation",
    category: "Automation",
    url: "https://expansion.serenity-dojo.com/courses/take/essential-patterns-for-sustainable-test-automation/lessons/38424930-setting-up-java-and-git",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-playwright",
    title: "Playwright Essentials",
    category: "Automation",
    url: "https://expansion.serenity-dojo.com/courses/take/playwright-essentials/lessons/39482972-introduction",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-ui-fast",
    title: "Automate UI Tests Twice As Fast In Half The Code With Serenity BDD",
    category: "Automation",
    url: "https://expansion.serenity-dojo.com/courses/take/testing-web-applications-with-serenity-bdd/lessons/27717046-assertion-fundamentals",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-screenplay",
    title: "Next-generation Automated Acceptance Tests With Serenity Screenplay",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/writing-more-sustainable-tests-with-the-screenplay-pattern/texts/25788496-exercise-1-your-first-screenplay-web-test",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-rest",
    title: "Testing REST APIs with Serenity BDD and RestAssured",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/testing-rest-apis-with-serenity-bdd/texts/25365801-rest-api-testing",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-bdd-guide",
    title: "BDD with Cucumber and Serenity BDD — The Ultimate Guide",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/bdd-with-cucumber-and-serenity-bdd/lessons/40446019-setting-up-your-project-part-2-customising-your-project",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-java-accel",
    title: "Java Test Automation Accelerator",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/java-for-testers-and-test-automation/lessons/27555672-overview",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-cypress",
    title: "Introduction To Web Testing With Cypress",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/introduction-to-end-to-end-ui-testing-with-cypress",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-agile-bdd",
    title: "Agile and BDD Requirements Discovery Blueprint Training",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/agile-requirements-discovery-blueprint/lessons/24921601-start-here",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-git",
    title: "Git Fundamentals",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/git-fundamentals/lessons/18060791-introduction",
    defaultStatus: "todo",
  },
  {
    id: "course-serenity-library",
    title: "Test Automation Resource Library",
    category: "SerenityDojo",
    url: "https://expansion.serenity-dojo.com/courses/take/test-automation-resource-library/texts/29718758-a-simple-roadmap-to-becoming-an-agile-test-automation-engineer",
    defaultStatus: "todo",
  },

  // Security
  {
    id: "course-opsecx-mas",
    title: "Automated Mobile Application Security Assessment (MAS — MobSF)",
    category: "Security",
    url: "https://opsecx.com/index.php/course/automated-mobile-application-security-assessment-with-mobsf/",
    defaultStatus: "in_progress",
  },
  {
    id: "course-opsecx-atx",
    title: "Android Security Tools Expert (ATX)",
    category: "Security",
    url: "https://opsecx.com/index.php/course/android-security-tools-expert-atx/",
    defaultStatus: "todo",
  },

  // Kobiton Public Catalog
  {
    id: "course-kobiton-ai",
    title: "Kobiton — Artificial Intelligence and Testing",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/144",
    defaultStatus: "done",
  },
  {
    id: "course-kobiton-cicd",
    title: "Kobiton — Integrating with CI / CD Tools",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/141",
    defaultStatus: "todo",
  },
  {
    id: "course-kobiton-appium",
    title: "Kobiton — Executing Appium Scripts",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/139",
    defaultStatus: "todo",
  },
  {
    id: "course-kobiton-validations",
    title: "Kobiton — Validations",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/138",
    defaultStatus: "todo",
  },
  {
    id: "course-kobiton-devices",
    title: "Kobiton — Finding and Managing Devices",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/131",
    defaultStatus: "todo",
  },
  {
    id: "course-kobiton-session-analysis",
    title: "Kobiton — Session Analysis & Manual Specialist",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/133",
    defaultStatus: "todo",
  },
  {
    id: "course-kobiton-scriptless",
    title: "Kobiton — Scriptless & Application Management",
    category: "Kobiton",
    url: "https://training.kobiton.com/plus/catalog/courses/158",
    defaultStatus: "todo",
  },

  // AI, Programming & Cloud Backlog
  {
    id: "course-deeplearning-prompt",
    title: "ChatGPT Prompt Engineering for Developers (DeepLearning.AI)",
    category: "AI & Cloud",
    url: "https://learn.deeplearning.ai/chatgpt-prompt-eng/lesson/1/introduction",
    defaultStatus: "todo",
  },
  {
    id: "course-python-auto",
    title: "Python & Automatización en Python",
    category: "AI & Cloud",
    defaultStatus: "todo",
  },
  {
    id: "course-java-modern",
    title: "Java 11 / Java 17 y Programación Funcional",
    category: "Automation",
    defaultStatus: "todo",
  },
  {
    id: "course-cloud-devops",
    title: "AWS, Docker & Jenkins Essentials",
    category: "AI & Cloud",
    defaultStatus: "todo",
  },
  {
    id: "course-powerbi",
    title: "Power BI para Reporting Técnico",
    category: "AI & Cloud",
    defaultStatus: "todo",
  },
  {
    id: "course-english-b1",
    title: "Inglés Smart B1",
    category: "Languages",
    defaultStatus: "todo",
  },
  {
    id: "course-palo-alto-cyber",
    title: "Palo Alto Networks — 4 Cursos Gratuitos de Ciberseguridad",
    category: "Security",
    url: "https://beacon.paloaltonetworks.com/",
    defaultStatus: "todo",
  },
  {
    id: "course-cisco-cyber-120h",
    title: "Cisco Networking Academy — Ciberseguridad Gratis (120h)",
    category: "Security",
    url: "https://skillsforall.com/",
    defaultStatus: "todo",
  },
  {
    id: "course-cloud-free-labs",
    title: "Labs Gratuitos sin Registro: Git, Linux, AWS, Kubernetes, Docker & Terraform",
    category: "AI & Cloud",
    url: "https://killercoda.com/",
    defaultStatus: "todo",
  },
  {
    id: "course-google-data-cloud",
    title: "Google Data Analytics & Google Cloud Innovator (Gratuito)",
    category: "AI & Cloud",
    url: "https://cloud.google.com/innovators",
    defaultStatus: "todo",
  },
  {
    id: "course-microsoft-ai-free",
    title: "Microsoft — Curso Gratuito de IA Generativa y Agentes",
    category: "AI & Cloud",
    url: "https://microsoft.github.io/generative-ai-for-beginners/",
    defaultStatus: "todo",
  },
  {
    id: "course-istqb-fulladvanced",
    title: "fullAdvanced.com & Guru99 — Preparación Gratuita ISTQB",
    category: "Automation",
    url: "https://www.guru99.com/software-testing.html",
    defaultStatus: "todo",
  },
  {
    id: "course-codesignal-faang",
    title: "CodeSignal — Simulacro Técnico Cronometrado (FAANG / Uber)",
    category: "Automation",
    url: "https://codesignal.com/",
    defaultStatus: "todo",
  },
];
