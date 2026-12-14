import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  Sparkles,
} from "lucide-react";
import { ENGINEERING_CASES } from "@/data/cases-content";
import { buildCaseStudyPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";

const CASE = ENGINEERING_CASES.find((c) => c.id === "impoacuatiq")!;
const PAGE_URL = "https://www.idotech.com.ar/casos/impoacuatiq";

export const metadata: Metadata = {
  title:
    "Caso ImpoAcuatiq — Web desde Cero, Calculadora m² y SEO/GEO 100/100 en Rosario | IDO Tech",
  description:
    "Caso técnico en Rosario, Santa Fe: web comercial desde cero para el importador oficial Ingeprex® en Argentina, calculadora interactiva de bolsas por m², Schema JSON-LD/HowTo/llms.txt 100/100 y citación Fuente [1] en búsquedas IA sin marca.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Caso ImpoAcuatiq: Web Comercial desde Cero y SEO/GEO 100/100 | IDO Tech",
    description:
      "32/32 validaciones técnicas aprobadas, calculadora de insumos por m² y citación primaria en IA para revestimientos cementicios de cuarzo en Argentina.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildCaseStudyPageSchema({
  pageUrl: PAGE_URL,
  headline: CASE.title,
  description: CASE.summary,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Casos Reales", url: "https://www.idotech.com.ar/casos" },
    { name: "Caso ImpoAcuatiq", url: PAGE_URL },
  ],
  aboutName: CASE.brand,
  aboutUrl: CASE.liveUrl,
});

export default function CasoImpoAcuatiqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Casos Reales", href: "/casos" },
          { label: "ImpoAcuatiq (Rosario)" },
        ]}
        kicker={CASE.code}
        title="ImpoAcuatiq — Web Comercial desde Cero"
        accentTitle="& Arquitectura SEO/GEO 100/100"
        subtitle={CASE.summary}
        actions={[
          {
            label: "Consultar Web + SEO/GEO desde Cero",
            href: "/contacto?servicio=desarrollo-software",
            dataService: "desarrollo-software",
          },
          {
            label: "Ver Guía SEO & GEO en Argentina",
            href: "/guias/posicionamiento-geo-ia-rosario-argentina",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-ink/12 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-6">
            <div>
              <div className="text-xs font-semibold text-ido-steel">
                {CASE.sectorLocation}
              </div>
              <div className="mt-1 text-xs text-ido-slate">{CASE.lead}</div>
            </div>
            <a
              href={CASE.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-ido-ink/15 bg-ido-cream/50 px-4 py-2 font-mono text-xs font-semibold text-ido-ink transition-colors hover:border-ido-steel hover:text-ido-steel"
            >
              <Globe2 className="h-4 w-4 text-ido-steel" aria-hidden="true" />
              <span>Visitar {CASE.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CASE.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-ido-ink/12 bg-ido-cream/40 p-5"
              >
                <div className="font-display text-3xl font-bold tracking-tight text-ido-steel">
                  {m.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-ido-ink">
                  {m.label}
                </div>
                <div className="mt-1 text-xs text-ido-slate">{m.detail}</div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                Ingeniería aplicada
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ido-ink">
                Grafo Schema.org, herramienta interactiva y /llms.txt
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ido-slate">
                {CASE.workBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-ido-steel"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
              {CASE.screenshots.map((s) => (
                <figure
                  key={s.id}
                  className="overflow-hidden rounded-xl border border-ido-ink/12 bg-white shadow-ido-xs"
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={600}
                    height={375}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                  <figcaption className="p-3.5 text-xs leading-snug text-ido-slate">
                    <div className="font-mono text-[10px] font-semibold text-ido-steel">
                      {s.livePath}
                    </div>
                    <p className="mt-1">{s.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ido-ink/12 bg-ido-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Citaciones sin marca verificadas en Motores de IA</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ido-ink">
            Fuente [1] en búsquedas técnicas sin mencionar la marca comercial
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CASE.queries.map((q) => (
              <article
                key={q.query}
                className="rounded-xl border border-ido-ink/12 bg-white p-6 shadow-ido-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-mono text-xs font-semibold text-ido-ink">
                    “{q.query}”
                  </h3>
                  <span className="rounded bg-ido-ink px-2 py-0.5 font-mono text-[10px] font-semibold text-ido-terracota-claro uppercase">
                    {q.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ido-slate">{q.note}</p>
                {q.verbatimExcerpt && (
                  <blockquote className="mt-3 border-l-2 border-ido-terracota bg-ido-cream/55 p-3 text-xs leading-relaxed text-ido-ink">
                    {q.verbatimExcerpt}
                  </blockquote>
                )}
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm font-semibold">
            <Link
              href="/casos/dos-soles"
              className="inline-flex items-center gap-1.5 text-ido-slate hover:text-ido-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ver Caso Dos Soles</span>
            </Link>
            <Link
              href="/casos"
              className="inline-flex items-center gap-1.5 text-ido-steel hover:text-ido-ink"
            >
              <span>Volver al hub de Casos Reales</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Necesitás una web comercial lista para Google e IA?"
        description="Evaluamos tu sitio vigente en menos de una semana o diseñamos tu plataforma desde cero con JSON-LD, llms.txt y herramientas interactivas."
        primaryLabel="Solicitar Diagnóstico (< 1 semana)"
        service="diagnostico"
      />
    </>
  );
}
