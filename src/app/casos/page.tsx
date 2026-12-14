import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Globe2 } from "lucide-react";
import { ENGINEERING_CASES } from "@/data/cases-content";
import {
  ORGANIZATION_NODE,
  ORGANIZATION_REF,
  buildBreadcrumbSchema,
} from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/casos";

export const metadata: Metadata = {
  title:
    "Casos Reales SEO, GEO, E-commerce y Automatización WhatsApp IA en Rosario y Argentina | IDO Tech",
  description:
    "Casos reales verificados en Google Analytics 4, Search Console y motores de IA (ChatGPT/Perplexity/Gemini): Dos Soles (+332% facturación web), ImpoAcuatiq (SEO/GEO 100/100), Bot Sofía en IGA (9 a ~33 matrículas) y Zellart (+20% CRM).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Casos Verificados en Producción — SEO, GEO & Bots WhatsApp IA | IDO Tech",
    description:
      "Resultados reales medidos en GA4, GSC y búsquedas sin marca en asistentes de IA desde Rosario, Santa Fe hacia toda Argentina.",
    url: PAGE_URL,
  },
};

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION_NODE,
    buildBreadcrumbSchema([
      { name: "Inicio", url: "https://www.idotech.com.ar" },
      { name: "Casos Verificados", url: PAGE_URL },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#collection`,
      name: "Casos de Éxito y Trayectoria Verificada — IDO Tech",
      url: PAGE_URL,
      about: ORGANIZATION_REF,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Dos Soles — E-commerce B2C/B2B, Landings SEO/GEO & Integración ERP",
            url: "https://www.idotech.com.ar/casos/dos-soles",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "ImpoAcuatiq — Web Comercial desde Cero, Calculadora m² & SEO/GEO 100/100",
            url: "https://www.idotech.com.ar/casos/impoacuatiq",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "IGA Red Internacional — Optimización Bot de Ventas Sofía (WhatsApp + Instagram)",
            url: "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia#caso-iga-sofia",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Zellart — Comunicación Estratégica y Calibración CRM/Chatbot",
            url: "https://www.idotech.com.ar/casos#caso-zellart",
          },
        ],
      },
    },
  ],
};

const CASE_ROUTES: Record<string, string> = {
  dossoles: "/casos/dos-soles",
  impoacuatiq: "/casos/impoacuatiq",
  "iga-sofia": "/servicios/automatizacion-whatsapp-ia#caso-iga-sofia",
};

const ZELLART_HIGHLIGHTS = [
  "Comunicación efectiva en salud",
  "Chatbot productivo y profesional",
  "+20% conversión comercial medible en CRM",
];

export default function CasosHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Casos Reales" },
        ]}
        kicker="Evidencia verificable en producción · Rosario & Argentina"
        title="Casos reales en Google, Motores de IA"
        accentTitle="y Automatización Comercial"
        subtitle="Métricas reales auditadas en Google Analytics 4, Google Search Console y citaciones sin marca en motores generativos, junto con trayectoria previa comprobable de ambos socios fundadores."
        actions={[
          {
            label: "Diagnóstico en menos de una semana",
            href: "/contacto?servicio=diagnostico",
            dataService: "diagnostico",
          },
          {
            label: "Probar Demo WhatsApp IA",
            href: "/demo-whatsapp",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-ink/12 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {ENGINEERING_CASES.map((item, idx) => {
              const detailHref = CASE_ROUTES[item.id] ?? "/servicios/seo-geo";
              const isDedicated =
                item.id === "dossoles" || item.id === "impoacuatiq";

              return (
                <Reveal key={item.id} delay={0.05 * idx}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-ido-ink/15 bg-ido-cream/35 p-6 shadow-ido-xs">
                    <div>
                      <div className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                        {item.code}
                      </div>
                      <h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ido-ink">
                        {item.brand}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-ido-steel">
                        {item.sectorLocation}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ido-slate">
                        {item.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {item.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg border border-ido-ink/10 bg-white p-3"
                          >
                            <div className="font-display text-lg font-bold text-ido-steel">
                              {m.value}
                            </div>
                            <div className="mt-0.5 text-[11px] font-semibold text-ido-ink">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ido-ink/10 pt-4">
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                      >
                        <span>
                          {isDedicated
                            ? "Leer dossier técnico completo"
                            : "Ver flujo completo Sofía"}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ido-slate transition-colors hover:text-ido-ink"
                      >
                        <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.domain}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15}>
            <div
              id="caso-zellart"
              className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-ido-ink/12 bg-ido-mist/45 p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  Trayectoria previa · Dirección Lingüística &amp; CRM
                </div>
                <h2 className="mt-1.5 font-display text-xl font-semibold text-ido-ink">
                  Zellart — +20% de conversión comercial con calibración
                  conversacional
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  Comunicación estratégica en salud y regulación lingüística en
                  CRM y chatbot liderada por Lic. Jorgelina Vernuccio en{" "}
                  <a
                    href="https://zellart.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-medium text-ido-steel hover:underline"
                  >
                    zellart.org
                  </a>
                  , logrando +20% de conversión comercial medible en CRM.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 text-xs font-semibold text-ido-steel">
                {ZELLART_HIGHLIGHTS.map((h) => (
                  <div key={h} className="inline-flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-ido-terracota-text"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="¿Querés construir un caso medible en tu propio negocio?"
        description="Empezamos por un Diagnóstico Digital en menos de una semana para auditar indexación, IA, píxeles y oportunidades reales de conversación en WhatsApp."
        primaryLabel="Solicitar Diagnóstico (< 1 semana)"
        service="diagnostico"
      />
    </>
  );
}
