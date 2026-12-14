import type { Metadata } from "next";
import React from "react";
import { Check, Code2, Cpu, Database, Server } from "lucide-react";
import { DEV_SOFTWARE_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/servicios/desarrollo-software";

export const metadata: Metadata = {
  title:
    "Desarrollo Web SEO/GEO y Software a Medida en Rosario y Argentina | IDO Tech",
  description:
    "Creación desde cero de sitios web optimizados SEO/GEO e integraciones y software a medida en Rosario, Santa Fe y Argentina: Next.js, Node.js, TypeScript, Python, SQL, AWS, CRM, ERP y turneros.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Desarrollo Web SEO/GEO y Software a Medida en Rosario y Argentina | IDO Tech",
    description:
      "Activos digitales confiables, rápidos y escalables desde Rosario para conectar web, CRM, ERP y automatizaciones IA en toda Argentina y Latinoamérica.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios", url: "https://www.idotech.com.ar/servicios" },
    { name: "Desarrollo Web & Software", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://www.idotech.com.ar/#service-desarrollo",
      name: "Desarrollo Web SEO/GEO e Integraciones de Software a Medida",
      description:
        "Creación desde cero de sitios y landings con arquitectura SEO/GEO nativa e integraciones y software a medida entre web, CRM, ERP, turneros y APIs.",
    },
  ],
  faqs: DEV_SOFTWARE_FAQS,
});

const WEB_NATIVE_POINTS = [
  "Arquitectura multipágina prerenderizada (Next.js / SSG) lista para Google y motores generativos.",
  "Schema JSON-LD nativo, metas canónicas, sitemap dinámico y /llms.txt incluidos desde la base.",
  "Velocidad limpia, diseño accesible AA/AAA y trazabilidad completa en GA4, GTM y Ads.",
];

const SOFTWARE_CUSTOM_POINTS = [
  "APIs puente y webhooks entre tu sitio web, WhatsApp Cloud API, CRM, ERP y turneros.",
  "Servicios backend robustos con Node.js, TypeScript, NestJS, Python, SQL y AWS.",
  "Automatización de procesos operativos repetitivos que hoy consumen horas de tu equipo.",
];

const STACK_CHIPS = [
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Python",
  "SQL",
  "AWS",
  "APIs REST",
];

export default function DesarrolloSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: "Desarrollo Web & Software" },
        ]}
        kicker="Escalón 04 · Ingeniería a Medida"
        title="Desarrollo Web SEO/GEO &"
        accentTitle="Software e Integraciones a Medida"
        subtitle="Cuando necesitás construir desde cero o conectar web, CRM, ERP, turneros y APIs sin cuellos de botella ni deuda técnica."
        actions={[
          {
            label: "Consultar Desarrollo o Integración",
            href: "/contacto?servicio=desarrollo-software",
            dataService: "desarrollo-software",
          },
          {
            label: "¿Tu web admite mejoras? Ver Diagnóstico SEO",
            href: "/servicios/seo-geo",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-line bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-steel uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-steel"
                      aria-hidden="true"
                    />
                    <span>Frente A · Sitios y Landings desde cero</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Arquitectura Web con SEO/GEO nativo
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Diseñamos y programamos sitios comerciales pensados desde la
                    primera línea para posicionar, demostrar confianza técnica y
                    convertir tráfico en consultas.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-ink">
                    {WEB_NATIVE_POINTS.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-l-2 border-ido-steel bg-ido-mist/60 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                  <strong>Impacto en negocio:</strong> elimina frenos técnicos de
                  plantillas lentas para ganar visibilidad y captar más clientes.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-line bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Frente B · Integraciones &amp; Backend</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Software a medida entre Web, CRM, ERP &amp; APIs
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Conectamos tus sistemas existentes o desarrollamos módulos
                    internos para que la información comercial y operativa fluya
                    sin planillas manuales.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-ink">
                    {SOFTWARE_CUSTOM_POINTS.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-l-2 border-ido-steel bg-ido-mist/60 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                  <strong>Impacto en negocio:</strong> reduce errores de carga,
                  acelera la respuesta al cliente y mejora la rentabilidad
                  operativa.
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ido-line bg-ido-cream p-5">
              <div className="flex items-center gap-2.5">
                <Database className="h-5 w-5 text-ido-steel" aria-hidden="true" />
                <span className="text-sm font-semibold text-ido-ink">
                  Stack de ingeniería verificado:
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {STACK_CHIPS.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1 rounded-lg border border-ido-line-strong bg-white px-2.5 py-1 font-mono text-xs font-medium text-ido-steel"
                  >
                    <Cpu className="h-3 w-3" aria-hidden="true" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <EngineeringCasesSection
        id="casos-web"
        kicker="Proyectos en producción · Web, APIs & Bots"
        heading="Arquitectura real en tienda e-commerce, web comercial y bots de ventas"
        subtitle="Proyectos y trayectoria en producción liderados por Ing. Francisco Bondino: e-commerce integrado a ERP (Dos Soles), web técnica desde cero (ImpoAcuatiq) y optimización del agente omnicanal Sofía durante su etapa en IGA."
        surface="cream"
      />

      <FaqList
        items={DEV_SOFTWARE_FAQS}
        kicker="Preguntas sobre Desarrollo & Software"
        heading="Criterio de construcción e integraciones"
      />

      <CtaBanner
        title="¿Evaluamos si te conviene sanear o construir a medida?"
        description="Te ayudamos a elegir la arquitectura más rentable según tu etapa comercial y herramientas vigentes."
        primaryLabel="Consultar Desarrollo & Software"
        service="desarrollo-software"
      />
    </>
  );
}
