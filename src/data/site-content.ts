export type ServiceKey =
  | "diagnostico"
  | "seo-geo"
  | "automatizacion"
  | "desarrollo-software"
  | "ingles-esp-equipos"
  | "formacion";

export const COMPANY_CONTACT = {
  email: "hola@idotech.com.ar",
  whatsappBaseUrl: "https://wa.me/5493415596906",
  whatsappHref:
    "https://wa.me/5493415596906?text=Hola%20equipo%20de%20IDO%20Tech%2C%20quiero%20hacer%20una%20consulta.",
  location: "Rosario, Santa Fe, Argentina",
};

export type SeoStackKey = "cms-lms" | "web-turnero" | "custom";

export interface SeoStackItem {
  key: SeoStackKey;
  label: string;
  platform: string;
  findings: string[];
  schema: string;
  citation: string;
}

export const SEO_STACKS: Record<SeoStackKey, SeoStackItem> = {
  "cms-lms": {
    key: "cms-lms",
    label: "Web + Campus / LMS",
    platform: "Sitio web vigente + Campus / LMS externo",
    findings: [
      "Jerarquía H1/H2, canonical y sitemap depurados directo en tu sitio actual cuando tiene acceso técnico",
      "Campus LMS operativo intacto; evaluamos si alcanza con sanear o conviene desarrollar a medida",
      "GTM, GA4, Google Ads y LinkedIn Insight Tag trazando consultas reales",
    ],
    schema: `{\n  "@type": "Course",\n  "name": "Programa Corporativo",\n  "provider": "IDO Tech · Rosario"\n}`,
    citation:
      "ChatGPT / Gemini: identifica oferta académica verificada, ciudad base y respuestas citables FAQPage.",
  },
  "web-turnero": {
    key: "web-turnero",
    label: "Web + Turnero",
    platform: "Sitio web vigente + Turnero externo",
    findings: [
      "Optimización técnica de URLs y Schema sin tocar el turnero vigente",
      "Arquitectura semántica clara en español con respaldo E-E-A-T",
      "Seguimiento limpio de clics a WhatsApp y turnos confirmados",
    ],
    schema: `{\n  "@type": "ProfessionalService",\n  "name": "IDO Tech",\n  "areaServed": ["Argentina", "América Latina"]\n}`,
    citation:
      "Perplexity / Gemini: recomienda servicios locales en Rosario sin confundir homónimos.",
  },
  custom: {
    key: "custom",
    label: "Sitio Propio",
    platform: "Desarrollo / App propia",
    findings: [
      "Grafo JSON-LD nativo (Organization, Service, Course, FAQPage)",
      "Velocidad limpia y bloques de respuesta directa para Google e IAs",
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
      "“Hola, ya tenemos web y un turnero propio. ¿Para mejorar Google tenemos que rehacer toda la web?”",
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
      "“Hola, ya tenemos web y un turnero propio. ¿Para mejorar Google tenemos que rehacer toda la web?”",
    botSender: "Asistente calibrado · IDO Tech",
    botText:
      "“Hola. Primero auditamos si tu plataforma actual admite mejoras técnicas de SEO y GEO sin migrar; si es viable, optimizamos directo sobre tu web y conectamos WhatsApp con tu agenda. ¿Coordinamos una revisión de 20 min esta semana?”",
    trace:
      "Whisper transcripción OK → Registro validado → CRM calificado → Google Calendar",
  },
};

export interface CrmScenario {
  id: "audio" | "mayorista" | "objecion";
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
    context: "Ejemplo · Clínica: un paciente envía un audio por WhatsApp fuera de horario",
    userQuote:
      "“Hola, buenas noches. Quería saber si tienen turno esta semana para kinesiología por la tarde y si atienden por OSDE.”",
    coldBot:
      "“Disculpe, no puedo escuchar audios. Nuestro horario de atención es de lunes a viernes de 9 a 17 hs.”",
    calibratedBot:
      "“Hola, buenas noches. Sí, trabajamos con OSDE y tenemos disponibilidad para kinesiología este jueves a las 17:30 o viernes a las 18:00. ¿Te reservo alguno de esos horarios?”",
    linguisticNotes: [
      "Entiende notas de voz (Whisper)",
      "Responde con datos reales",
      "Propone horario y cierra turno",
    ],
    outcome: "Turno confirmado en agenda + ficha registrada en el CRM",
  },
  {
    id: "mayorista",
    tab: "Consulta mayorista",
    context: "Ejemplo · Distribuidora: un comercio consulta por precios mayoristas y envíos",
    userQuote:
      "“Hola, tengo una peluquería en Rosario y quiero ver precios mayoristas, pero antes necesito saber cuál es el mínimo de compra y si hacen envíos.”",
    coldBot:
      "“Para ver precios ingrese a la web y complete el formulario de registro. Un asesor se comunicará a la brevedad.”",
    calibratedBot:
      "“Hola. Para salones en Rosario habilitamos lista profesional sin mínimo elevado y contamos con reparto local en el día. Si me pasás el nombre del salón o CUIT te activo el acceso y armamos el pedido.”",
    linguisticNotes: [
      "Sin vueltas ni formularios fríos",
      "Responde ambas dudas juntas",
      "Pide el dato exacto para avanzar",
    ],
    outcome: "Cliente mayorista calificado y derivado con contexto al vendedor",
  },
  {
    id: "objecion",
    tab: "Objeción de precio",
    context: "Ejemplo · Academia: un interesado duda del valor antes de inscribirse",
    userQuote:
      "“Me interesa el curso, pero me parece caro pagarlo todo junto este mes. ¿Tienen cuotas o puedo arrancar el mes que viene?”",
    coldBot:
      "“El arancel vigente es el informado en el folleto. Los pagos se realizan por adelantado para reservar vacante.”",
    calibratedBot:
      "“Te entiendo perfecto. Podés asegurar tu lugar hoy abonando solo la matrícula y financiar las cuotas mensuales, o ver la comisión del mes próximo que todavía tiene cupo. ¿Qué opción te queda más cómoda?”",
    linguisticNotes: [
      "Empatía sin sonar robótico",
      "Ofrece alternativas reales",
      "Sostiene la intención de compra",
    ],
    outcome: "Cupo validado + link de matrícula enviado sin fricción manual",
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
    sub: "Sitio vigente o a medida",
    x: 92,
    y: 170,
    tone: "bruma",
    detailTitle: "Evaluamos tu plataforma operativa",
    detailBody:
      "Auditamos HTML, tiempos de carga, canonical y sitemaps: optimizamos tu sitio actual cuando el código es accesible, o planificamos desarrollo a medida si la plataforma es cerrada.",
    metric: "Criterio técnico real",
  },
  {
    id: "geo-schema",
    label: "JSON-LD & GEO",
    sub: "Entidades claras",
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
    body: "Priorizamos optimizar sobre tu web actual cuando es técnicamente viable y automatizamos consultas con inversión guiada por evidencia.",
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
    badge: "01 · Entrada (< 1 semana)",
    warmBadge: true,
    colSpanClass: "lg:col-span-5",
    title: "Diagnóstico en menos de una semana",
    summary:
      "Auditoría en vivo antes de cotizar desarrollos grandes para detectar dónde perdés clientes y si tu plataforma actual permite optimizar SEO/GEO.",
    bullets: [
      "Revisión técnica de código fuente, indexación, sitemaps, GA4, GTM, Ads y LinkedIn.",
      "Pruebas reales de citación en Google, ChatGPT, Gemini y Perplexity.",
      "Evaluación honesta: optimización directa vs. necesidad real de desarrollo o migración.",
    ],
    tags: ["Menos de 1 semana", "SEO/GEO", "GA4 & GTM", "Evidencia real"],
    impact:
      "Impacto en negocio: protege tu rentabilidad antes de invertir en desarrollo o pauta.",
    cta: "Ver Diagnóstico & SEO/GEO",
  },
  {
    key: "seo-geo",
    href: "/servicios/seo-geo",
    badge: "02 · Posicionamiento Google e IA",
    featured: true,
    colSpanClass: "lg:col-span-7",
    title: "Posicionamiento SEO en Google & GEO en IA",
    summary:
      "Optimizamos sobre tu web vigente siempre que tenga acceso técnico suficiente; si la plataforma es cerrada y limita el código, recién ahí recomendamos migrar o desarrollar.",
    bullets: [
      "Implementación de Schema JSON-LD (Organization, Service, Course, FAQPage) e identidad local en Rosario y Argentina.",
      "Contenido orientado a búsquedas comerciales reales de tus clientes y bloques citables E-E-A-T.",
      "Respeto por tus herramientas operativas (LMS, turneros o ERP) cuando la plataforma lo permite.",
    ],
    tags: ["SEO Técnico", "GEO / ChatGPT", "JSON-LD", "E-E-A-T"],
    impact:
      "Impacto en negocio: aumenta visibilidad orgánica y confiabilidad para atraer más clientes calificados sin migraciones innecesarias.",
    cta: "Ver SEO en Google & IA",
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
  badge: "Comunicación, Liderazgo & Inglés Corporativo",
  title:
    "Comunicación Estratégica, Liderazgo Colaborativo & Inglés con Fines Específicos",
  subtitle:
    "Mentorías y capacitaciones en Comunicación con Impacto, Propuesta de Valor, Equipos Productivos e Inglés con Fines Específicos (no son clases particulares de inglés general).",
  columns: [
    {
      heading: "Inglés con Fines Específicos (ESP)",
      body: "Entrenamos a gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir.",
    },
    {
      heading: "Comunicación Estratégica, Liderazgo & Equipos",
      body: "Mentorías y capacitaciones en Comunicación con Impacto y Liderazgo Colaborativo, junto con transformación de grupos en equipos productivos mediante team building, focus group y dinámicas psicosociales.",
    },
  ],
  impact:
    "Impacto en negocio: mandos que defienden con solidez tu propuesta comercial y equipos alineados que elevan confiabilidad, ventas y rentabilidad.",
  cta: "Ver Equipos & Inglés ESP",
};

export interface FormacionModule {
  code: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const FORMACION_MODULES: FormacionModule[] = [
  {
    code: "01",
    title:
      "Fundamentos de Sistemas e IA para profesionales que no trabajen en áreas de Desarrollo y Software",
    summary:
      "Qué hay detrás de una arquitectura web, APIs, integraciones y modelos de IA explicado sin jerga innecesaria para liderar conversaciones técnicas.",
    deliverable: "Enfoque: criterio claro para PMs, gerencias y negocio",
  },
  {
    code: "02",
    title: "Adopción Práctica de IA en Procesos Comerciales y Operativos",
    summary:
      "Cómo detectar oportunidades reales de automatización (atención, clasificación, resúmenes y flujo de datos) evitando proyectos costosos sin retorno.",
    deliverable: "Enfoque: casos reales y priorización por impacto",
  },
  {
    code: "03",
    title: "Evaluación de Costos, Proveedores y Riesgos",
    summary:
      "Criterios concretos para decidir qué conviene desarrollar a medida, qué contratar como herramienta existente y cómo estimar costos operativos.",
    deliverable: "Enfoque: rentabilidad y control de presupuesto",
  },
  {
    code: "04",
    title: "Calidad, Implementación Segura y Comunicación Ejecutiva",
    summary:
      "Cómo validar respuestas antes de salir a producción, medir resultados reales y presentar iniciativas IT/IA ante directorio o clientes.",
    deliverable: "Enfoque: talleres aplicados y acompañamiento cercano",
  },
];

export interface TeamFounder {
  name: string;
  role: string;
  shortRole: string;
  initials: string;
  avatarSrc: string;
  photoSrc: string;
  photoAlt: string;
  photoObjectPosition?: string;
  actionPhotoSrc: string;
  actionPhotoAlt: string;
  actionCaption: string;
  executiveBio: string;
  homeHighlights: string[];
  bullets: string[];
  primaryLink: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
}

export const TEAM_FOUNDERS: TeamFounder[] = [
  {
    name: "Ing. Francisco Bondino",
    role: "Dirección Técnica SEO/GEO, Software & IA · Líder Formación IT & IA",
    shortRole: "Dirección Técnica SEO/GEO, Software & Formación IT/IA",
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
      "Ingeniero en Sistemas Informáticos (UAI, Rosario), idiomas ES/EN C2/JP N3; Líder en Sistemas y Automatización en Clave Consultora. Durante su etapa en IGA Red Internacional optimizó el agente comercial Sofía (WhatsApp + Instagram), logrando pasar de 9 a un promedio de ~33 matrículas cerradas en Rosario con flujo completo de cupo, cobro, matriculación y firma digital en múltiples filiales; como socio de IDO Tech optimizó Dos Soles (+332% facturación web mensual y compras vía IA) y desarrolló ImpoAcuatiq (SEO/GEO 100/100).",
    homeHighlights: [
      "Ingeniero en Sistemas (UAI) · ES / EN C2 / JP N3 · Líder en Clave Consultora.",
      "Durante su etapa en IGA optimizó el bot Sofía (WhatsApp + Instagram): de 9 a ~33 matrículas/mes en Rosario.",
      "Autor técnico de Dos Soles (+332% facturación web) e ImpoAcuatiq (SEO/GEO 100/100).",
    ],
    bullets: [
      "Ingeniero en Sistemas Informáticos (UAI, Rosario). Idiomas: ES nativo · EN C2 · JP JLPT N3. Durante su etapa en IGA Red Internacional optimizó el agente comercial Sofía (WhatsApp + Instagram), elevando sus cierres de 9 a un promedio de ~33 matrículas en Rosario con cobro, alta y firma digital en múltiples filiales.",
      "Líder en Sistemas y Automatización en Clave Consultora; autor de los casos verificados Dos Soles (+332% facturación web mensual, 8 landings SEO/GEO y compras vía IA) e ImpoAcuatiq (web desde cero, calculadora por m² y SEO/GEO 100/100).",
      "Docente y director de los programas prácticos in-company y mentorías de IDO Tech · Formación IT & IA para PMs y perfiles no técnicos.",
    ],
    primaryLink: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/franciscobondino",
    },
  },
  {
    name: "Lic. Jorgelina Vernuccio",
    role: "Dirección Lingüística, Comunicación Estratégica & Regulación Conversacional en CRM · Comunicación de propuesta de valor · Transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales",
    shortRole: "Dirección Lingüística, Comunicación, Equipos & Inglés ESP",
    initials: "JV",
    avatarSrc: "/images/team/jorgelina-avatar.jpg",
    photoSrc: "/images/team/jorgelina-vernuccio.jpg",
    photoAlt:
      "Retrato de estudio de Lic. Jorgelina Vernuccio, socia fundadora de IDO Tech",
    photoObjectPosition: "object-top",
    actionPhotoSrc: "/images/team/jorgelina-conferencia-auditorio.jpg",
    actionPhotoAlt:
      "Lic. Jorgelina Vernuccio exponiendo con micrófono en conferencia corporativa",
    actionCaption:
      "Comunicación estratégica, presentaciones ejecutivas y dinámicas de equipos",
    executiveBio:
      "16 años de trayectoria académica y corporativa. Lic. en Lengua Inglesa (UNL), Operadora Psicosocial, Posgrado en Educación (UCA), Liderazgo (UTN), Técnicas Cognitivas (Favaloro), Terapia Centrada en la Compasión (IPPC) y Marketing de Salud (UADE). Responsable de Comunicación y Gestión en Zellart (+20% de conversión comercial medible en CRM). Trabajó 10 años como profesora titular de Inglés de Negocios para gerentes en Fundación Libertad, es asesora pedagógica en la Tecnicatura Superior en Psicología Social dictada en Fundación Tendrel y Prof. Titular en Inst. Sup. N° 4073 y de Sociolingüística; +20 programas organizacionales (83% reducción de conflictos).",
    homeHighlights: [
      "Lic. en Lengua Inglesa (UNL), Operadora Psicosocial, UTN, Favaloro y UADE (16 años de trayectoria).",
      "Comunicación y CRM en Zellart (+20% conversión comercial medible).",
      "10 años en Inglés de Negocios (Fund. Libertad) y +20 programas de equipos (83% menos conflictos).",
    ],
    bullets: [
      "16 años de trayectoria. Lic. en Lengua Inglesa (UNL), Operadora Psicosocial, Posgrado en Educación (UCA), Liderazgo y Negociación (UTN), Técnicas Cognitivas (Univ. Favaloro), Terapia Centrada en la Compasión (IPPC) y Marketing Aplicado a la Salud (UADE).",
      "Responsable de Comunicación y Gestión en Zellart (+20% de conversión comercial medible en CRM). Trabajó 10 años como profesora titular de Inglés de Negocios para gerentes en Fundación Libertad, es asesora pedagógica en la Tecnicatura Superior en Psicología Social dictada en Fundación Tendrel y Prof. Titular de Sociolingüística e Inglés Técnico (Inst. Sup. N° 4073).",
      "Más de 20 programas organizacionales en clima laboral y liderazgo (83% de reducción de conflictos en equipos), calibración humana de asistentes e Inglés ESP.",
    ],
    primaryLink: {
      label: "Web oficial",
      href: "https://jorgelinavernuccio.com.ar",
    },
    secondaryLink: {
      label: "@jorgelina.vernuccio",
      href: "https://www.instagram.com/jorgelina.vernuccio/",
    },
  },
];

export interface CompanyValueItem {
  code: string;
  title: string;
  featured?: boolean;
}

export const COMPANY_IDENTITY: {
  missionKicker: string;
  mission: string;
  visionKicker: string;
  vision: string;
  values: CompanyValueItem[];
} = {
  missionKicker: "Nuestro propósito en acción",
  mission:
    "IDO Tech nace de la firme convicción de que la tecnología por sí sola no basta para construir negocios sólidos y rentables. Es en la fusión entre la ingeniería de software, la inteligencia artificial y la comunicación humana donde surge el verdadero impacto comercial. Acompañamos a empresas y organizaciones a ganar visibilidad, integrar soluciones digitales, y potenciar a sus equipos sin perder la cercanía en cada vínculo.",
  visionKicker: "El puente que queremos liderar",
  vision:
    "Buscamos consolidarnos como el socio referente en Argentina y Latinoamérica para organizaciones que eligen integrar la inteligencia artificial como una aliada estratégica e impulsar la expansión de cada unidad de negocio. Imaginamos un futuro sin miedo ni fronteras, donde la innovación tecnológica potencie lo mejor del talento humano y nunca lo reemplace. Ese es el puente que queremos liderar.",
  values: [
    { code: "01", title: "Idoneidad y profesionalismo" },
    { code: "02", title: "Compromiso con resultados reales" },
    { code: "03", title: "Innovación con propósito" },
    { code: "04", title: "Potencial del capital humano" },
    { code: "05", title: "IA con comunicación efectiva", featured: true },
  ],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "¿Necesito migrar mi sitio web actual para mejorar el posicionamiento SEO en Google y en IA (GEO)?",
    answer:
      "No siempre. Primero auditamos si tu plataforma permite editar código, etiquetas y datos estructurados; si es viable optimizamos directo ahí, y solo sugerimos migrar si la herramienta es cerrada.",
  },
  {
    question:
      "¿Qué diferencia hay entre el SEO tradicional y el posicionamiento GEO en motores de IA?",
    answer:
      "El SEO ordena indexación y relevancia para aparecer en Google; el GEO estructura entidades claras, Schema JSON-LD y respaldo E-E-A-T para que ChatGPT, Gemini y Perplexity recomienden tu empresa.",
  },
  {
    question:
      "¿Cómo evitan que un asistente automático en WhatsApp suene frío o cometa errores comerciales?",
    answer:
      "Combinamos WhatsApp Cloud API, OpenAI, Whisper (audios), CRM y Google Calendar con calibración sociolingüística y derivación humana dirigida por Lic. Jorgelina Vernuccio.",
  },
  {
    question:
      "¿Cómo funcionan las capacitaciones de IDO Tech · Formación IT & IA para perfiles no técnicos?",
    answer:
      "Ofrecemos programas prácticos in-company para equipos de producto, PMs y mandos medios, además de mentorías 1-a-1 sobre casos reales, costos y despliegue de IA en vivo.",
  },
  {
    question: "¿Prometen primeros puestos en Google en un plazo fijo?",
    answer:
      "No. Ninguna consultora seria puede garantizar posiciones fijas porque los algoritmos cambian. Trabajamos sobre evidencia verificable, trazabilidad comercial y mejoras técnicas medibles.",
  },
  {
    question:
      "¿El servicio de inglés corporativo consiste en clases particulares de inglés general?",
    answer:
      "No. Es Inglés con Fines Específicos (ESP) para entrenar a gerentes y mandos medios en presentaciones de propuesta de valor, articulable con team building y dinámicas psicosociales.",
  },
];

export const SERVICE_OPTIONS: Array<{ value: ServiceKey; label: string }> = [
  {
    value: "diagnostico",
    label: "Escalón 01 · Diagnóstico SEO/GEO & Viabilidad Técnica (< 1 semana)",
  },
  {
    value: "seo-geo",
    label: "Escalón 02 · Posicionamiento SEO en Google + GEO en IA",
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
      "@id": "https://www.idotech.com.ar/#organization",
      name: "IDO Tech",
      legalName: "IDO Tech · Rosario, Santa Fe, Argentina",
      url: "https://www.idotech.com.ar",
      slogan: "Sistemas que posicionan. Lenguaje que convierte.",
      description:
        "IDO Tech (Ingeniería de Oportunidades): consultora B2B en Rosario, Santa Fe, Argentina especializada en posicionamiento SEO en Google y motores de IA (GEO), automatizaciones de WhatsApp con IA y audios, desarrollo web y software a medida, Formación IT & IA, Inglés con Fines Específicos (ESP) y dinámicas psicosociales de equipos.",
      email: "hola@idotech.com.ar",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Rosario",
        addressRegion: "Santa Fe",
        addressCountry: "AR",
      },
      areaServed: ["Argentina", "América Latina"],
      knowsLanguage: ["es"],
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
          sameAs: [
            "https://jorgelinavernuccio.com.ar",
            "https://www.instagram.com/jorgelina.vernuccio/",
          ],
        },
      ],
      sameAs: [
        "https://www.linkedin.com/in/franciscobondino",
        "https://jorgelinavernuccio.com.ar",
        "https://www.instagram.com/jorgelina.vernuccio/",
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.idotech.com.ar/#service-diagnostico",
      name: "Diagnóstico Digital SEO & GEO con Evidencia",
      url: "https://www.idotech.com.ar/servicios/seo-geo#diagnostico",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      description:
        "Auditoría en vivo en menos de una semana sobre indexación, viabilidad de plataforma, píxeles y visibilidad en Google, ChatGPT, Gemini y Perplexity para proteger la rentabilidad antes de invertir.",
    },
    {
      "@type": "Service",
      "@id": "https://www.idotech.com.ar/#service-seo-geo",
      name: "Posicionamiento SEO en Google y GEO en Motores de IA",
      url: "https://www.idotech.com.ar/servicios/seo-geo",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      description:
        "Saneamiento técnico, Schema JSON-LD, arquitectura semántica y analítica GA4/GTM priorizando tu plataforma vigente o proponiendo migración solo cuando es técnicamente necesaria.",
    },
    {
      "@type": "Service",
      "@id": "https://www.idotech.com.ar/#service-automatizacion",
      name: "Automatizaciones Calibradas con WhatsApp Cloud API e IA",
      url: "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      description:
        "Asistentes 24/7 integrados con WhatsApp Cloud API, OpenAI, Whisper, CRM y Google Calendar con regulación sociolingüística para transformar consultas en ventas.",
    },
    {
      "@type": "Service",
      "@id": "https://www.idotech.com.ar/#service-desarrollo",
      name: "Desarrollo Web SEO/GEO e Integraciones de Software a Medida",
      url: "https://www.idotech.com.ar/servicios/desarrollo-software",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      description:
        "Creación desde cero de sitios y landings con arquitectura SEO/GEO nativa e integraciones y software a medida entre web, CRM, ERP, turneros y APIs.",
    },
    {
      "@type": "Service",
      "@id": "https://www.idotech.com.ar/#service-ingles-esp",
      name: "Inglés con Fines Específicos (ESP), Comunicación de Propuesta de Valor y Team Building",
      url: "https://www.idotech.com.ar/servicios/ingles-esp-equipos",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      description:
        "Entrenamiento corporativo para gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir, junto con transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales.",
    },
    {
      "@type": "Course",
      "@id": "https://www.idotech.com.ar/#course-formacion",
      name: "IDO Tech · Formación IT & IA para PMs y Perfiles No Técnicos",
      url: "https://www.idotech.com.ar/formacion-it-ia",
      description:
        "Capacitaciones B2B in-company y mentorías 1-a-1 prácticas sobre arquitectura IT, adopción de IA, costos y calidad para equipos de producto y negocio.",
      provider: { "@id": "https://www.idotech.com.ar/#organization" },
      inLanguage: ["es"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.idotech.com.ar/#faq",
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
    question: "¿Qué incluye el Diagnóstico Digital con Evidencia en menos de una semana?",
    answer:
      "Revisamos en vivo tu sitio actual (indexación, acceso al código fuente, HTML, canonical, sitemaps, velocidad y píxeles en GA4, GTM, Google Ads y LinkedIn) junto con pruebas reales de cómo aparece o se omite tu marca en Google, ChatGPT, Gemini y Perplexity.",
  },
  {
    question: "¿Pueden mejorar nuestro SEO y GEO sin migrar nuestro sitio web actual?",
    answer:
      "Siempre que tu plataforma permita editar estructura técnica, metadatos y Schema JSON-LD, trabajamos directo sobre ella sin migraciones innecesarias. Si estás en una plataforma cerrada sin acceso suficiente al código que bloquea el posicionamiento, te lo indicamos con transparencia en el diagnóstico.",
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
      "Lic. Jorgelina Vernuccio diseña la calibración sociolingüística y la traducción semántica de tecnicismos internos a lenguaje claro, junto con reglas de derivación humana y Auditoría de Calidad Comunicativa (QA Conversacional) continua sobre chats reales.",
  },
  {
    question: "¿Se integra con nuestro CRM o Google Calendar actual?",
    answer:
      "Sí. Conectamos los flujos de calificación directamente con Google Calendar y APIs/CRMs corporativos para registrar leads, trazabilidad UTM y turnos confirmados.",
  },
  {
    question: "¿La automatización reemplaza por completo al equipo comercial?",
    answer:
      "No. Opera como un coequiper comercial 24/7: absorbe consultas frecuentes, transcribe audios, califica oportunidades y deriva con contexto completo para que tu equipo se enfoque en negociar y cerrar ventas. Además, podés empezar con un piloto acotado sobre una línea de productos o unidad de negocio.",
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
    question: "¿Pueden integrar software a medida con una web que ya existe?",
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
      "No. No dictamos clases particulares de inglés general. Es un programa de Inglés con Fines Específicos (ESP) respaldado por 10 años formando gerentes en Inglés de Negocios en Fundación Libertad, diseñado para entrenar a gerentes, supervisores y mandos medios en presentaciones ejecutivas de propuesta de valor y necesidades específicas a definir.",
  },
  {
    question: "¿Cómo se trabaja la comunicación de la propuesta de valor en inglés?",
    answer:
      "Trabajamos directamente sobre los casos, decks comerciales, objeciones reales y vocabulario técnico de tu empresa para que cada líder defienda su propuesta frente a clientes, socios o directivos internacionales.",
  },
  {
    question: "¿En qué consiste la transformación de grupos en equipos productivos?",
    answer:
      "Mediante intervenciones de team building y dinámicas psicosociales diseñadas por Lic. Jorgelina Vernuccio (Operadora Psicosocial, UTN, Univ. Favaloro, IPPC), con más de 20 programas en clima laboral y liderazgo que lograron un 83% de reducción de conflictos en equipos.",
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
      "Trabajamos con casos reales, dinámicas aplicadas y ejercicios en vivo sobre procesos concretos de producto, tecnología e IA para tomar mejores decisiones desde el primer día.",
  },
  {
    question: "¿Ofrecen tanto capacitación in-company para empresas como mentorías individuales?",
    answer:
      "Sí. Trabajamos en formato B2B in-company adaptado al contexto y casos de la empresa, y en mentorías 1-a-1 para PMs y referentes no técnicos.",
  },
  {
    question: "¿Se puede sumar un módulo de comunicación ejecutiva o inglés técnico?",
    answer:
      "Sí. Es articulable con módulos dictados junto a Lic. Jorgelina Vernuccio orientados a alinear negocio e ingeniería y defender iniciativas ante directorio o clientes.",
  },
];

export const TESTIMONIAL_MILICIC = {
  author: "Dra. Sonia Milicic",
  role: "Desarrolladora de bioaminoácidos · Zellart",
  subject: "Testimonio verificado sobre la labor de Lic. Jorgelina Vernuccio",
  websiteUrl: "https://zellart.org/",
  websiteDomain: "zellart.org",
  websiteShotSrc: "/images/cases/zellart-web.jpg",
  websiteShotAlt:
    "Captura real del sitio oficial zellart.org — Nutrición de precisión y Bio Aminoácidos",
  pullQuote:
    "Jorgelina fusiona ambas carreras —Licenciatura en Inglés y Tecnicatura en Psicología Social— lo que nos permitió desarrollar un chatbot productivo y profesional.",
  context:
    "Calibración del canal comercial y chatbot en Zellart (+20% de conversión en CRM) dirigida por Lic. Jorgelina Vernuccio — base metodológica que aplicamos en IDO Tech.",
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
