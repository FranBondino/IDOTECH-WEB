export interface CaseMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseGrowthBar {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  beforePct: number;
  afterPct: number;
  deltaLabel: string;
}

export interface CaseScreenshot {
  id: string;
  tabLabel: string;
  src: string;
  alt: string;
  livePath: string;
  caption: string;
}

export interface CaseLandingRow {
  path: string;
  metrics: string;
  role: string;
}

export interface CaseQueryItem {
  query: string;
  source: "Google Search Console" | "Búsqueda IA (GEO)";
  badge: string;
  note: string;
  verbatimExcerpt?: string;
  citedDomain?: string;
  gscMetrics?: {
    position: string;
    impressions: number;
    ctr: string;
  };
  screenshotSrc?: string;
  screenshotAlt?: string;
}

export interface CaseGscSnapshot {
  property: string;
  dateRange: string;
  impressions28d: string;
  clicks28d: string;
  avgPosition: string;
  sitemapsStatus: string;
}

export interface CaseFlowStage {
  step: string;
  title: string;
  channel: string;
  detail: string;
}

export interface EngineeringCase {
  id: "dossoles" | "impoacuatiq" | "iga-sofia";
  code: string;
  brand: string;
  domain: string;
  liveUrl: string;
  instagramUrl?: string;
  instagramHandle?: string;
  title: string;
  sectorLocation: string;
  lead: string;
  summary: string;
  metrics: CaseMetric[];
  growthTitle?: string;
  growthBars?: CaseGrowthBar[];
  growthFootnote?: string;
  gscSnapshot?: CaseGscSnapshot;
  screenshots: CaseScreenshot[];
  workBullets: string[];
  landings?: CaseLandingRow[];
  flowStages?: CaseFlowStage[];
  queries: CaseQueryItem[];
}

export const ENGINEERING_CASES: EngineeringCase[] = [
  {
    id: "dossoles",
    code: "CASO 01 · E-COMMERCE, SEO/GEO & VENTAS",
    brand: "Dos Soles",
    domain: "dossolespro.com.ar",
    liveUrl: "https://dossolespro.com.ar/",
    title: "Dos Soles — E-commerce B2C/B2B, Landings SEO/GEO & Integración ERP",
    sectorLocation:
      "Rosario, Santa Fe · Distribuidora Mayorista & Minorista Capilar/Barbería",
    lead: "Ing. Francisco Bondino · Dirección Técnica Web, SEO/GEO & Integraciones",
    summary:
      "Rediseño técnico de tienda e-commerce B2C/B2B integrada en tiempo real con ERP Gestión Center, creación de 8 landings SEO/GEO especializadas, feeds de productos para Google/OpenAI y limpieza anti-botnet.",
    metrics: [
      {
        value: "+332%",
        label: "Facturación web mensual (Oct -> Nov, GA4)",
        detail: "+480% en pedidos web en 30 días",
      },
      {
        value: "+238%",
        label: "Tráfico desde Asistentes de IA (GEO)",
        detail: "Nuevo canal de ventas: ~17% de las compras del mes",
      },
      {
        value: "+184%",
        label: "Sesiones orgánicas desde Google",
        detail: "+400% en compras orgánicas · pos. media 9.8",
      },
      {
        value: "7.723",
        label: "Impresiones en Google Search Console (28d)",
        detail: "Oct: 628 -> Nov: 7.113 (+1.033%) · 0 errores en sitemaps",
      },
    ],
    growthTitle: "Evolución mensual verificada · Oct vs. Nov 2026",
    growthBars: [
      {
        label: "Pedidos web totales (GA4)",
        beforeLabel: "Oct (base)",
        afterLabel: "Nov: +480%",
        beforePct: 17,
        afterPct: 100,
        deltaLabel: "+480%",
      },
      {
        label: "Compras desde Google Organic (GA4)",
        beforeLabel: "Oct (base)",
        afterLabel: "Nov: +400%",
        beforePct: 20,
        afterPct: 100,
        deltaLabel: "+400%",
      },
      {
        label: "Tráfico y ventas desde Asistentes de IA (GA4)",
        beforeLabel: "Oct (base)",
        afterLabel: "Nov: +238%",
        beforePct: 30,
        afterPct: 100,
        deltaLabel: "+238% · ~17% ventas",
      },
      {
        label: "Impresiones en Google (GSC)",
        beforeLabel: "Oct: 628",
        afterLabel: "Nov: 7.113",
        beforePct: 9,
        afterPct: 100,
        deltaLabel: "+1.033%",
      },
    ],
    growthFootnote:
      "Datos reales verificados en Google Analytics 4 y Google Search Console (Oct–Nov 2026).",
    gscSnapshot: {
      property: "dossolespro.com.ar",
      dateRange: "2026-11-04 a 2026-12-01 (28d · GSC API)",
      impressions28d: "7.723",
      clicks28d: "146",
      avgPosition: "9.8",
      sitemapsStatus: "4 sitemaps · 0 errores",
    },
    screenshots: [
      {
        id: "ds-store",
        tabLabel: "01 Tienda B2C/B2B",
        src: "/images/cases/dossoles-tienda.jpg",
        alt: "Captura real de la tienda online dossolespro.com.ar desarrollada con optimización SEO/GEO e integración ERP",
        livePath: "dossolespro.com.ar/",
        caption:
          "Storefront B2C/B2B con buscador inteligente tolerante a typos, armador de rutinas capilares y catálogo sincronizado con ERP.",
      },
      {
        id: "ds-mayorista",
        tabLabel: "02 Landing Mayorista",
        src: "/images/cases/dossoles-landing-mayorista.jpg",
        alt: "Captura real de la landing mayorista de peluquería en Rosario en dossolespro.com.ar",
        livePath: "dossolespro.com.ar/distribuidora-mayorista-peluqueria-rosario/",
        caption:
          "Landing B2B específica para peluquerías y salones de Rosario (Pos. 5.9 en GSC), con acreditación comercial y tarifa profesional protegida.",
      },
      {
        id: "ds-coleccion",
        tabLabel: "03 Landing Colección",
        src: "/images/cases/dossoles-landing-coleccion.jpg",
        alt: "Captura real de la landing SEO/GEO Shampoo sin sulfatos en dossolespro.com.ar",
        livePath: "dossolespro.com.ar/shampoo-sin-sulfatos/",
        caption:
          "Colección B2C con nodos Product + Offer en JSON-LD dentro de ItemList y 394 impresiones orgánicas en 28 días.",
      },
    ],
    workBullets: [
      "Tienda B2C/B2B con buscador inteligente tolerante a apóstrofes y errores de tipeo, armador de rutinas capilares (?problema=), recuperación automática de carritos abandonados y portal mayorista con tarifa profesional protegida sin filtrarse en Schema público.",
      "Sincronización bidireccional con ERP Gestión Center (actualización incremental de stock cada 10 minutos, listas de precios, alta B2B con CUIT y notas de pedido).",
      "Stack SEO/GEO en vivo: /llms.txt, /llms-full.txt, feed OpenAI Shopping (/openai-products.jsonl con 906 ítems), /google-merchant-feed.xml, IndexNow automático, Schema @graph sin duplicados y redirecciones 301 contra canibalización.",
      "Habilitación explícita de 12 crawlers de IA (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended) y escudo anti-botnet a nivel servidor para sostener medición real en GA4.",
    ],
    landings: [
      {
        path: "/distribuidora-mayorista-peluqueria-rosario/",
        metrics: "Pos. 5.9 · 130 impr · Indexada",
        role: "Landing B2B mayorista Rosario (salones, barberías y coloristas)",
      },
      {
        path: "/shampoo-sin-sulfatos/",
        metrics: "Pos. 7.8 · 394 impr · Indexada",
        role: "Colección B2C con Product + Offer en JSON-LD dentro de ItemList",
      },
      {
        path: "/black-friday/",
        metrics: "Pos. 6.3 · 75 impr · Indexada",
        role: "Landing promocional evergreen con motor automático de 3 fases",
      },
      {
        path: "/protocolos-tecnicos/",
        metrics: "Pos. 6.3 · 87 impr · Indexada",
        role: "Guías técnicas profesionales de autoridad E-E-A-T",
      },
      {
        path: "/insumos-barberia-rosario/",
        metrics: "Pos. 8.8 · 79 impr · Indexada",
        role: "Landing vertical para barbería profesional y herramientas en Rosario",
      },
      {
        path: "/metodo-curly-rosario/",
        metrics: "Pos. 8.1 · 51 impr · Indexada",
        role: "Colección especializada para rutina curly profesional",
      },
      {
        path: "/reconstruccion-post-decoloracion/",
        metrics: "Pos. 10.9 · 47 impr · Indexada",
        role: "Guía comercial y selección de activos post-decoloración",
      },
      {
        path: "/productos-luma-barberia/",
        metrics: "Pos. 14.4 · 14 impr · Indexada",
        role: "Landing vertical de línea de estilizado y barbería",
      },
    ],
    queries: [
      {
        query: "distribuidora mayorista productos peluqueria rosario loreal matrix",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · Recomendación principal",
        note: "Búsqueda sin marca en IA: cita a Dos Soles en primer lugar con dirección en Rosario, marcas oficiales y portal mayorista.",
        citedDomain: "dossolespro.com.ar",
        verbatimExcerpt:
          "1. Dos Soles (División Profesional & Mayorista) — Es una de las distribuidoras referentes en Rosario especializada en el canal profesional (peluquerías, coloristas y salones)[1]. Marcas principales: L'Oréal Professionnel, Matrix, Truss, Liss Expert, Wahl, BaBylissPRO y Viggo[1].",
      },
      {
        query: "insumos de barberia wahl viggo mayorista rosario",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · Destacado B2B",
        note: "Búsqueda sin marca de barbería mayorista: posiciona a dossolespro.com.ar por sobre competidores locales.",
        citedDomain: "dossolespro.com.ar",
        verbatimExcerpt:
          "Una de las opciones principales y referentes en la zona es Dos Soles (Distribuidora Oficial)... Comercializan máquinas cortadoras, patilleras, afeitadoras y accesorios originales de Wahl y Viggo, además de tijeras profesionales, navajas y líneas de styling masculino... Sitio web: dossolespro.com.ar[1].",
      },
      {
        query: "coloración acida para canas",
        source: "Google Search Console",
        badge: "Pos. 1.0 · 4 impr.",
        note: "Búsqueda informacional/comercial directa verificada en Search Console.",
        gscMetrics: { position: "1.0", impressions: 4, ctr: "25,0%" },
      },
      {
        query: "oxidante 3 vol",
        source: "Google Search Console",
        badge: "Pos. 1.0 · 1 impr.",
        note: "Búsqueda de producto técnico posicionada en primer lugar.",
        gscMetrics: { position: "1.0", impressions: 1, ctr: "100%" },
      },
      {
        query: "cual es el mejor rizador",
        source: "Google Search Console",
        badge: "Pos. 1.0 · 1 impr.",
        note: "Búsqueda informacional de herramienta profesional posicionada en puesto 1.",
        gscMetrics: { position: "1.0", impressions: 1, ctr: "100%" },
      },
      {
        query: "truss professional",
        source: "Google Search Console",
        badge: "Pos. 5.1 · 9 impr.",
        note: "Top 6 orgánico por línea profesional de marca.",
        gscMetrics: { position: "5.1", impressions: 9, ctr: "11,1%" },
      },
      {
        query: "natur color green",
        source: "Google Search Console",
        badge: "Pos. 5.4 · 23 impr.",
        note: "Posicionamiento en top 6 por búsqueda de coloración.",
        gscMetrics: { position: "5.4", impressions: 23, ctr: "4,4%" },
      },
      {
        query: "matrix professional",
        source: "Google Search Console",
        badge: "Pos. 6.5 · 15 impr.",
        note: "Captación orgánica directa de demanda por marca.",
        gscMetrics: { position: "6.5", impressions: 15, ctr: "6,7%" },
      },
      {
        query: "proveedores de peluqueria",
        source: "Google Search Console",
        badge: "Pos. 6.5 · 2 impr.",
        note: "Query B2B genérica de alta intención mayorista.",
        gscMetrics: { position: "6.5", impressions: 2, ctr: "50,0%" },
      },
      {
        query: "botox liss expert",
        source: "Google Search Console",
        badge: "Pos. 8.5 · 27 impr.",
        note: "Captación de demanda en tratamientos capilares profesionales.",
        gscMetrics: { position: "8.5", impressions: 27, ctr: "3,7%" },
      },
      {
        query: "shampoo post alisado",
        source: "Google Search Console",
        badge: "Pos. 9.8 · 26 impr.",
        note: "Búsqueda sin marca posicionada en primera página de Google.",
        gscMetrics: { position: "9.8", impressions: 26, ctr: "3,9%" },
      },
    ],
  },
  {
    id: "impoacuatiq",
    code: "CASO 02 · WEB DESDE CERO, SEO & GEO",
    brand: "ImpoAcuatiq",
    domain: "impoacuatiq.com.ar",
    liveUrl: "https://www.impoacuatiq.com.ar/",
    instagramUrl: "https://www.instagram.com/impoacuatiq/",
    instagramHandle: "@impoacuatiq",
    title:
      "ImpoAcuatiq — Web Comercial desde Cero, Calculadora Interactiva & SEO/GEO 100/100",
    sectorLocation:
      "Rosario, Santa Fe · Importador Oficial Exclusivo Ingeprex® (Argentina)",
    lead: "Ing. Francisco Bondino · Desarrollo Web, Arquitectura SEO/GEO & Herramientas",
    summary:
      "Desarrollo integral de la plataforma comercial en Argentina para revestimientos cementicios de cuarzo, con calculadora interactiva de insumos por m², muestrario visual de tonos y arquitectura SEO/GEO auditada al 100%.",
    metrics: [
      {
        value: "100 / 100",
        label: "Índice de Salud SEO & GEO",
        detail: "32/32 validaciones técnicas aprobadas",
      },
      {
        value: "Fuente [1]",
        label: "Citación en búsquedas IA sin marca",
        detail: "Referente para Súper Brite® e Ingeprex® en Argentina",
      },
      {
        value: "15 líneas",
        label: "Catálogo técnico en JSON-LD",
        detail: "ItemList + HowTo + FAQPage validados",
      },
      {
        value: "24/7",
        label: "Calculadora interactiva por m²",
        detail: "Cómputo automático de bolsas + derivación WhatsApp",
      },
    ],
    screenshots: [
      {
        id: "ia-hero",
        tabLabel: "01 Web Comercial",
        src: "/images/cases/impoacuatiq-web.jpg",
        alt: "Captura real de la portada comercial de www.impoacuatiq.com.ar con revestimiento continuo de cuarzo para piscinas",
        livePath: "impoacuatiq.com.ar/",
        caption:
          "Web diseñada y programada desde cero con identidad técnica editorial, beneficios medibles en portada y acceso directo a cómputo de obra.",
      },
      {
        id: "ia-calc",
        tabLabel: "02 Calculadora m²",
        src: "/images/cases/impoacuatiq-calculadora.jpg",
        alt: "Captura real de la calculadora interactiva de superficie e insumos de ImpoAcuatiq",
        livePath: "impoacuatiq.com.ar/#calculadora",
        caption:
          "Calculadora interactiva de superficie para estimar bolsas exactas de Súper Brite®, puente Súper Kote® y peso de flete según dimensiones.",
      },
      {
        id: "ia-cat",
        tabLabel: "03 Carta de Cuarzo",
        src: "/images/cases/impoacuatiq-catalogo.jpg",
        alt: "Captura real de la carta cromática oficial de 8 mezclas de cuarzo natural en impoacuatiq.com.ar",
        livePath: "impoacuatiq.com.ar/#carta-colores",
        caption:
          "Gama cromática interactiva de 8 mezclas de cuarzo natural (piscina llena y textura seca) conectada al catálogo técnico de 15 líneas Ingeprex®.",
      },
    ],
    workBullets: [
      "Diseño y programación web comercial desde cero con selector visual de tonos de cuarzo, calculadora interactiva de superficie e insumos por m² (Súper Brite® y Súper Kote®) y derivación directa a WhatsApp y red de aplicadores certificados.",
      "Grafo Schema.org JSON-LD completo: LocalBusiness, HomeAndConstructionBusiness y WholesaleStore con geocoordenadas en Rosario, ItemList de 15 líneas Ingeprex®, FAQPage técnico de 6 preguntas y HowTo constructivo en 3 fases sin picar.",
      "Publicación de /llms.txt y /llms-full.txt con fichas de producto, rendimientos técnicos por bolsa y cobertura federal, más robots.txt habilitado para Googlebot, Bingbot, GPTBot, Claude-Web y PerplexityBot.",
      "Auditoría técnica automatizada al 100/100 (16/16 metadata/OG/GEO/sitemap, 5/5 JSON-LD, 6/6 jerarquía semántica y alt 100%, 5/5 señales E-E-A-T) y cabeceras CSP de seguridad.",
    ],
    queries: [
      {
        query: "revestimiento continuo de cuarzo super brite piscinas argentina",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · Cita principal",
        note: "Respuesta generativa sin citar marca comercial: referencia a impoacuatiq.com.ar como fuente técnica primaria.",
        citedDomain: "impoacuatiq.com.ar",
        verbatimExcerpt:
          "El revestimiento continuo de cuarzo Súper Brite® (asociado en Argentina a sistemas de alta gama como Ingeprex® / ImpoAcuatiq) es un sistema monolítico cementicio de cuarzo expuesto[1]... Empresas como ImpoAcuatiq operan como importadores y distribuidores exclusivos[1], proveyendo bolsas de 25 kg, puentes de adherencia y asesoramiento técnico en todo el país[1].",
      },
      {
        query: "revestimiento de cuarzo para piscinas ingeprex argentina",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · Entidad oficial",
        note: "Reconoce a ImpoAcuatiq como importador y distribuidor oficial exclusivo en Argentina.",
        citedDomain: "impoacuatiq.com.ar",
        verbatimExcerpt:
          "En Argentina, el sistema de revestimiento de cuarzo para piscinas de Ingeprex es comercializado y representado a través de importadores y distribuidores oficiales en el país, como ImpoAcuatiq[1]... Colores habituales en el catálogo: Tahoe Blue, Cool Blue, Marlyn Blue, Súper Blue, Oyster Quartz, Playa, French Gray y Onix Blue[5].",
      },
      {
        query: "revestimiento de cuarzo para piscinas super brite argentina rosario",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · Cobertura Rosario",
        note: "Cita el sistema Súper Brite® + Súper Kote® (espesor 8–10 mm, 10–15 años sin repintar) y despachos mayoristas directos desde Rosario.",
        citedDomain: "impoacuatiq.com.ar",
        verbatimExcerpt:
          "En Argentina, marcas como Súper Brite® (junto con sus puentes de adherencia Súper Kote® de la tecnología Ingeprex®) operan a través de importadores y distribuidores oficiales que realizan despachos mayoristas directos desde Rosario hacia todo el país[1]. Espesor de 8 a 10 mm y vida útil estimada de 10 a 15 años sin repintar[1].",
      },
      {
        query: "revestimiento cuarzo piscinas sin picar 72 horas argentina",
        source: "Búsqueda IA (GEO)",
        badge: "Fuente [1] · HowTo / llms.txt",
        note: "Extrae el esquema constructivo de puente de adherencia Súper Kote® + Súper Brite® directamente de la estructura GEO.",
        citedDomain: "impoacuatiq.com.ar",
        verbatimExcerpt:
          "Permite renovar piletas viejas de hormigón pintadas o con venecitas sin necesidad de picar el soporte existente[1], reduciendo los tiempos de obra a ventanas de aproximadamente 72 horas desde el inicio hasta el llenado[1]: 1. Preparación · 2. Puente de adherencia · 3. Colocación del cuarzo[1].",
      },
    ],
  },
  {
    id: "iga-sofia",
    code: "TRAYECTORIA PREVIA · BOT DE VENTAS IA · WHATSAPP + INSTAGRAM",
    brand: "IGA Red Internacional · Bot Sofía",
    domain: "iga-la.com",
    liveUrl: "https://iga-la.com/",
    title: "IGA Red Internacional — Bot de Ventas Sofía (WhatsApp + Instagram)",
    sectorLocation:
      "Rosario y Múltiples Filiales LATAM · Red Internacional de Gastronomía",
    lead: "Ing. Francisco Bondino · Optimización del agente durante su etapa en IGA",
    summary:
      "Durante su etapa en IGA Red Internacional, Ing. Francisco Bondino lideró la optimización integral de Sofía, el agente comercial conectado en simultáneo a WhatsApp e Instagram, logrando que pase de cerrar 9 matrículas a un promedio de ~33 en la sede de Rosario con el flujo completo de punta a punta —averiguación de cupo, cobro, matriculación del alumno y envío del contrato para firma digital— operativo en múltiples filiales.",
    metrics: [
      {
        value: "9 -> ~33",
        label: "Matrículas cerradas promedio (Sede Rosario)",
        detail: "Optimización del agente: ~3,6x más inscripciones cerradas",
      },
      {
        value: "WA + IG",
        label: "Omnicanalidad comercial 24/7",
        detail: "Conectado a WhatsApp e Instagram en producción",
      },
      {
        value: "5 etapas",
        label: "Cierre completo de punta a punta",
        detail: "Cupo -> Cobro -> Matriculación -> Firma digital",
      },
      {
        value: "Multi-filial",
        label: "Escalado regional en IGA",
        detail: "Implementado en múltiples sedes y filiales",
      },
    ],
    growthTitle: "Impacto comercial verificado · Sede Rosario & Omnicanalidad",
    growthBars: [
      {
        label: "Matrículas cerradas (Sede Rosario)",
        beforeLabel: "Previo: 9",
        afterLabel: "Optimiz.: ~33",
        beforePct: 27,
        afterPct: 100,
        deltaLabel: "~3,6x promedio",
      },
      {
        label: "Cobertura de canales comerciales",
        beforeLabel: "Sede",
        afterLabel: "WA + IG",
        beforePct: 33,
        afterPct: 100,
        deltaLabel: "24/7 end-to-end",
      },
    ],
    growthFootnote:
      "Trabajo realizado por Ing. Francisco Bondino durante su etapa en IGA Red Internacional — experiencia que hoy aplicamos en automatizaciones B2B de IDO Tech.",
    screenshots: [
      {
        id: "iga-home",
        tabLabel: "02 Sitio IGA (iga-la.com)",
        src: "/images/cases/iga-web.jpg",
        alt: "Captura real de la plataforma oficial de IGA Red Internacional (iga-la.com)",
        livePath: "iga-la.com/",
        caption:
          "Plataforma oficial de IGA Red Internacional (iga-la.com), cuyo desarrollo web también fue finalizado por Ing. Francisco Bondino durante su etapa en la empresa y donde Sofía atiende consultas de WhatsApp e Instagram.",
      },
    ],
    workBullets: [
      "Optimización del agente comercial Sofía —conectado en simultáneo a WhatsApp e Instagram— para mejorar la conversión y llevarlo de 9 a un promedio de ~33 matrículas cerradas en la sede de Rosario.",
      "Integración en vivo con la base y reglas de cada filial para verificar cupos disponibles, comisiones y horarios antes de iniciar la inscripción.",
      "Cierre transaccional completo dentro de la conversación: cobro en línea de la matrícula, validación del pago y alta automática del alumno en el sistema de gestión.",
      "Generación y envío automático del contrato académico listo para firma digital, eliminando pasos manuales entre captación e inscripción en múltiples filiales.",
    ],
    flowStages: [
      {
        step: "01",
        title: "Consulta omnicanal",
        channel: "WhatsApp + Instagram",
        detail:
          "Responde 24/7 por WhatsApp e Instagram DM, detecta la filial cercana y asesora sobre carreras y modalidades.",
      },
      {
        step: "02",
        title: "Averiguación de cupo",
        channel: "Disponibilidad por filial",
        detail:
          "Consulta vacantes, turnos y comisiones en tiempo real según la sede elegida por el aspirante.",
      },
      {
        step: "03",
        title: "Cobro en línea",
        channel: "Pasarela integrada",
        detail:
          "Envía el link de pago de la matrícula y confirma automáticamente la acreditación sin fricción manual.",
      },
      {
        step: "04",
        title: "Matriculación del alumno",
        channel: "Alta automática en sistema",
        detail:
          "Registra los datos del estudiante y concreta la matriculación directa dentro del flujo institucional.",
      },
      {
        step: "05",
        title: "Contrato para firma digital",
        channel: "Cierre legal automático",
        detail:
          "Dispara el contrato académico personalizado para firma digital y concluye la inscripción.",
      },
    ],
    queries: [],
  },
];
