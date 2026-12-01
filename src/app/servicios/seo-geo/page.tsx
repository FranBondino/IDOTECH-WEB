import type { Metadata } from "next";
import React from "react";
import { Check, Globe2, SearchCheck, ShieldAlert } from "lucide-react";
import { SEO_GEO_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { SeoGeoInspector } from "@/components/SeoGeoInspector";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://idotech.ar/servicios/seo-geo";

export const metadata: Metadata = {
  title:
    "Diagnóstico Digital (3–5 días) & Posicionamiento SEO + GEO sin Migraciones | IDO Tech",
  description:
    "Auditoría técnica y de visibilidad en 3–5 días y posicionamiento SEO + GEO directo sobre Wix, WordPress o sitio propio en Rosario, Santa Fe, Argentina y LATAM. Cero migraciones traumáticas.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Diagnóstico Digital & SEO + GEO sin Migraciones | IDO Tech",
    description:
      "Aparecé con claridad en Google, ChatGPT, Gemini y Perplexity respetando tu LMS, turnero o ERP vigentes.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://idotech.ar/" },
    { name: "Servicios", url: "https://idotech.ar/servicios" },
    { name: "Diagnóstico & SEO + GEO", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://idotech.ar/#service-diagnostico",
      name: "Diagnóstico Digital SEO & GEO con Evidencia (3–5 días)",
      description:
        "Auditoría en vivo en 3–5 días sobre indexación, HTML, píxeles y visibilidad real en Google, ChatGPT, Gemini y Perplexity.",
    },
    {
      id: "https://idotech.ar/#service-seo-geo",
      name: "Posicionamiento SEO + GEO sin Migraciones",
      description:
        "Saneamiento técnico, Schema JSON-LD, arquitectura semántica ES/EN y analítica GA4/GTM directo sobre Wix, WordPress o sitio propio.",
    },
  ],
  faqs: SEO_GEO_FAQS,
});

const AUDIT_CHECKS = [
  "Rastreo técnico de HTML, encabezados H1/H2, canonicals, sitemaps y robots.txt.",
  "Verificación real de eventos en GA4, Google Tag Manager, Google Ads y LinkedIn Insight Tag.",
  "Pruebas documentadas en ChatGPT, Gemini y Perplexity para detectar omisiones o confusión con homónimos.",
  "Diagnóstico lingüístico del mensaje de portada y claridad comercial en el primer contacto.",
];

const CORE_DELIVERABLES = [
  "Saneamiento directo sobre Wix, WordPress o desarrollo propio sin interrumpir LMS, turneros ni ERP.",
  "Grafo JSON-LD validado (Organization, Service, Course, FAQPage) con identidad Rosario, Santa Fe, Argentina.",
  "Arquitectura semántica bilingüe ES/EN y bloques de respuesta citables con señales E-E-A-T.",
  "Medición limpia de clics a WhatsApp, formularios y conversiones calificadas.",
];

export default function SeoGeoPage() {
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
          { label: "Diagnóstico & SEO + GEO" },
        ]}
        kicker="Escalones 01 & 02 · Visibilidad y Confiabilidad"
        title="Diagnóstico (3–5 días) y"
        accentTitle="Core SEO + GEO sin Migraciones"
        subtitle="Auditamos tu ecosistema real antes de proponer desarrollo y saneamos Google + motores de IA (ChatGPT, Gemini, Perplexity) directo sobre tu web vigente."
        actions={[
          {
            label: "Solicitar Diagnóstico (3–5 días)",
            href: "/contacto?servicio=diagnostico",
            dataService: "diagnostico",
          },
          {
            label: "Consultar Core SEO + GEO",
            href: "/contacto?servicio=seo-geo",
            variant: "secondary",
            dataService: "seo-geo",
          },
        ]}
      />

      <section
        id="diagnostico"
        className="border-b border-ido-line bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-[3px] border border-ido-line-strong bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Escalón 01 · Entrada (3–5 días)</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Diagnóstico Digital con Evidencia
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Antes de invertir en rediseños o pauta, documentamos con
                    capturas reales qué frena tus consultas y cómo te leen los
                    buscadores y modelos de IA.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-ink">
                    {AUDIT_CHECKS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-l-2 border-ido-steel bg-ido-mist/60 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                  <strong>Impacto en negocio:</strong> revela fugas de clientes y
                  presupuesto en 3–5 días para proteger tu rentabilidad antes de
                  tomar decisiones grandes.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-[3px] border border-ido-steel bg-ido-steel p-6 text-white">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-bruma uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Escalón 02 · Core (Sin migraciones)</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white">
                    Core SEO + GEO sobre tu plataforma vigente
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-cream/90">
                    Si tu web actual en Wix, WordPress o código propio cumple su
                    función operativa, no la tiramos: la ordenamos técnica y
                    semánticamente para atraer más clientes calificados.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-white/95">
                    {CORE_DELIVERABLES.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-l-2 border-ido-terracota bg-black/20 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-cream">
                  <strong>Impacto en negocio:</strong> eleva visibilidad orgánica y
                  confiabilidad frente a compradores B2B sin frenar tu operación ni
                  asumir migraciones innecesarias.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-ido-line bg-ido-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SeoGeoInspector />
          </Reveal>

          <div className="mt-6 flex items-start gap-3 rounded-[3px] border border-ido-warm-border bg-ido-warm-bg/80 p-4 text-xs leading-relaxed text-ido-ink sm:text-sm">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-ido-terracota-text"
              aria-hidden="true"
            />
            <p>
              <strong>Criterio responsable:</strong> no prometemos primeros puestos
              en Google ni menciones garantizadas en un plazo fijo. Trabajamos
              con auditorías reproducibles, Schema válido y medición real de
              resultados.
            </p>
          </div>
        </div>
      </section>

      <FaqList
        items={SEO_GEO_FAQS}
        kicker="Preguntas sobre SEO + GEO"
        heading="Dudas frecuentes antes de auditar tu sitio"
      />

      <CtaBanner
        title="¿Querés saber cómo te ven hoy Google y ChatGPT?"
        description="Solicitá el Diagnóstico Digital Escalón 01 (3–5 días) y recibí un informe priorizado por impacto comercial."
        primaryLabel="Pedir Diagnóstico (3–5 días)"
        service="diagnostico"
      />
    </>
  );
}
