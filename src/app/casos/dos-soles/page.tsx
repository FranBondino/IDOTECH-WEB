import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Globe2,
  Sparkles,
} from "lucide-react";
import { ENGINEERING_CASES } from "@/data/cases-content";
import { buildCaseStudyPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const CASE = ENGINEERING_CASES.find((c) => c.id === "dossoles")!;
const PAGE_URL = "https://www.idotech.com.ar/casos/dos-soles";

export const metadata: Metadata = {
  title:
    "Caso Dos Soles — E-commerce, SEO/GEO (+332% facturación web y Fuente [1] IA) en Rosario | IDO Tech",
  description:
    "Caso técnico verificado en Google Analytics 4 y Google Search Console (Oct–Nov 2026): Dos Soles en Rosario pasó a +332% facturación web, +480% pedidos, +1.033% impresiones en GSC y citación Fuente [1] en IA sin marca.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Caso Dos Soles: +332% facturación web, 7.113 impresiones GSC y Fuente [1] en IA | IDO Tech",
    description:
      "Rediseño e-commerce B2C/B2B conectado a ERP Gestión Center, 8 landings SEO/GEO, llms.txt y feed de 906 productos en Rosario.",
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
    { name: "Caso Dos Soles", url: PAGE_URL },
  ],
  aboutName: CASE.brand,
  aboutUrl: CASE.liveUrl,
});

export default function CasoDosSolesPage() {
  const aiQueries = CASE.queries.filter((q) => q.source === "Búsqueda IA (GEO)");
  const gscQueries = CASE.queries.filter(
    (q) => q.source === "Google Search Console"
  );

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
          { label: "Dos Soles (Rosario)" },
        ]}
        kicker={CASE.code}
        title="Dos Soles — E-commerce, SEO/GEO"
        accentTitle="y crecimiento medido en GA4 & GSC"
        subtitle={CASE.summary}
        actions={[
          {
            label: "Solicitar Diagnóstico SEO & GEO",
            href: "/contacto?servicio=seo-geo",
            dataService: "seo-geo",
          },
          {
            label: "Ver metodología SEO + GEO",
            href: "/servicios/seo-geo",
            variant: "secondary",
          },
        ]}
      />

      {/* Métricas y contexto */}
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

          {/* Evolución Oct vs Nov + Snapshot GSC */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <Reveal className="rounded-2xl border border-ido-ink/12 bg-ido-ink p-6 text-white lg:col-span-7 sm:p-8">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                <span>{CASE.growthTitle}</span>
              </div>
              <div className="mt-6 space-y-5">
                {CASE.growthBars?.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium text-white">{bar.label}</span>
                      <span className="font-mono font-semibold text-ido-terracota-claro">
                        {bar.beforeLabel} → {bar.afterLabel} ({bar.deltaLabel})
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-ido-terracota"
                        style={{ width: `${bar.afterPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-[11px] text-ido-bruma/80">
                {CASE.growthFootnote}
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col justify-between rounded-2xl border border-ido-ink/12 bg-ido-cream/55 p-6 lg:col-span-5 sm:p-8"
            >
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  Google Search Console · API Oficial
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-ido-ink">
                  Resumen de rendimiento orgánico (28 días)
                </h2>
                {CASE.gscSnapshot && (
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex justify-between border-b border-ido-ink/10 pb-2">
                      <dt className="text-ido-slate">Propiedad</dt>
                      <dd className="font-mono font-semibold text-ido-ink">
                        {CASE.gscSnapshot.property}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-ido-ink/10 pb-2">
                      <dt className="text-ido-slate">Ventana</dt>
                      <dd className="font-mono text-xs text-ido-ink">
                        {CASE.gscSnapshot.dateRange}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-ido-ink/10 pb-2">
                      <dt className="text-ido-slate">Impresiones 28d</dt>
                      <dd className="font-mono font-bold text-ido-steel">
                        {CASE.gscSnapshot.impressions28d}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-ido-ink/10 pb-2">
                      <dt className="text-ido-slate">Clics 28d</dt>
                      <dd className="font-mono font-bold text-ido-steel">
                        {CASE.gscSnapshot.clicks28d}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-ido-ink/10 pb-2">
                      <dt className="text-ido-slate">Posición media</dt>
                      <dd className="font-mono font-bold text-ido-ink">
                        {CASE.gscSnapshot.avgPosition}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ido-slate">Sitemaps</dt>
                      <dd className="font-mono text-xs font-semibold text-ido-steel">
                        {CASE.gscSnapshot.sitemapsStatus}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
              <p className="mt-5 text-xs text-ido-slate">
                Todos los indicadores provienen de datos verificados en producción.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capturas reales + Trabajo técnico */}
      <section className="border-b border-ido-ink/12 bg-ido-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                Implementación técnica
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ido-ink">
                Arquitectura E-commerce, ERP y stack SEO/GEO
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

          {/* 8 Landings */}
          {CASE.landings && (
            <div className="mt-12 rounded-2xl border border-ido-ink/12 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-ido-ink">
                8 Landings SEO &amp; GEO indexadas (GSC)
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-ido-ink/15 font-mono text-[11px] uppercase text-ido-slate">
                      <th className="py-2.5 pr-4">Ruta publicada</th>
                      <th className="py-2.5 pr-4">Métricas verificadas</th>
                      <th className="py-2.5">Rol comercial</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ido-ink/10">
                    {CASE.landings.map((l) => (
                      <tr key={l.path}>
                        <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-ido-steel">
                          {l.path}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-xs text-ido-terracota-text">
                          {l.metrics}
                        </td>
                        <td className="py-2.5 text-xs text-ido-slate">
                          {l.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Citaciones IA + Queries GSC */}
      <section className="border-b border-ido-ink/12 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Citaciones verificadas en IA sin marca (GEO)</span>
              </h2>
              {aiQueries.map((q) => (
                <article
                  key={q.query}
                  className="rounded-xl border border-ido-ink/12 bg-ido-cream/55 p-5"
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
                    <blockquote className="mt-3 border-l-2 border-ido-terracota bg-white p-3 text-xs leading-relaxed text-ido-ink">
                      {q.verbatimExcerpt}
                    </blockquote>
                  )}
                </article>
              ))}
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                Queries reales verificadas en Google Search Console
              </h2>
              <div className="mt-4 divide-y divide-ido-ink/10 rounded-xl border border-ido-ink/12 bg-white px-5">
                {gscQueries.map((q) => (
                  <div
                    key={q.query}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold text-ido-ink">
                        “{q.query}”
                      </div>
                      <div className="text-[11px] text-ido-slate">{q.note}</div>
                    </div>
                    <span className="rounded bg-ido-mist px-2.5 py-1 font-mono text-[11px] font-semibold text-ido-steel">
                      {q.badge}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
                <Link
                  href="/casos"
                  className="inline-flex items-center gap-1.5 text-ido-slate hover:text-ido-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Todos los casos</span>
                </Link>
                <Link
                  href="/casos/impoacuatiq"
                  className="inline-flex items-center gap-1.5 text-ido-steel hover:text-ido-ink"
                >
                  <span>Ver Caso ImpoAcuatiq (100/100 GEO)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Querés replicar una arquitectura SEO/GEO con trazabilidad real?"
        description="Solicitá el Diagnóstico Digital en menos de una semana para auditar tu plataforma actual, píxeles GA4 y visibilidad en motores de IA."
        primaryLabel="Pedir Diagnóstico (< 1 semana)"
        service="diagnostico"
      />
    </>
  );
}
