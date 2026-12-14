import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Globe2, SearchCheck, ShieldAlert } from "lucide-react";
import { SEO_GEO_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { SeoGeoInspector } from "@/components/SeoGeoInspector";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/servicios/seo-geo";

export const metadata: Metadata = {
  title:
    "Agencia SEO y GEO en Rosario y Argentina — Posicionamiento Google e IA | IDO Tech",
  description:
    "Agencia SEO y GEO en Rosario, Santa Fe, Argentina y LATAM. Auditoría técnica en menos de una semana, Schema JSON-LD y optimización real para Google, ChatGPT, Gemini y Perplexity sin migraciones innecesarias.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Agencia SEO y GEO en Rosario y Argentina — Posicionamiento Google e IA | IDO Tech",
    description:
      "Aparecé con claridad en Google, ChatGPT, Gemini y Perplexity optimizando tu web actual en Rosario, Argentina o desarrollando a medida solo si hace falta.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios", url: "https://www.idotech.com.ar/servicios" },
    { name: "Diagnóstico & SEO + GEO", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://www.idotech.com.ar/#service-diagnostico",
      name: "Diagnóstico Digital SEO & GEO con Evidencia (en menos de una semana)",
      description:
        "Auditoría en vivo en menos de una semana sobre indexación, HTML, píxeles y visibilidad real en Google, ChatGPT, Gemini y Perplexity.",
    },
    {
      id: "https://www.idotech.com.ar/#service-seo-geo",
      name: "Posicionamiento SEO en Google y GEO en Motores de IA",
      description:
        "Saneamiento técnico, Schema JSON-LD, arquitectura semántica y analítica GA4/GTM priorizando tu plataforma vigente o evaluando migración cuando es técnicamente necesaria.",
    },
  ],
  faqs: SEO_GEO_FAQS,
});

const AUDIT_CHECKS = [
  "Rastreo técnico de HTML, encabezados H1/H2, canonicals, sitemaps y acceso real al código fuente.",
  "Verificación real de eventos en GA4, Google Tag Manager, Google Ads y LinkedIn Insight Tag.",
  "Pruebas documentadas en ChatGPT, Gemini y Perplexity para detectar omisiones o confusión con homónimos.",
  "Análisis de las búsquedas reales de tus clientes y claridad comercial de tu web en el primer contacto.",
];

const CORE_DELIVERABLES = [
  "Saneamiento directo sobre tu plataforma web vigente cuando permite edición técnica suficiente.",
  "Grafo JSON-LD validado (Organization, Service, Course, FAQPage) con identidad Rosario, Santa Fe, Argentina.",
  "Arquitectura semántica en español orientada a intención comercial y bloques citables E-E-A-T.",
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
        title="Diagnóstico en menos de una semana y"
        accentTitle="Posicionamiento SEO en Google & IA (GEO)"
        subtitle="Auditamos tu ecosistema real antes de proponer cambios y optimizamos Google + motores de IA (ChatGPT, Gemini, Perplexity) sobre tu web actual siempre que sea viable, o te recomendamos migrar solo si la plataforma lo impide."
        actions={[
          {
            label: "Diagnóstico en menos de una semana",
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
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-line-strong bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Escalón 01 · Entrada (&lt; 1 semana)</span>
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
                  presupuesto en menos de una semana para proteger tu rentabilidad antes de
                  tomar decisiones grandes.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-steel bg-ido-steel p-6 text-white">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-bruma uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Escalón 02 · SEO en Google &amp; GEO</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white">
                    Optimización sobre tu sitio (o migración justificada)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-cream/90">
                    Si tu sitio web actual permite editar estructura y código,
                    lo optimizamos directo ahí; si está en una plataforma
                    cerrada que frena el crecimiento, recién ahí evaluamos
                    desarrollar o migrar.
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

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-ido-warm-border bg-ido-warm-bg/80 p-4 text-xs leading-relaxed text-ido-ink sm:text-sm">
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

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ido-ink/12 bg-white px-5 py-4 text-sm shadow-ido-xs">
            <p className="text-ido-slate">
              <strong className="text-ido-ink">Recurso técnico abierto:</strong>{" "}
              revisá nuestra arquitectura paso a paso y el detalle completo de
              casos auditados en producción.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/guias/posicionamiento-geo-ia-rosario-argentina"
                className="inline-flex items-center gap-1.5 font-semibold text-ido-steel transition-colors hover:text-ido-ink"
              >
                <span>Guía SEO &amp; GEO en Rosario y Argentina</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/casos"
                className="inline-flex items-center gap-1.5 font-semibold text-ido-terracota-text transition-colors hover:text-ido-ink"
              >
                <span>Ver todos los casos reales</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EngineeringCasesSection
        id="casos-seo-geo"
        caseIds={["dossoles", "impoacuatiq"]}
        kicker="Evidencia en producción · SEO & GEO"
        heading="Resultados verificados en Google y motores de IA"
        subtitle="Dos implementaciones recientes en producción lideradas por Ing. Francisco Bondino con métricas auditadas en Google Analytics 4, Google Search Console y búsquedas en IA."
        surface="white"
      />

      <FaqList
        items={SEO_GEO_FAQS}
        kicker="Preguntas sobre SEO + GEO"
        heading="Dudas frecuentes antes de auditar tu sitio"
        surface="cream"
      />

      <CtaBanner
        title="¿Querés saber cómo te ven hoy Google y ChatGPT?"
        description="Solicitá el Diagnóstico Digital Escalón 01 (en menos de una semana) y recibí un informe priorizado por impacto comercial."
        primaryLabel="Pedir Diagnóstico (< 1 semana)"
        service="diagnostico"
      />
    </>
  );
}
