import type { FaqItem } from "./site-content";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const ORGANIZATION_REF = {
  "@id": "https://www.idotech.com.ar/#organization",
};

export const ORGANIZATION_NODE = {
  "@type": ["ProfessionalService", "LocalBusiness", "Organization"],
  "@id": "https://www.idotech.com.ar/#organization",
  name: "IDO Tech",
  legalName: "IDO Tech · Rosario, Santa Fe, Argentina",
  url: "https://www.idotech.com.ar",
  slogan: "Sistemas que posicionan. Lenguaje que convierte.",
  description:
    "IDO Tech (Ingeniería de Oportunidades): consultora B2B en Rosario, Santa Fe, Argentina especializada en posicionamiento SEO en Google y en IA (GEO), automatizaciones de WhatsApp con IA y audios, desarrollo web y software a medida, Formación IT & IA, Inglés con Fines Específicos (ESP) y dinámicas psicosociales de equipos.",
  email: "hola@idotech.com.ar",
  logo: "https://www.idotech.com.ar/icon-512x512.png",
  image: "https://www.idotech.com.ar/opengraph-image",
  telephone: "+54-9-341-559-6906",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+54-9-341-559-6906",
    email: "hola@idotech.com.ar",
    contactType: "sales",
    areaServed: ["AR", "419"],
    availableLanguage: ["es", "en"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rosario",
    addressRegion: "Santa Fe",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -32.9468,
    longitude: -60.6393,
  },
  areaServed: ["Rosario", "Santa Fe", "Argentina", "América Latina"],
  knowsLanguage: ["es", "en"],
  knowsAbout: [
    "SEO técnico",
    "Generative Engine Optimization (GEO)",
    "Posicionamiento en ChatGPT, Gemini y Perplexity",
    "WhatsApp Cloud API",
    "Automatización con IA y Whisper",
    "Desarrollo Web Next.js",
    "Calibración Lingüística Conversacional",
    "Formación IT e IA",
    "Inglés con Fines Específicos (ESP)",
  ],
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
    "https://www.instagram.com/ido_tech/",
    "https://www.linkedin.com/in/franciscobondino",
    "https://jorgelinavernuccio.com.ar",
    "https://www.instagram.com/jorgelina.vernuccio/",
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
        "@id": "https://www.idotech.com.ar/servicios#webpage",
        name: "Servicios B2B de IDO Tech — SEO, GEO, Automatización, Software y ESP",
        url: "https://www.idotech.com.ar/servicios",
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

export function buildServicePageSchema(params: {
  pageUrl: string;
  breadcrumbs: BreadcrumbItem[];
  services: Array<{ id: string; name: string; description: string }>;
  faqs: FaqItem[];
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
        areaServed: ["Rosario", "Santa Fe", "Argentina", "América Latina"],
      })),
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
        "@id": "https://www.idotech.com.ar/#course-formacion",
        name: params.courseName,
        url: params.pageUrl,
        description: params.courseDescription,
        provider: ORGANIZATION_REF,
        inLanguage: ["es"],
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
        "@id": "https://www.idotech.com.ar/nosotros#aboutpage",
        name: "Quiénes somos — IDO Tech · Rosario, Santa Fe, Argentina",
        url: "https://www.idotech.com.ar/nosotros",
        mainEntity: ORGANIZATION_REF,
      },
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
        "@id": "https://www.idotech.com.ar/contacto#contactpage",
        name: "Contacto Directo — IDO Tech · Rosario, Santa Fe, Argentina",
        url: "https://www.idotech.com.ar/contacto",
        mainEntity: ORGANIZATION_REF,
      },
    ],
  };
}

export function buildCaseStudyPageSchema(params: {
  pageUrl: string;
  headline: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  aboutUrl?: string;
  aboutName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(params.breadcrumbs),
      {
        "@type": "TechArticle",
        "@id": `${params.pageUrl}#article`,
        headline: params.headline,
        description: params.description,
        url: params.pageUrl,
        image: "https://www.idotech.com.ar/opengraph-image",
        inLanguage: "es-AR",
        datePublished: "2026-12-01",
        dateModified: "2026-12-14",
        author: {
          "@type": "Person",
          name: "Ing. Francisco Bondino",
          sameAs: "https://www.linkedin.com/in/franciscobondino",
        },
        publisher: ORGANIZATION_REF,
        ...(params.aboutName && params.aboutUrl
          ? {
              about: {
                "@type": "WebSite",
                name: params.aboutName,
                url: params.aboutUrl,
              },
            }
          : {}),
      },
    ],
  };
}

export function buildGuidePageSchema(params: {
  pageUrl: string;
  headline: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  faqs: FaqItem[];
  howToName?: string;
  howToSteps?: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_NODE,
      buildBreadcrumbSchema(params.breadcrumbs),
      {
        "@type": "TechArticle",
        "@id": `${params.pageUrl}#article`,
        headline: params.headline,
        description: params.description,
        url: params.pageUrl,
        image: "https://www.idotech.com.ar/opengraph-image",
        inLanguage: "es-AR",
        datePublished: "2026-12-14",
        dateModified: "2026-12-14",
        author: [
          {
            "@type": "Person",
            name: "Ing. Francisco Bondino",
            sameAs: "https://www.linkedin.com/in/franciscobondino",
          },
          {
            "@type": "Person",
            name: "Lic. Jorgelina Vernuccio",
            sameAs: "https://jorgelinavernuccio.com.ar",
          },
        ],
        publisher: ORGANIZATION_REF,
      },
      ...(params.howToName && params.howToSteps?.length
        ? [
            {
              "@type": "HowTo",
              "@id": `${params.pageUrl}#howto`,
              name: params.howToName,
              inLanguage: "es-AR",
              step: params.howToSteps.map((s, idx) => ({
                "@type": "HowToStep",
                position: idx + 1,
                name: s.name,
                text: s.text,
              })),
            },
          ]
        : []),
      buildFaqNode(params.pageUrl, params.faqs),
    ],
  };
}
