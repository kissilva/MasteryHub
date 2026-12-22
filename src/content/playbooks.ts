import type { PlaybookEntry } from "@/types/learning";

export const BUILTIN_PLAYBOOKS: PlaybookEntry[] = [
  {
    id: "pb-appium-inspector",
    title: "Appium Inspector — Solución de Errores Conocidos",
    subtitle: "Diagnóstico rápido de capabilities, permisos Android, ChromeDriver y migración AppiumBy",
    category: "troubleshooting",
    tags: ["Appium", "Mobile", "Android", "Capabilities", "Troubleshooting"],
    contentMarkdown: `### Errores conocidos y resolución inmediata

- **Error \`WRITE_SECURITY_SETTINGS\` en Android:** Activa en *Opciones de desarrollador* la opción **Deshabilitar monitoreo de permisos** (*Disable permission monitoring*). Si el fallo persiste por cable USB, conecta el dispositivo mediante **ADB inalámbrico**.
- **Error \`InvalidArgumentError: All non-standard capabilities should have a vendor prefix\`** (ej. \`hub\`, \`loggingPrefs\`, \`sessionDescription\`, \`sessionName\`): Instala y habilita el plugin \`relaxed-caps\` al iniciar el servidor Appium 2.
- **Error de versión de ChromeDriver en WebViews híbridos:** Inicia el servidor Appium permitiendo la descarga automática segura de ChromeDriver con la bandera \`--allow-insecure=chromedriver_autodownload\`.
- **Error \`Must supply an empty value\` (Java Client moderno):** Reemplaza las referencias legadas a \`MobileBy\` por \`AppiumBy\`.

### Checklist de problemas recurrentes en Appium Inspector

1. **No localiza elementos:** Verifica que el elemento exista en la jerarquía UI actual, que la app esté activa en primer plano, que las capabilities sean correctas y que el elemento esté visible en viewport.
2. **Respuestas lentas:** Revisa recursos del emulador/dispositivo, actualiza servidor Appium y librerías cliente, y reduce la complejidad de pantallas con jerarquías excesivas.
3. **Crashes del Inspector:** Verifica compatibilidad entre versión de Appium Server y client libraries, reinicia servidor e Inspector, prueba en otro emulador y libera memoria cerrando procesos pesados.`,
    commands: [
      {
        label: "Instalar plugin relaxed-caps (Appium 2)",
        command: "appium plugin install relaxed-caps",
      },
      {
        label: "Ejecutar Appium con relaxed-caps",
        command: "appium --use-plugins=relaxed-caps",
      },
      {
        label: "Permitir autodescarga de ChromeDriver",
        command: "appium --allow-insecure=chromedriver_autodownload",
      },
    ],
  },
  {
    id: "pb-appium-2-setup",
    title: "Appium 2.0 — Setup y Helper de Instalación",
    subtitle: "Instalación asistida de Appium 2, drivers UiAutomator2/XCUITest y plugins",
    category: "tooling",
    tags: ["Appium 2.0", "Setup", "Mobile", "CLI"],
    contentMarkdown: `### Instalación guiada de Appium 2.0 y sus componentes

Para estandarizar entornos locales (macOS / Windows / Linux) y evitar conflictos de versiones entre Node, Appium Server, drivers (\`uiautomator2\`, \`xcuitest\`) y variables de entorno de Android/Xcode, usa el asistente interactivo \`appium-installer\`.

### Flujo recomendado
1. Ejecuta \`appium-installer\` para validar \`ANDROID_HOME\`, \`JAVA_HOME\`, Xcode Command Line Tools y Node.js.
2. Instala Appium 2 globalmente y agrega solo los drivers requeridos para el proyecto.
3. Verifica con \`appium driver list --installed\` y \`appium plugin list --installed\`.`,
    commands: [
      {
        label: "Instalar asistente interactivo appium-installer",
        command: "npm install -g appium-installer",
      },
      {
        label: "Ejecutar diagnóstico / instalación guiada",
        command: "appium-installer",
      },
      {
        label: "Verificar drivers instalados",
        command: "appium driver list --installed",
      },
    ],
    links: [
      {
        title: "AppiumTestDistribution / appium-installer (GitHub)",
        url: "https://github.com/AppiumTestDistribution/appium-installer",
      },
    ],
  },
  {
    id: "pb-mobsf-python",
    title: "MobSF — Configuración Python y Error Install Certificates.command",
    subtitle: "Resolución de 'no module named pip' al preparar certificados SSL para MobSF",
    category: "troubleshooting",
    tags: ["MobSF", "Security", "Python", "pip", "macOS"],
    contentMarkdown: `### Contexto del error
Al instalar **Mobile Security Framework (MobSF)** (recomendado en entornos con **Python 3.8.10** cuando existen dependencias legadas), ejecutar \`Install Certificates.command\` en macOS puede fallar con el mensaje:

\`ModuleNotFoundError: No module named 'pip'\`

### Pasos de resolución
1. Descarga el script oficial \`get-pip.py\` con \`curl\`.
2. Instálalo usando el intérprete \`python3\` del entorno de MobSF.
3. Verifica la instalación con \`pip --version\` y vuelve a ejecutar \`Install Certificates.command\`.`,
    commands: [
      {
        label: "Descargar get-pip.py",
        command: "curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py",
      },
      {
        label: "Instalar pip en Python 3",
        command: "python3 get-pip.py",
      },
      {
        label: "Verificar instalación de pip",
        command: "pip --version",
      },
    ],
    links: [
      {
        title: "Python 3.8.10 Official Release",
        url: "https://www.python.org/downloads/release/python-3810/",
      },
    ],
  },
  {
    id: "pb-copilot-teams",
    title: "Guía Práctica: Copilot en Microsoft Teams",
    subtitle: "Prompts reutilizables para preparar, moderar y cerrar sesiones técnicas de QA",
    category: "copilot",
    tags: ["Copilot", "Teams", "Facilitación", "Prompts", "Productividad"],
    contentMarkdown: `### 1. Antes de la reunión (Preparación)
Usa Copilot para alinear expectativas, estructurar la agenda de 60 minutos y definir objetivos concretos antes de abrir la llamada.

### 2. Durante la reunión (En vivo)
- Captura contexto sin perder el hilo de la demo en pantalla compartida.
- Extrae decisiones técnicas y lista preguntas del chat que todavía no se hayan respondido.
- Pide resúmenes en lenguaje simple para alinear perfiles técnicos y funcionales.

### 3. Después de la reunión (Cierre y seguimiento)
- Genera el acta estructurada (temas tratados, decisiones, tareas y próximos pasos).
- Convierte acuerdos en un checklist accionable y redacta el mensaje asincrónico para el canal del equipo.`,
    commands: [
      {
        label: "Antes · Resumen de objetivo (5 bullets)",
        command:
          "Copilot, resume el objetivo de esta reunión y los temas técnicos que se van a tratar en máximo 5 bullets.",
      },
      {
        label: "Antes · Agenda de 60 min (Instructor)",
        command:
          "Copilot, genera una agenda de 60 minutos para una sesión de automatización de pruebas con demo práctica.",
      },
      {
        label: "Durante · Decisiones técnicas tomadas",
        command:
          "Copilot, resume las decisiones técnicas que se han tomado hasta ahora.",
      },
      {
        label: "Durante · Preguntas abiertas del chat",
        command:
          "Copilot, lista las preguntas abiertas del chat que aún no se han respondido.",
      },
      {
        label: "Durante · Resumen simple Web vs Mobile vs API",
        command:
          "Copilot, resume en lenguaje simple la diferencia entre automatización web, mobile y API que se acaba de explicar.",
      },
      {
        label: "Después · Acta completa",
        command:
          "Copilot, genera un resumen de la reunión con: temas tratados, decisiones tomadas, tareas asignadas y próximos pasos.",
      },
      {
        label: "Después · Mensaje asincrónico de canal",
        command:
          "Copilot, redacta un mensaje corto para el canal del equipo resumiendo lo visto hoy y lo que deben preparar para la próxima sesión.",
      },
    ],
  },
  {
    id: "pb-automation-readiness",
    title: "Framework: Automation Readiness Score, Viabilidad y ROI",
    subtitle: "Criterios objetivos para priorizar automatización y defender inversiones técnicas",
    category: "strategy",
    tags: ["ROI", "Readiness", "Estrategia", "Estimaciones", "Performance"],
    contentMarkdown: `### Dimensiones del Automation Readiness Score
Antes de proponer o escalar un proyecto de automatización (web, móvil o performance con k6 + granja de dispositivos), evalúa cada flujo sobre cuatro ejes cuantificables:

1. **Viabilidad técnica:** Estabilidad del DOM/accesibilidad, disponibilidad de ambientes aislados, control de datos de prueba y ausencia de bloqueos externos (CAPTCHAs, hardware físico sin emulación).
2. **Dificultad de implementación y mantenimiento:** Complejidad de flujos híbridos (WebViews, MFA/SoftToken), dependencias de terceros y frecuencia de cambios UI.
3. **Eficiencia operativa:** Tiempo ahorrado por ciclo de regresión × frecuencia de ejecución (smoke diario, PR, nightly).
4. **Retorno de inversión (ROI):** Compara horas de construcción + mantenimiento mensual frente al costo de ejecución manual y el costo de defectos escapados a producción.

### Regla de priorización
- **Automatizar ahora:** Alta viabilidad + alta frecuencia + alto impacto de negocio.
- **Automatizar después / refactorizar primero:** Alto impacto pero baja estabilidad de ambiente o datos.
- **No automatizar:** Flujos efímeros, exploratorios o de ejecución única.`,
  },
  {
    id: "pb-qa-production-lessons",
    title: "Lecciones de Arquitectura QA en Producción (Patrones Genéricos)",
    subtitle: "5 principios sanitizados de calidad continua, paridad de ambientes y entregas móviles",
    category: "architecture",
    tags: ["Arquitectura QA", "Quality Gates", "SonarQube", "Mobile", "Producción"],
    contentMarkdown: `### 1. Quality Gates tempranos y análisis estático (Shift-Left)
- Definir formatos claros de **Quality Gates** para pruebas funcionales y no funcionales (performance, seguridad, accesibilidad) tanto en equipos móviles como web.
- Integrar análisis estático (**SonarQube** y plugins de seguridad SAST en el IDE) desde el primer sprint para acompañar al equipo de desarrollo antes de la fase de pruebas.

### 2. Paridad de ambientes, zonas horarias y límites operativos
- Gran parte de los defectos que solo aparecen en producción provienen de diferencias entre QA y PROD: configuraciones de servidor, límites/topes de generación de tokens y comportamiento en **distintas zonas horarias**.
- Incluir en la matriz de riesgo pruebas explícitas de zona horaria, manejo de cuotas/tokens y verificación de configuración post-despliegue.

### 3. Auditoría interna antes de cada entrega
- Realizar auditorías breves previas a cierre de sprint revisando completitud de evidencias, cobertura por **funcionalidad crítica** (no solo porcentaje bruto por módulo), pruebas **responsive**, consumo de memoria en navegadores y validación en **modo oscuro**.

### 4. Estrategia de betas móviles y homologación de dispositivos
- Planificar desde el inicio la matriz de dispositivos objetivo (Android, iOS y ecosistemas alternos como Huawei cuando aplique) y el canal de distribución controlada (**TestFlight**, **Firebase App Distribution** / AppCenter) con límites claros de testers.

### 5. Datos de prueba desacoplados en Screenplay + SOLID
- Evitar depender de una única hoja Excel estática compartida para toda la suite: desacoplar la preparación de datos hacia fixtures dinámicos o llamadas API de setup/cleanup para habilitar ejecución paralela real.`,
  },
  {
    id: "pb-ai-executive-function",
    title: "Prompts de IA para Función Ejecutiva y Bloqueo Mental",
    subtitle: "5 patrones prácticos para destrabar tareas abrumadoras, ceguera temporal y parálisis por análisis",
    category: "copilot",
    tags: ["IA", "Función Ejecutiva", "Productividad", "Prompts", "Foco"],
    contentMarkdown: `### Cuándo usar este Playbook
Cuando una tarea técnica o personal se siente demasiado grande, difusa o aburrida y notas resistencia al arranque, usa la IA como **andamiaje externo de función ejecutiva** (no para hacer el trabajo por ti, sino para reducir la fricción de inicio):

1. **Desglose en Micro-Tareas (Regla de 5 minutos):** convierte cualquier entregable gigante en pasos atómicos con un primer paso ridículamente fácil.
2. **Menú de Dopamina:** diseña descansos breves y recargables (5–10 min) sin caer en scroll infinito.
3. **El Filtro Basado en Intereses:** conecta una tarea aburrida con curiosidad, reto cronometrado o novedad para activar arranque.
4. **El Auditor de Ceguera Temporal:** estima tiempos reales por bloque incluyendo transición, pruebas y margen de error.
5. **El Externalizador de Función Ejecutiva:** vacía todo lo que tienes en la cabeza en texto libre y pide priorización en 3 bloques (Ahora / Después / No hoy).`,
    commands: [
      {
        label: "1 · Micro-tareas anti-bloqueo",
        command:
          "Actúa como coach de función ejecutiva. Tengo esta tarea que me genera bloqueo: [TAREA]. Divídela en micro-pasos de máximo 5–10 minutos cada uno y dame SOLO los primeros 3 pasos físicos para empezar ahora mismo.",
      },
      {
        label: "2 · El Auditor de Ceguera Temporal",
        command:
          "Estima de forma realista (con margen para imprevistos y cambios de contexto) cuánto tiempo toma realmente cada parte de este plan: [PLAN]. Indícame qué debería recortar para que quepa en [X] minutos.",
      },
      {
        label: "3 · El Externalizador de Función Ejecutiva",
        command:
          "Voy a hacer un volcado mental sin orden: [TEXTO]. Agrúpalo en: (A) 1 prioridad crítica hoy, (B) 2 tareas rápidas de <15 min, y (C) cosas que puedo estacionar sin culpa hasta mañana.",
      },
    ],
    links: [
      {
        title: "Referencia original — Prompts IA Función Ejecutiva (@colombiatechoficial)",
        url: "https://www.instagram.com/p/DY5mmeiDdWP/?img_index=1",
      },
    ],
  },
  {
    id: "pb-metacognition-study-system",
    title: "Sistema de Estudio: Pomodoro 25+2+3, Blurting Method & SABED/SAI",
    subtitle: "Protocolo de retención profunda conectado a Notas Cornell y repetición espaciada Leitner",
    category: "strategy",
    tags: ["Metacognición", "Pomodoro", "Blurting", "Leitner", "Lectura"],
    contentMarkdown: `### 1. Ciclo Pomodoro 25 + 2 + 3 (Barbara Oakley)
- **25 min — Modo Enfocado:** una sola pestaña, cero interrupciones.
- **2 min — Recuperación Activa (Blurting):** cierra las notas y escribe de memoria los puntos clave.
- **3 min — Modo Difuso (Silencio):** aléjate de pantallas para consolidar memoria.

### 2. Conexión Blurting → Notas Cornell → SRS Leitner
- Compara tu hoja de *Blurting* con la fuente original.
- Todo lo que olvidaste o explicaste con vaguedad entra en la columna **Recall** de una **Nota Cornell** y se convierte en tarjeta de **Caja 1 Leitner** (1, 3, 7, 14, 30 días).

### 3. Reglas de Lectura (Bill Gates) y Memorización SABED / SAI
- **Lectura activa:** conversa con el autor en los márgenes, reserva bloques de foco continuo y resume en 3 ideas accionables.
- **Método SAI:** **S**egmentar en bloques pequeños → **A**sociar con conocimiento previo o imágenes vívidas → **I**nteraccionar explicando en voz alta o resolviendo un caso real.`,
    commands: [
      {
        label: "Mapa mental post-Blurting con ChatGPT",
        command:
          "Acabo de hacer Blurting sobre [TEMA] y recordé esto: [MI RESUMEN]. Compáralo con los conceptos clave del tema, dime qué 3 brechas me faltaron y devuélveme un mapa mental jerárquico en Markdown para repasar.",
      },
    ],
  },
];
