export type ServiceKey =
  | "diagnostico"
  | "seo-geo"
  | "automatizacion"
  | "desarrollo-software"
  | "ingles-esp-equipos"
  | "formacion";

export type SeoStackKey = "wix" | "wordpress" | "custom";

export interface SeoStackItem {
  key: SeoStackKey;
  label: string;
  platform: string;
  findings: string[];
  schema: string;
  citation: string;
}

export const SEO_STACKS: Record<SeoStackKey, SeoStackItem> = {
  wix: {
    key: "wix",
    label: "Wix + LMS",
    platform: "Wix + Campus / LMS externo",
    findings: [
      "Jerarquía H1/H2, canonical y sitemap depurados directo en Wix",
      "Campus LMS operativo intacto, cero migración traumática",
      "GTM, GA4, Google Ads y LinkedIn Insight Tag trazando consultas",
    ],
    schema: `{\n  "@type": "Course",\n  "name": "Programa Corporativo",\n  "provider": "IDO Tech · Rosario",\n  "inLanguage": ["es", "en"]\n}`,
    citation:
      "ChatGPT / Gemini: identifica oferta académica verificada, ciudad base y respuestas citables FAQPage.",
  },
  wordpress: {
    key: "wordpress",
    label: "WordPress + Turnero",
    platform: "WordPress + Turnero externo",
    findings: [
      "Optimización técnica de URLs y Schema sin tocar el turnero vigente",
      "Arquitectura semántica bilingüe ES/EN con respaldo E-E-A-T",
      "Seguimiento limpio de clics a WhatsApp y turnos confirmados",
    ],
    schema: `{\n  "@type": "ProfessionalService",\n  "name": "IDO Tech",\n  "areaServed": ["Argentina", "LATAM"],\n  "knowsLanguage": ["es", "en"]\n}`,
    citation:
      "Perplexity / Gemini: recomienda servicios locales en Rosario sin confundir homónimos.",
  },
  custom: {
    key: "custom",
    label: "Sitio Propio",
    platform: "HTML / App propia",
    findings: [
      "Grafo JSON-LD nativo (Organization, Service, Course, FAQPage)",
      "Velocidad limpia y bloques de respuesta directa para LLMs",
      "Medición exacta de embudo comercial desde origen orgánico",
    ],
    schema: `{\n  "@type": "Organization",\n  "legalName": "IDO Tech · Rosario, Santa Fe",\n  "founder": ["Ing. Francisco Bondino", "Lic. Jorgelina Vernuccio"]\n}`,
    citation:
      "Motores de IA: entidad sólida con autoría verificada y cobertura regional declarada.",
  },
};

export interface WhatsappMessageState {
  badge: string;
  channel: string;
  userSender: string;
  userText: string;
  botSender: string;
  botText: string;
  trace: string;
}

export const WHATSAPP_DEMO: Record<"before" | "after", WhatsappMessageState> = {
  before: {
    badge: "Bot genérico sin calibración",
    channel: "Sin Whisper · Sin CRM",
    userSender: "Prospecto B2B · Audio 0:18",
    userText:
      "“Hola, usamos WordPress y un turnero propio. ¿Para mejorar Google tenemos que rehacer toda la web?”",
    botSender: "Respuesta rígida estándar",
    botText:
      "“Disculpe, no puedo procesar audios. Por favor complete el formulario web de lunes a viernes de 9 a 18 hs.”",
    trace:
      "Audio descartado · Sin manejo de objeciones · Consulta perdida fuera de horario",
  },
  after: {
    badge: "Calibración IDO Tech · 24/7",
    channel: "WhatsApp Cloud API + Whisper + Calendar",
    userSender: "Prospecto B2B · Audio 0:18 (Whisper)",
    userText:
      "“Hola, usamos WordPress y un turnero propio. ¿Para mejorar Google tenemos que rehacer toda la web?”",
    botSender: "Asistente calibrado · IDO Tech",
    botText:
      "“Hola. No hace falta migrar WordPress ni tocar tu turnero: optimizamos SEO y GEO sobre tu sitio actual y conectamos WhatsApp directo a tu agenda. ¿Coordinamos una revisión de 20 min esta semana?”",
    trace:
      "Whisper transcripción OK → Registro validado → CRM calificado → Google Calendar",
  },
};

export interface CrmScenario {
  id: "audio" | "migracion" | "b2b";
  tab: string;
  context: string;
  userQuote: string;
  coldBot: string;
  calibratedBot: string;
  linguisticNotes: string[];
  outcome: string;
}

export const CRM_SCENARIOS: CrmScenario[] = [
  {
    id: "audio",
    tab: "Audio 22:40 hs",
    context: "Director de clínica o academia envía nota de voz fuera de horario",
    userQuote:
      "“Buen día, vi su servicio en Google pero tenemos todo armado con turnos online y muchos clientes nos mandan audios por WhatsApp…”",
    coldBot:
      "“Mensaje recibido. Nuestro horario de atención es de 9 a 17 hs. Deje su mail.”",
    calibratedBot:
      "“Hola. Podemos transcribir los audios con Whisper y responder en segundos respetando tu sistema de turnos actual. ¿Qué especialidad o sede querés priorizar en una demo de 15 min?”",
    linguisticNotes: [
      "Voseo profesional cálido",
      "Reconoce la herramienta vigente",
      "Cierra con pregunta de calificación",
    ],
    outcome: "Lead calificado en CRM + franja sugerida en Google Calendar",
  },
  {
    id: "migracion",
    tab: "Objeción Wix/WP",
    context: "Gerencia teme tener que tirar su sitio actual",
    userQuote:
      "“Otra agencia nos presupuestó rehacer toda la web en otro CMS y perdimos meses sin avanzar.”",
    coldBot:
      "“Ofrecemos desarrollo web completo a medida. Solicite cotización para nuevo sitio.”",
    calibratedBot:
      "“Si tu plataforma actual funciona para operar, no la tiramos: primero auditamos HTML, JSON-LD y píxeles en 3 a 5 días y saneamos sobre Wix o WordPress sin frenar tu operación.”",
    linguisticNotes: [
      "Desactiva el miedo al costo hundido",
      "Propone entrada de bajo riesgo",
      "Lenguaje concreto sin tecnicismo vacío",
    ],
    outcome: "Aceptación de Escalón 01 (Diagnóstico) sin fricción comercial",
  },
  {
    id: "b2b",
    tab: "Consulta ES/EN",
    context: "Equipo comercial necesita defender propuesta ante cliente del exterior",
    userQuote:
      "“Necesitamos que los mandos medios presenten nuestra propuesta técnica en inglés sin sonar robóticos ni perder foco comercial.”",
    coldBot:
      "“Ofrecemos cursos de inglés por niveles A1 a C2 dos veces por semana.”",
    calibratedBot:
      "“No son clases particulares de inglés general: diseñamos entrenamiento ESP sobre tus propias presentaciones de propuesta de valor para gerentes y mandos medios.”",
    linguisticNotes: [
      "Diferencia ESP de academia tradicional",
      "Alinea lenguaje con objetivos de negocio",
      "Habilita derivación a Lic. Jorgelina Vernuccio",
    ],
    outcome: "Reunión exploratoria de ESP & Team Building agendada",
  },
];

export interface ArchitectureNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  tone: "ink" | "steel" | "terracota" | "bruma";
  detailTitle: string;
  detailBody: string;
  metric: string;
}

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "web-actual",
    label: "Web Actual",
    sub: "Wix · WP · Custom",
    x: 92,
    y: 170,
    tone: "bruma",
    detailTitle: "Respetamos tu plataforma operativa",
    detailBody:
      "Auditamos HTML, tiempos de carga, canonical, sitemaps y etiquetas sin obligarte a migrar LMS, turneros o ERP vigentes.",
    metric: "0 migraciones innecesarias",
  },
  {
    id: "geo-schema",
    label: "JSON-LD & GEO",
    sub: "Entidades ES/EN",
    x: 268,
    y: 86,
    tone: "steel",
    detailTitle: "Estructura legible para Google y motores de IA",
    detailBody:
      "Modelamos grafos Schema (Organization, Service, Course, FAQPage) y respuestas claras E-E-A-T para buscadores e inteligencias generativas.",
    metric: "5 Services + FAQPage citable",
  },
  {
    id: "wa-whisper",
    label: "WhatsApp + Whisper",
    sub: "Calibración humana",
    x: 268,
    y: 254,
    tone: "terracota",
    detailTitle: "Ingeniería 24/7 con regulación sociolingüística",
    detailBody:
      "WhatsApp Cloud API + OpenAI + Whisper transcriben audios reales y responden con tono calibrado por Lic. Jorgelina Vernuccio.",
    metric: "Atención continua 24/7",
  },
  {
    id: "search-llm",
    label: "Google & LLMs",
    sub: "ChatGPT · Gemini",
    x: 452,
    y: 108,
    tone: "steel",
    detailTitle: "Visibilidad orgánica sin promesas artificiales",
    detailBody:
      "Consolidamos señales verificables en Rosario, Argentina y LATAM para evitar confusiones con homónimos internacionales.",
    metric: "Visibilidad + Confiabilidad",
  },
  {
    id: "crm-calendar",
    label: "CRM & Calendar",
    sub: "Agenda y trazabilidad",
    x: 590,
    y: 222,
    tone: "ink",
    detailTitle: "Conversión comercial medible end-to-end",
    detailBody:
      "GA4, GTM, Ads, LinkedIn Insight Tag y CRM trazan cada consulta desde la búsqueda o chat hasta la reunión confirmada.",
    metric: "+20% conv. CRM (Zellart)",
  },
];

export const ARCHITECTURE_EDGES: Array<[string, string, "teal" | "terracota"]> = [
  ["web-actual", "geo-schema", "teal"],
  ["web-actual", "wa-whisper", "terracota"],
  ["geo-schema", "search-llm", "teal"],
  ["wa-whisper", "crm-calendar", "terracota"],
  ["search-llm", "crm-calendar", "teal"],
  ["geo-schema", "crm-calendar", "teal"],
];

export const IMPACT_PILLARS = [
  {
    title: "Más visibilidad",
    body: "Tu empresa aparece con claridad en Google, ChatGPT, Gemini y Perplexity cuando tus clientes buscan soluciones reales.",
  },
  {
    title: "Mayor confiabilidad",
    body: "Sitio técnicamente sano, respaldo verificable E-E-A-T y atención humana o automática coherente con tu marca.",
  },
  {
    title: "Más clientes y ventas",
    body: "Consultas y audios respondidos 24/7 con calibración lingüística, manejo de objeciones y derivación a agenda.",
  },
  {
    title: "Mayor rentabilidad",
    body: "Cero migraciones costosas, automatización operativa e inversión guiada por evidencia medible desde el primer día.",
  },
];

export interface BentoServiceCard {
  key: ServiceKey;
  href: string;
  badge: string;
  warmBadge?: boolean;
  featured?: boolean;
  colSpanClass: string;
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
  impact: string;
  cta: string;
}

export const SERVICES_BENTO: BentoServiceCard[] = [
  {
    key: "diagnostico",
    href: "/servicios/seo-geo#diagnostico",
    badge: "01 · Entrada (3–5 días)",
    warmBadge: true,
    colSpanClass: "lg:col-span-5",
    title: "Diagnóstico con Evidencia",
    summary:
      "Auditoría en vivo antes de cotizar desarrollos grandes para saber exactamente dónde perdés clientes y presupuesto.",
    bullets: [
      "Revisión técnica de HTML, indexación, sitemaps, GA4, GTM, Ads y LinkedIn Insight Tag.",
      "Pruebas reales de citación y posicionamiento en Google, ChatGPT, Gemini y Perplexity.",
      "Hoja de ruta editorial priorizada por retorno comercial.",
    ],
    tags: ["3–5 días", "SEO/GEO", "GA4 & GTM", "Evidencia real"],
    impact:
      "Impacto en negocio: protege tu rentabilidad antes de invertir en desarrollo o pauta.",
    cta: "Ver Diagnóstico & SEO/GEO",
  },
  {
    key: "seo-geo",
    href: "/servicios/seo-geo",
    badge: "02 · Core (Sin migraciones)",
    featured: true,
    colSpanClass: "lg:col-span-7",
    title: "Core SEO + GEO sin Migraciones",
    summary:
      "Saneamos y posicionamos directamente sobre tu web vigente (Wix, WordPress o desarrollo propio) sin tocar tus herramientas operativas.",
    bullets: [
      "Implementación de Schema JSON-LD (Organization, Service, Course, FAQPage) e identidad local verificable.",
      "Arquitectura semántica bilingüe ES/EN y bloques citables E-E-A-T.",
      "Respeto absoluto por tu LMS, turnero, carrito o ERP actuales.",
    ],
    tags: ["Wix", "WordPress", "Sitio Propio", "JSON-LD", "E-E-A-T"],
    impact:
      "Impacto en negocio: aumenta visibilidad orgánica y confiabilidad para atraer más clientes calificados sin rehacer tu web.",
    cta: "Ver Core SEO + GEO",
  },
  {
    key: "automatizacion",
    href: "/servicios/automatizacion-whatsapp-ia",
    badge: "03 · Expansión (24/7)",
    warmBadge: true,
    colSpanClass: "lg:col-span-7",
    title: "Automatizaciones Calibradas 24/7",
    summary:
      "Asistentes en WhatsApp Cloud API, OpenAI y Whisper conectados a tu CRM y Google Calendar, con regulación sociolingüística continua.",
    bullets: [
      "Transcripción e interpretación precisa de notas de voz en WhatsApp con Whisper.",
      "Calibración de tono, registro, manejo de objeciones y derivación humana por Lic. Jorgelina Vernuccio.",
      "Auditoría periódica sobre conversaciones reales para sostener la conversión.",
    ],
    tags: ["WhatsApp Cloud API", "Whisper", "OpenAI", "CRM", "Calendar"],
    impact:
      "Impacto en negocio: transforma consultas y audios fuera de horario en reuniones agendadas, aumentando ventas con menor carga operativa.",
    cta: "Ver Automatizaciones IA",
  },
  {
    key: "desarrollo-software",
    href: "/servicios/desarrollo-software",
    badge: "04 · Ingeniería a Medida",
    colSpanClass: "lg:col-span-5",
    title: "Desarrollo Web SEO/GEO & Software a Medida",
    summary:
      "Creación desde cero de sitios y landings con arquitectura SEO/GEO nativa e integraciones a medida entre tu ecosistema digital.",
    bullets: [
      "Sitios rápidos con analítica, trazabilidad y JSON-LD integrados desde el origen.",
      "Integraciones y software a medida entre web, CRM, ERP, turneros y APIs (Node.js, TypeScript, NestJS, Python, SQL, AWS).",
    ],
    tags: ["Next.js", "Node.js", "Python", "AWS", "APIs & ERP"],
    impact:
      "Impacto en negocio: construye activos confiables y escalables que acompañan tu crecimiento en clientes, ventas y rentabilidad.",
    cta: "Ver Desarrollo & Software",
  },
];

export const ESP_CORPORATE_SERVICE = {
  key: "ingles-esp-equipos" as ServiceKey,
  href: "/servicios/ingles-esp-equipos",
  badge: "Servicio Corporativo · No clases particulares",
  title:
    "Inglés con Fines Específicos (ESP), Propuesta de Valor & Equipos Productivos",
  subtitle:
    "No son clases particulares de inglés general: entrenamos comunicación ejecutiva real y cohesión de equipos conectadas con los resultados del negocio.",
  columns: [
    {
      heading: "Inglés con Fines Específicos (ESP) para Mandos",
      body: "Entrena a gerentes, supervisores y mandos medios en realizar presentaciones ejecutivas para comunicar con claridad la propuesta de valor de su negocio y resolver necesidades específicas a definir.",
    },
    {
      heading: "Transformación de Grupos en Equipos Productivos",
      body: "Intervenciones de team building y dinámicas psicosociales orientadas a alinear roles, comunicación interna, protocolos en CRM y confiabilidad operativa frente al cliente.",
    },
  ],
  impact:
    "Impacto en negocio: mandos que defienden con solidez tu propuesta de valor y equipos alineados elevan la confiabilidad comercial, cierran más ventas y cuidan la rentabilidad.",
  cta: "Ver Inglés ESP & Equipos",
};

export const FORMACION_SIMULATORS = [
  "Model Routing",
  "Batch API / TCO",
  "Build vs. Buy",
  "Rollout Shadow/Canary",
  "AI Evals / Tríada RAG",
  "Trazas y Observabilidad",
];

export interface FormacionModule {
  code: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const FORMACION_MODULES: FormacionModule[] = [
  {
    code: "01",
    title: "Arquitectura & Build vs. Buy",
    summary:
      "Criterios concretos para decidir entre desarrollo propio, Model Gateway y SaaS sin sobredimensionar el stack.",
    deliverable: "Entregable: Matriz de decisión y arquitectura objetivo",
  },
  {
    code: "02",
    title: "FinOps IA: Model Routing & Batch API",
    summary:
      "Simulación de costos por consulta, enrutamiento liviano/complejo y cargas nocturnas orientadas a rentabilidad.",
    deliverable: "Entregable: Calculadora TCO/ROI aplicada al volumen real",
  },
  {
    code: "03",
    title: "Calidad: AI Evals & Tríada RAG",
    summary:
      "Evaluación sistemática de relevancia, fidelidad al contexto y control de alucinaciones antes de salir a producción.",
    deliverable: "Entregable: Rúbrica de evaluación y set base de pruebas",
  },
  {
    code: "04",
    title: "Rollout Canary & Observabilidad",
    summary:
      "Despliegues Shadow/Canary, trazas por llamada y articulación con comunicación ejecutiva e inglés técnico (ESP).",
    deliverable: "Entregable: Checklist de salida y tablero de métricas",
  },
];

export interface TeamFounder {
  name: string;
  role: string;
  initials: string;
  avatarSrc: string;
  photoSrc: string;
  photoAlt: string;
  photoObjectPosition?: string;
  actionPhotoSrc: string;
  actionPhotoAlt: string;
  actionCaption: string;
  executiveBio: string;
  bullets: string[];
  primaryLink: { label: string; href: string };
  whatsapp: { label: string; href: string };
}

export const TEAM_FOUNDERS: TeamFounder[] = [
  {
    name: "Ing. Francisco Bondino",
    role: "Dirección Técnica SEO/GEO, Software & IA · Líder Formación IT & IA",
    initials: "FB",
    avatarSrc: "/images/team/francisco-bondino.jpg",
    photoSrc: "/images/team/francisco-bondino.jpg",
    photoAlt:
      "Retrato de estudio de Ing. Francisco Bondino, socio fundador de IDO Tech",
    photoObjectPosition: "object-top",
    actionPhotoSrc: "/images/team/francisco-sistemas-ia.jpg",
    actionPhotoAlt:
      "Ing. Francisco Bondino trabajando en arquitectura de sistemas e IA",
    actionCaption: "Arquitectura de sistemas, SEO/GEO e IA aplicada",
    executiveBio:
      "Ingeniero en Sistemas Informáticos (UAI, Rosario), idiomas ES/EN C2/JP N3; creador del sistema de captación WhatsApp 24/7 + CRM en IGA Red Internacional para LATAM, Líder en área de Sistemas y Automatización en Clave Consultora, especialista en saneamiento SEO/GEO, analítica (GA4, GTM, Ads, LinkedIn), Node.js/Python/AWS e IA aplicada, y creador de los simuladores interactivos de IDO Tech · Formación IT & IA.",
    bullets: [
      "Ingeniero en Sistemas Informáticos (UAI, Rosario). Idiomas: ES nativo · EN C2 · JP JLPT N3. Creador del sistema de captación WhatsApp 24/7 + CRM en IGA Red Internacional para LATAM.",
      "Líder en área de Sistemas y Automatización en Clave Consultora; especialista en saneamiento SEO/GEO, analítica (GA4, GTM, Ads, LinkedIn), Node.js, TypeScript, NestJS, Python, SQL, AWS e IA aplicada.",
      "Diseñador y docente de los simuladores interactivos en vivo de IDO Tech · Formación IT & IA para PMs y perfiles no técnicos.",
    ],
    primaryLink: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/franciscobondino",
    },
    whatsapp: {
      label: "+54 9 341 559-6906",
      href: "https://wa.me/5493415596906",
    },
  },
  {
    name: "Lic. Jorgelina Vernuccio",
    role: "Dirección Lingüística, Comunicación Estratégica & Regulación Conversacional en CRM · Comunicación de propuesta de valor · Transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales",
    initials: "JV",
    avatarSrc: "/images/team/jorgelina-avatar.jpg",
    photoSrc: "/images/team/jorgelina-vernuccio.jpg",
    photoAlt:
      "Lic. Jorgelina Vernuccio, socia fundadora de IDO Tech, en presentación corporativa",
    photoObjectPosition: "object-[26%_32%]",
    actionPhotoSrc: "/images/team/jorgelina-conferencia-auditorio.jpg",
    actionPhotoAlt:
      "Lic. Jorgelina Vernuccio exponiendo con micrófono en conferencia corporativa",
    actionCaption:
      "Comunicación estratégica, presentaciones ejecutivas y dinámicas de equipos",
    executiveBio:
      "Lic. en Lengua Inglesa (UNL), Operadora Psicosocial, Posgrado/Diplomaturas en Educación (UCA), Liderazgo y Negociación (UTN), Técnicas Cognitivas (Univ. Favaloro) y Marketing Aplicado a la Salud (UADE); ex Gerente de Comunicación en Zellart (+20% de conversión comercial medible en CRM), Prof. Titular de Sociolingüística y formadora corporativa. Dirige la arquitectura semántica ES/EN, la calibración humana de cada asistente, los programas de Inglés con Fines Específicos (ESP) y las dinámicas psicosociales de equipos.",
    bullets: [
      "Lic. en Lengua Inglesa (UNL), Operadora Psicosocial, Posgrado y Diplomaturas en Educación (UCA), Liderazgo y Negociación (UTN), Técnicas Cognitivas (Univ. Favaloro) y Marketing Aplicado a la Salud (UADE).",
      "Ex Gerente de Comunicación en Zellart (+20% de conversión comercial medible en CRM), Prof. Titular de Sociolingüística y formadora corporativa.",
      "Dirige la arquitectura semántica ES/EN, la calibración humana de asistentes, los programas de Inglés ESP para presentaciones de valor y las dinámicas psicosociales de team building.",
    ],
    primaryLink: {
      label: "Web oficial",
      href: "https://jorgelinavernuccio.com.ar",
    },
    whatsapp: {
      label: "+54 9 341 358-2143",
      href: "https://wa.me/5493413582143",
    },
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "¿Necesito migrar mi sitio web actual (Wix o WordPress) para mejorar el posicionamiento SEO y GEO?",
    answer:
      "No. En IDO Tech saneamos y optimizamos directamente sobre la plataforma vigente del cliente (Wix, WordPress o desarrollo propio), respetando sus herramientas operativas como LMS, sistemas de turnos o ERP para evitar migraciones costosas.",
  },
  {
    question:
      "¿Qué diferencia hay entre el SEO tradicional y el posicionamiento GEO en motores de IA?",
    answer:
      "El SEO tradicional ordena la indexación y relevancia para buscadores como Google; el GEO estructura entidades con JSON-LD, definiciones claras y respaldo E-E-A-T para que motores generativos como ChatGPT, Gemini y Perplexity comprendan y citen tu empresa con precisión.",
  },
  {
    question:
      "¿Cómo evitan que un asistente automático en WhatsApp suene frío o cometa errores comerciales?",
    answer:
      "Cada flujo combina integración técnica robusta (WhatsApp Cloud API, OpenAI, Whisper para audios, CRM y Google Calendar) con calibración sociolingüística y psicopedagógica de prompts, registro, manejo de objeciones y auditoría de respuestas dirigida por Lic. Jorgelina Vernuccio.",
  },
  {
    question:
      "¿Cómo funcionan las capacitaciones de IDO Tech · Formación IT & IA para perfiles no técnicos?",
    answer:
      "Ofrecemos programas prácticos in-company para equipos de producto, PMs y mandos medios, además de mentorías 1-a-1 y cohortes. En lugar de teoría abstracta, trabajamos con diagramas y simuladores interactivos propios en vivo sobre costos, arquitectura, evaluación y despliegue de IA, con módulo opcional de comunicación ejecutiva e inglés técnico.",
  },
  {
    question: "¿Prometen primeros puestos en Google en un plazo fijo?",
    answer:
      "No. Ninguna consultora seria puede garantizar posiciones fijas porque los algoritmos de búsqueda e IA cambian constantemente. Trabajamos sobre evidencia verificable del ecosistema del cliente, trazabilidad de conversiones reales y mejoras técnicas y semánticas medibles.",
  },
  {
    question:
      "¿El servicio de inglés corporativo consiste en clases particulares de inglés general?",
    answer:
      "No. No dictamos clases particulares de inglés general. Ofrecemos Inglés con Fines Específicos (ESP) diseñado para entrenar a gerentes, supervisores y mandos medios en realizar presentaciones ejecutivas para comunicar la propuesta de valor de su negocio y abordar necesidades comunicacionales a definir, articulable con dinámicas psicosociales y team building para transformar grupos en equipos productivos.",
  },
];

export const SERVICE_OPTIONS: Array<{ value: ServiceKey; label: string }> = [
  {
    value: "diagnostico",
    label: "Escalón 01 · Diagnóstico SEO/GEO & Evidencia en vivo (3–5 días)",
  },
  {
    value: "seo-geo",
    label: "Escalón 02 · Posicionamiento SEO + GEO sin migraciones",
  },
  {
    value: "automatizacion",
    label: "Escalón 03 · Automatización WhatsApp/CRM calibrada 24/7",
  },
  {
    value: "desarrollo-software",
    label: "Escalón 04 · Desarrollo Web SEO/GEO & Software a Medida",
  },
  {
    value: "ingles-esp-equipos",
    label: "Servicio · Inglés con Fines Específicos (ESP), Propuesta de Valor & Team Building",
  },
  {
    value: "formacion",
    label: "Vertical · Formación IT & IA (In-Company o 1-a-1/Cohorte)",
  },
];

export function formatUsd(amount: number): string {
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  const fixed = hasDecimals ? amount.toFixed(2) : Math.round(amount).toString();
  const parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `$${parts.length > 1 ? parts.join(",") : parts[0]} USD`;
}

export function calcFinOps(pctLight: number, batchChecked: boolean) {
  const TOTAL_QUERIES_K = 100;
  const COST_HEAVY_PER_K = 12;
  const COST_LIGHT_PER_K = 0.6;
  const BASE_COST = TOTAL_QUERIES_K * COST_HEAVY_PER_K; // 1200

  const pctHeavy = 100 - pctLight;
  const lightCost = (pctLight / 100) * TOTAL_QUERIES_K * COST_LIGHT_PER_K;
  const heavyCost = (pctHeavy / 100) * TOTAL_QUERIES_K * COST_HEAVY_PER_K;
  const total = (lightCost + heavyCost) * (batchChecked ? 0.5 : 1);
  const savingsPct = Math.round(((BASE_COST - total) / BASE_COST) * 100);

  return {
    baseCost: BASE_COST,
    pctLight,
    pctHeavy,
    total,
    savingsPct,
  };
}

export const JSON_LD_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": "https://idotech.ar/#organization",
      name: "IDO Tech",
      legalName: "IDO Tech · Rosario, Santa Fe, Argentina",
      url: "https://idotech.ar",
      slogan: "Sistemas que posicionan. Lenguaje que convierte.",
      description:
        "IDO Tech (Ingeniería de Oportunidades): consultora B2B en Rosario, Santa Fe, Argentina que une ingeniería de software y lingüística aplicada para detectar, capturar y convertir oportunidades mediante SEO/GEO sin migraciones, automatizaciones WhatsApp/CRM, desarrollo web y software a medida, Formación IT & IA, Inglés con Fines Específicos (ESP) y dinámicas psicosociales de equipos.",
      email: "franbondino@gmail.com",
      telephone: "+54 9 341 559-6906",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Rosario",
        addressRegion: "Santa Fe",
        addressCountry: "AR",
      },
      areaServed: ["Argentina", "América Latina"],
      knowsLanguage: ["es", "en"],
      founder: [
        {
          "@type": "Person",
          name: "Ing. Francisco Bondino",
          jobTitle:
            "Dirección Técnica SEO/GEO, Software & IA · Líder Formación IT & IA",
          sameAs: "https://www.linkedin.com/in/franciscobondino",
        },
        {
          "@type": "Person",
          name: "Lic. Jorgelina Vernuccio",
          jobTitle:
            "Dirección Lingüística, Comunicación Estratégica & Regulación Conversacional en CRM · Comunicación de Propuesta de Valor · Team Building y Dinámicas Psicosociales",
          sameAs: "https://jorgelinavernuccio.com.ar",
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/franciscobondino",
        "https://jorgelinavernuccio.com.ar",
      ],
    },
    {
      "@type": "Service",
      "@id": "https://idotech.ar/#service-diagnostico",
      name: "Diagnóstico Digital SEO & GEO con Evidencia",
      url: "https://idotech.ar/servicios/seo-geo#diagnostico",
      provider: { "@id": "https://idotech.ar/#organization" },
      description:
        "Auditoría en vivo en 3 a 5 días sobre indexación, jerarquía semántica, píxeles y visibilidad en Google, ChatGPT, Gemini y Perplexity para proteger la rentabilidad antes de invertir.",
    },
    {
      "@type": "Service",
      "@id": "https://idotech.ar/#service-seo-geo",
      name: "Posicionamiento SEO + GEO sin Migraciones",
      url: "https://idotech.ar/servicios/seo-geo",
      provider: { "@id": "https://idotech.ar/#organization" },
      description:
        "Saneamiento técnico, Schema JSON-LD, arquitectura semántica ES/EN y analítica GA4/GTM directo sobre la plataforma vigente para ganar visibilidad y confiabilidad.",
    },
    {
      "@type": "Service",
      "@id": "https://idotech.ar/#service-automatizacion",
      name: "Automatizaciones Calibradas con WhatsApp Cloud API e IA",
      url: "https://idotech.ar/servicios/automatizacion-whatsapp-ia",
      provider: { "@id": "https://idotech.ar/#organization" },
      description:
        "Asistentes 24/7 integrados con WhatsApp Cloud API, OpenAI, Whisper, CRM y Google Calendar con regulación sociolingüística para transformar consultas en ventas.",
    },
    {
      "@type": "Service",
      "@id": "https://idotech.ar/#service-desarrollo",
      name: "Desarrollo Web SEO/GEO e Integraciones de Software a Medida",
      url: "https://idotech.ar/servicios/desarrollo-software",
      provider: { "@id": "https://idotech.ar/#organization" },
      description:
        "Creación desde cero de sitios y landings con arquitectura SEO/GEO nativa e integraciones y software a medida entre web, CRM, ERP, turneros y APIs.",
    },
    {
      "@type": "Service",
      "@id": "https://idotech.ar/#service-ingles-esp",
      name: "Inglés con Fines Específicos (ESP), Comunicación de Propuesta de Valor y Team Building",
      url: "https://idotech.ar/servicios/ingles-esp-equipos",
      provider: { "@id": "https://idotech.ar/#organization" },
      description:
        "Entrenamiento corporativo para gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir, junto con transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales.",
    },
    {
      "@type": "Course",
      "@id": "https://idotech.ar/#course-formacion",
      name: "IDO Tech · Formación IT & IA para PMs y Perfiles No Técnicos",
      url: "https://idotech.ar/formacion-it-ia",
      description:
        "Capacitaciones B2B in-company y mentorías 1-a-1 o cohortes con simuladores interactivos en vivo de Model Routing, FinOps/TCO, Build vs. Buy y AI Evals.",
      provider: { "@id": "https://idotech.ar/#organization" },
      inLanguage: ["es", "en"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://idotech.ar/#faq",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export const SEO_GEO_FAQS: FaqItem[] = [
  {
    question: "¿Qué incluye el Diagnóstico Digital con Evidencia en 3–5 días?",
    answer:
      "Revisamos en vivo tu sitio actual (indexación, HTML, canonical, sitemaps, velocidad y píxeles en GA4, GTM, Google Ads y LinkedIn Insight Tag) junto con pruebas reales de cómo aparece o se omite tu marca en Google, ChatGPT, Gemini y Perplexity.",
  },
  {
    question: "¿Pueden mejorar nuestro SEO y GEO sin migrar Wix o WordPress?",
    answer:
      "Sí. Trabajamos directamente sobre la plataforma vigente (Wix, WordPress o sitio propio), respetando campus LMS, turneros, ecommerce o ERP para evitar migraciones costosas.",
  },
  {
    question: "¿Qué diferencia a una web optimizada para IA (GEO) de una con SEO básico?",
    answer:
      "Además del orden técnico clásico, GEO consolida entidades precisas con JSON-LD (Organization, Service, Course, FAQPage), datos de ciudad/región verificables (Rosario, Santa Fe, Argentina) y bloques explicativos E-E-A-T para reducir ambigüedad en motores generativos.",
  },
  {
    question: "¿Garantizan primeros puestos en Google en una fecha fija?",
    answer:
      "No. Ninguna consultora seria puede garantizar posiciones fijas en Google ni en respuestas de IA porque los algoritmos evolucionan permanentemente. Trabajamos con evidencia técnica y medición real de consultas y conversiones.",
  },
];

export const AUTOMATION_FAQS: FaqItem[] = [
  {
    question: "¿El asistente de WhatsApp entiende audios enviados por los clientes?",
    answer:
      "Sí. Integramos transcripción con Whisper sobre WhatsApp Cloud API para interpretar notas de voz reales y responder en segundos con coherencia contextual.",
  },
  {
    question: "¿Cómo evitan respuestas robóticas o errores de tono frente a un cliente B2B?",
    answer:
      "Lic. Jorgelina Vernuccio diseña y calibra la matriz sociolingüística de prompts, registro (ES/EN), manejo de objeciones y reglas de derivación humana, complementado con auditorías sobre conversaciones reales.",
  },
  {
    question: "¿Se integra con nuestro CRM o Google Calendar actual?",
    answer:
      "Sí. Conectamos los flujos de calificación directamente con Google Calendar y APIs/CRMs corporativos para registrar leads, trazabilidad UTM y turnos confirmados.",
  },
  {
    question: "¿La automatización reemplaza por completo al equipo comercial?",
    answer:
      "No. Resuelve la atención 24/7, filtra dudas frecuentes, transcribe audios y agenda reuniones calificadas para que tu equipo comercial enfoque su tiempo en cerrar ventas complejas.",
  },
];

export const DEV_SOFTWARE_FAQS: FaqItem[] = [
  {
    question: "¿Cuándo conviene desarrollar desde cero en lugar de sanear la web actual?",
    answer:
      "Cuando tu sitio actual bloquea la indexación o los tiempos de carga de forma estructural, necesitás una landing enfocada en conversión con arquitectura multipágina nativa, o requerís flujos e integraciones a medida que un constructor visual no soporta.",
  },
  {
    question: "¿Con qué tecnologías construyen sitios e integraciones a medida?",
    answer:
      "Trabajamos con Next.js, TypeScript, Node.js, NestJS, Python, SQL, AWS y conectores oficiales sobre APIs REST, webhooks, CRMs, ERPs y sistemas de turnos.",
  },
  {
    question: "¿Pueden integrar software a medida con una web que ya existe en WordPress o Wix?",
    answer:
      "Sí. Desarrollamos microservicios, APIs puente, paneles internos o sincronizaciones entre tu plataforma web actual y tus sistemas internos de gestión, CRM o facturación.",
  },
  {
    question: "¿El código desarrollado queda con documentación y métricas conectadas?",
    answer:
      "Sí. Todo proyecto se entrega con documentación técnica clara, trazabilidad de eventos (GA4/GTM), JSON-LD validado y sin dependencias ocultas.",
  },
];

export const ESP_EQUIPOS_FAQS: FaqItem[] = [
  {
    question: "¿Este servicio consiste en clases particulares de inglés general?",
    answer:
      "No. No dictamos clases particulares de inglés general. Es un programa de Inglés con Fines Específicos (ESP) diseñado para entrenar a gerentes, supervisores y mandos medios en realizar presentaciones ejecutivas que comuniquen con claridad la propuesta de valor del negocio y necesidades específicas a definir.",
  },
  {
    question: "¿Cómo se trabaja la comunicación de la propuesta de valor en inglés?",
    answer:
      "Trabajamos directamente sobre los casos, decks comerciales, objeciones reales y vocabulario técnico de tu empresa para que cada líder defienda su propuesta frente a clientes, socios o directivos internacionales.",
  },
  {
    question: "¿En qué consiste la transformación de grupos en equipos productivos?",
    answer:
      "Mediante intervenciones de team building y dinámicas psicosociales diseñadas por Lic. Jorgelina Vernuccio (Operadora Psicosocial, UTN, Univ. Favaloro), alineamos roles, comunicación interna y protocolos operativos.",
  },
  {
    question: "¿Se puede combinar con automatización en CRM o capacitación IT & IA?",
    answer:
      "Sí. El servicio funciona de forma independiente o integrado con la regulación lingüística de CRM y los programas in-company de IDO Tech · Formación IT & IA.",
  },
];

export const FORMACION_FAQS: FaqItem[] = [
  {
    question: "¿Necesitan conocimientos de programación quienes asisten a Formación IT & IA?",
    answer:
      "No. Los programas están diseñados especialmente para Product Managers, mandos medios y perfiles no técnicos que toman decisiones sobre producto, costos, proveedores e implementación de IA.",
  },
  {
    question: "¿Qué diferencia a los talleres de IDO Tech de un curso teórico tradicional?",
    answer:
      "Cada módulo se apoya en diagramas vectoriales y simuladores interactivos propios en vivo (Model Routing, Batch API/TCO, Build vs. Buy, Rollout Shadow/Canary y AI Evals/RAG) para experimentar métricas reales en clase.",
  },
  {
    question: "¿Ofrecen tanto capacitación in-company para empresas como mentorías individuales?",
    answer:
      "Sí. Trabajamos en formato B2B in-company adaptado al stack y casos de la empresa, y en mentorías 1-a-1 o cohortes reducidas para PMs y referentes no técnicos.",
  },
  {
    question: "¿Se puede sumar un módulo de comunicación ejecutiva o inglés técnico?",
    answer:
      "Sí. Es articulable con módulos dictados junto a Lic. Jorgelina Vernuccio orientados a alinear negocio e ingeniería y defender iniciativas ante directorio o clientes.",
  },
];

export const TESTIMONIAL_MILICIC = {
  author: "Dra. Sonia Milicic",
  role: "Desarrolladora de bioaminoácidos",
  subject: "Testimonio verificado sobre la labor de Lic. Jorgelina Vernuccio",
  pullQuote:
    "Jorgelina fusiona ambas carreras —Licenciatura en Inglés y Tecnicatura en Psicología Social— lo que nos permitió desarrollar un chatbot productivo y profesional.",
  context:
    "Trabajo articulado en comunicación efectiva con pacientes, profesionales y proveedores, base de la regulación lingüística aplicada hoy en las automatizaciones y proyectos B2B de IDO Tech.",
  transcript:
    "Hola, soy la doctora Sonia Milicic, desarrolladora de bioaminoácidos, y quiero destacar la labor de la licenciada Jorgelina Vernuccio en la comunicación efectiva con los pacientes, profesionales y también proveedores. Jorgelina fusiona ambas carreras: Licenciatura en Inglés y Tecnicatura en Psicología Social, lo que nos permitió desarrollar un chatbot productivo y profesional. Muchas gracias.",
  highlights: [
    "Comunicación efectiva",
    "Chatbot productivo y profesional",
    "+20% conv. CRM (Zellart)",
  ],
  videoSrc: "/media/testimonio-dra-sonia-milicic.mp4",
  posterSrc: "/media/testimonio-dra-sonia-milicic-poster.jpg",
  captionsSrc: "/media/testimonio-dra-sonia-milicic.vtt",
  durationLabel: "0:34",
  durationIso: "PT34S",
};
