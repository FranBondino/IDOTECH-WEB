import type { Metadata } from "next";
import React from "react";
import { ArrowRight, CheckCircle2, Layers3 } from "lucide-react";
import Link from "next/link";
import { ESP_CORPORATE_SERVICE, SERVICES_BENTO } from "@/data/site-content";
import { buildServicesHubSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { ServicesBentoSection } from "@/components/ServicesBentoSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/servicios";

export const metadata: Metadata = {
  title:
    "Servicios B2B en Rosario y Argentina — SEO Google, GEO en IA, WhatsApp IA & Software | IDO Tech",
  description:
    "Servicios B2B desde Rosario, Santa Fe: Diagnóstico con evidencia en menos de una semana, Posicionamiento SEO en Google y GEO en IA, Automatizaciones WhatsApp 24/7, Desarrollo Web & Software a medida, Comunicación, Liderazgo, Inglés Corporativo y Formación IT & IA.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Servicios B2B orientados a visibilidad, clientes y rentabilidad | IDO Tech",
    description:
      "Soluciones concretas para ganar visibilidad en Google e IA, confiabilidad operativa, ventas y rentabilidad sin migraciones innecesarias.",
    url: PAGE_URL,
  },
};

const SERVICE_SCHEMA_IDS: Record<string, string> = {
  diagnostico: "https://www.idotech.com.ar/#service-diagnostico",
  "seo-geo": "https://www.idotech.com.ar/#service-seo-geo",
  automatizacion: "https://www.idotech.com.ar/#service-automatizacion",
  "desarrollo-software": "https://www.idotech.com.ar/#service-desarrollo",
  "ingles-esp-equipos": "https://www.idotech.com.ar/#service-ingles-esp",
};

const SCHEMA = buildServicesHubSchema(
  [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios", url: PAGE_URL },
  ],
  [
    ...SERVICES_BENTO.map((s) => ({
      id: SERVICE_SCHEMA_IDS[s.key] ?? `https://www.idotech.com.ar/#service-${s.key}`,
      name: s.title,
      url: `https://www.idotech.com.ar${s.href}`,
      description: s.summary,
    })),
    {
      id: "https://www.idotech.com.ar/#service-ingles-esp",
      name: ESP_CORPORATE_SERVICE.title,
      url: `https://www.idotech.com.ar${ESP_CORPORATE_SERVICE.href}`,
      description: ESP_CORPORATE_SERVICE.subtitle,
    },
  ]
);

const METHODOLOGY_STEPS = [
  {
    step: "Paso 01 · Menos de una semana",
    title: "Diagnóstico con evidencia verificable",
    desc: "Auditamos indexación, píxeles (GA4, GTM, Ads, LinkedIn) y presencia real en Google, ChatGPT, Gemini y Perplexity antes de cotizar desarrollo.",
  },
  {
    step: "Paso 02 · Viabilidad real",
    title: "Optimización SEO + GEO (o migración solo si hace falta)",
    desc: "Ordenamos HTML, JSON-LD, arquitectura semántica y analítica sobre tu plataforma web vigente cuando permite acceso técnico, o planificamos desarrollo nuevo si es cerrada.",
  },
  {
    step: "Paso 03 · Expansión 24/7",
    title: "Automatización, Software y Equipos Productivos",
    desc: "Escalamos con WhatsApp Cloud API + Whisper + CRM calibrados lingüísticamente, software a medida, Inglés ESP para mandos o Formación IT & IA.",
  },
];

export default function ServiciosHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios" },
        ]}
        kicker="Portafolio B2B · Modelo Land & Expand"
        title="Servicios que aumentan"
        accentTitle="visibilidad, confiabilidad, ventas y rentabilidad"
        subtitle="Empezamos por evidencia verificable en menos de una semana y optimizamos tu web actual siempre que sea técnicamente viable (o desarrollamos a medida si la plataforma lo impide)."
        actions={[
          {
            label: "Diagnóstico en menos de una semana",
            href: "/contacto?servicio=diagnostico",
            dataService: "diagnostico",
          },
          {
            label: "Conocer Formación IT & IA",
            href: "/formacion-it-ia",
            variant: "secondary",
          },
        ]}
      />

      <ServicesBentoSection showHeader={false} />

      <section className="border-b border-ido-line bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-steel uppercase">
                <span className="h-1.5 w-1.5 bg-ido-steel" aria-hidden="true" />
                <span>Secuencia de implementación</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink">
                Cómo trabajamos sin poner en riesgo tu operación
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-px border border-ido-line bg-ido-line md:grid-cols-3">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex h-full flex-col justify-between bg-white p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-ido-terracota-text uppercase">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-ido-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-ido-steel">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Cero promesas artificiales de ranking</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#C3D6D5] bg-ido-mist/65 p-5">
            <p className="text-sm font-medium text-ido-ink">
              ¿Buscás capacitación práctica para equipos de producto, PMs o
              mandos no técnicos?
            </p>
            <Link
              href="/formacion-it-ia"
              className="inline-flex items-center gap-2 rounded-lg bg-ido-steel px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ido-steel-hover"
            >
              <span>Ver vertical Formación IT &amp; IA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿No sabés por qué escalón empezar?"
        description="En menos de una semana auditamos tus canales actuales y te entregamos una hoja de ruta concreta antes de comprometer presupuesto en desarrollo o campañas."
        primaryLabel="Pedir Diagnóstico Escalón 01"
        service="diagnostico"
      />
    </>
  );
}
