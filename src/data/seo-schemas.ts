import type { FaqItem } from "./site-content";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const ORGANIZATION_REF = {
  "@id": "https://idotech.ar/#organization",
};

export const ORGANIZATION_NODE = {
  "@type": ["ProfessionalService", "Organization"],
  "@id": "https://idotech.ar/#organization",
  name: "IDO Tech",
  legalName: "IDO Tech · Rosario, Santa Fe, Argentina",
  url: "https://idotech.ar",
  slogan: "Sistemas que posicionan. Lenguaje que convierte.",
  description:
    "IDO Tech (Ingeniería de Oportunidades): consultora B2B en Rosario, Santa Fe, Argentina que une ingeniería de software y lingüística aplicada para impulsar visibilidad, confiabilidad, ventas y rentabilidad mediante SEO/GEO sin migraciones, automatizaciones WhatsApp/CRM, desarrollo web y software a medida, Formación IT & IA, Inglés con Fines Específicos (ESP) y dinámicas psicosociales de equipos.",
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
};

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildFaqNode(pageUrl: string, faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServicesHubSchema(
  breadcrumbs: BreadcrumbItem[],
  services: Array<{ id: string; name: string; url: string; description: string }>
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(breadcrumbs),
      {
        "@type": "CollectionPage",
        "@id": "https://idotech.ar/servicios#webpage",
        name: "Servicios B2B de IDO Tech — SEO, GEO, Automatización, Software y ESP",
        url: "https://idotech.ar/servicios",
        about: ORGANIZATION_REF,
      },
      ...services.map((s) => ({
        "@type": "Service",
        "@id": s.id,
        name: s.name,
        url: s.url,
        description: s.description,
        provider: ORGANIZATION_REF,
      })),
    ],
  };
}

export const VIDEO_TESTIMONIAL_NODE = {
  "@type": "VideoObject",
  "@id": "https://idotech.ar/#video-testimonio-milicic",
  name: "Testimonio de la Dra. Sonia Milicic sobre Lic. Jorgelina Vernuccio — Comunicación y Chatbot Profesional",
  description:
    "La Dra. Sonia Milicic, desarrolladora de bioaminoácidos, destaca la labor de la Lic. Jorgelina Vernuccio uniendo Licenciatura en Inglés y Psicología Social para lograr comunicación efectiva y un chatbot productivo y profesional.",
  thumbnailUrl:
    "https://idotech.ar/media/testimonio-dra-sonia-milicic-poster.jpg",
  contentUrl: "https://idotech.ar/media/testimonio-dra-sonia-milicic.mp4",
  duration: "PT34S",
  inLanguage: "es-AR",
  uploadDate: "2026-12-01",
  publisher: ORGANIZATION_REF,
};

export function buildServicePageSchema(params: {
  pageUrl: string;
  breadcrumbs: BreadcrumbItem[];
  services: Array<{ id: string; name: string; description: string }>;
  faqs: FaqItem[];
  includeVideoTestimonial?: boolean;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(params.breadcrumbs),
      ...params.services.map((s) => ({
        "@type": "Service",
        "@id": s.id,
        name: s.name,
        url: params.pageUrl,
        description: s.description,
        provider: ORGANIZATION_REF,
        areaServed: ["Argentina", "América Latina"],
      })),
      ...(params.includeVideoTestimonial ? [VIDEO_TESTIMONIAL_NODE] : []),
      buildFaqNode(params.pageUrl, params.faqs),
    ],
  };
}

export function buildCoursePageSchema(params: {
  pageUrl: string;
  breadcrumbs: BreadcrumbItem[];
  courseName: string;
  courseDescription: string;
  faqs: FaqItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(params.breadcrumbs),
      {
        "@type": "Course",
        "@id": "https://idotech.ar/#course-formacion",
        name: params.courseName,
        url: params.pageUrl,
        description: params.courseDescription,
        provider: ORGANIZATION_REF,
        inLanguage: ["es", "en"],
      },
      buildFaqNode(params.pageUrl, params.faqs),
    ],
  };
}

export function buildAboutPageSchema(breadcrumbs: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(breadcrumbs),
      {
        "@type": "AboutPage",
        "@id": "https://idotech.ar/nosotros#aboutpage",
        name: "Quiénes somos — IDO Tech · Rosario, Santa Fe, Argentina",
        url: "https://idotech.ar/nosotros",
        mainEntity: ORGANIZATION_REF,
      },
      VIDEO_TESTIMONIAL_NODE,
    ],
  };
}

export function buildContactPageSchema(breadcrumbs: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(breadcrumbs),
      {
        "@type": "ContactPage",
        "@id": "https://idotech.ar/contacto#contactpage",
        name: "Contacto Directo — IDO Tech · Rosario, Santa Fe, Argentina",
        url: "https://idotech.ar/contacto",
        mainEntity: ORGANIZATION_REF,
      },
    ],
  };
}
