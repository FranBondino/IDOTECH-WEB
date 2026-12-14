import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Layers3, SearchCheck, ShieldAlert } from "lucide-react";
import { buildGuidePageSchema } from "@/data/seo-schemas";
import type { FaqItem } from "@/data/site-content";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";

const PAGE_URL =
  "https://www.idotech.com.ar/guias/posicionamiento-geo-ia-rosario-argentina";

export const metadata: Metadata = {
  title:
    "Guía SEO y GEO en Rosario y Argentina — Cómo posicionar en Google, ChatGPT, Gemini y Perplexity | IDO Tech",
  description:
    "Guía técnica B2B sobre posicionamiento orgánico en Google (SEO) y citación en motores de respuesta IA (GEO) para empresas en Rosario, Santa Fe y Argentina: Schema JSON-LD, llms.txt, crawlers IA, señales locales y casos verificados.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Cómo posicionar en Google e IA (GEO) desde Rosario y Argentina | IDO Tech",
    description:
      "Arquitectura verificable, Schema @graph, llms.txt y casos reales en producción sin promesas artificiales.",
    url: PAGE_URL,
  },
};

const GUIDE_FAQS: FaqItem[] = [
  {
    question: "¿Qué es exactamente el posicionamiento GEO frente al SEO tradicional?",
    answer:
      "El SEO técnico ordena indexación, canonicals, velocidad y arquitectura para rankear en Google; el GEO (Generative Engine Optimization) consolida entidades precisas con Schema JSON-LD, /llms.txt, datos regionales verificables y evidencia citable para que ChatGPT, Gemini y Perplexity recomienden tu negocio.",
  },
  {
    question: "¿Un sitio hecho en WordPress o Wix necesita migrarse para aplicar SEO y GEO?",
    answer:
      "No siempre. Primero realizamos un Diagnóstico Digital en menos de una semana para verificar si tu plataforma actual permite editar metadatos, encabezados, JSON-LD y analítica. Solo recomendamos migrar si la plataforma es cerrada e impide esos cambios.",
  },
  {
    question: "¿Por qué una web recién lanzada todavía no aparece en búsquedas sin marca en IA?",
    answer:
      "Los dominios nuevos se indexan rápido por nombre de marca, pero para búsquedas comerciales sin marca los motores buscan historial de rastreo, sitemaps en Google Search Console y Bing Webmaster Tools, señales locales y consenso de terceros (menciones, directorios, reseñas).",
  },
  {
    question: "¿Qué crawlers deben estar habilitados para aparecer en ChatGPT, Perplexity y Gemini?",
    answer:
      "Además de Googlebot y Bingbot (clave para ChatGPT Search), conviene habilitar explícitamente GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot y Google-Extended en robots.txt sin bloquear recursos críticos.",
  },
  {
    question: "¿Cuánto tarda la auditoría inicial con IDO Tech?",
    answer:
      "Menos de una semana. Entregamos evidencia en vivo de indexación, código fuente, píxeles (GA4, GTM, Ads) y pruebas documentadas en Google, ChatGPT, Gemini y Perplexity antes de cotizar desarrollos grandes.",
  },
];

const SCHEMA = buildGuidePageSchema({
  pageUrl: PAGE_URL,
  headline:
    "Posicionamiento SEO y GEO en Rosario y Argentina: cómo lograr visibilidad en Google, ChatGPT, Gemini y Perplexity",
  description:
    "Metodología técnica de IDO Tech basada en auditorías reales, Schema JSON-LD, llms.txt, señales locales y medición verificable en GA4 y Search Console.",
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios SEO & GEO", url: "https://www.idotech.com.ar/servicios/seo-geo" },
    { name: "Guía SEO & GEO Rosario y Argentina", url: PAGE_URL },
  ],
  howToName:
    "Cómo auditar y preparar una web B2B para Google e IA (GEO) en Argentina",
  howToSteps: [
    {
      name: "Auditar viabilidad técnica, indexación y analítica",
      text: "Verificar códigos HTTP, canonicals, sitemap.xml, robots.txt, acceso al código fuente de la plataforma vigente y medición en GA4/Search Console.",
    },
    {
      name: "Estructurar entidades, Schema JSON-LD y llms.txt",
      text: "Declarar LocalBusiness / Organization con ciudad (Rosario, Santa Fe, Argentina), Service, FAQPage y archivos /llms.txt y /llms-full.txt sin duplicados.",
    },
    {
      name: "Construir páginas de intención comercial, casos verificables y consenso",
      text: "Publicar landings claras por solución, documentar casos medibles con fuentes primarias y conectar Google Business Profile, Bing Webmaster Tools e IndexNow.",
    },
  ],
  faqs: GUIDE_FAQS,
});

const PILLARS = [
  {
    code: "01",
    title: "Rastreo limpio y habilitación explícita de bots",
    detail:
      "Canonicals consistentes, sitemap.xml actualizado y robots.txt permitiendo Googlebot, Bingbot, GPTBot, OAI-SearchBot, PerplexityBot y Google-Extended.",
  },
  {
    code: "02",
    title: "Schema JSON-LD @graph con entidad local verificable",
    detail:
      "Organization + LocalBusiness con dirección en Rosario, Santa Fe, Argentina, área de cobertura, servicios enlazados y FAQPage sin duplicación ni contradicciones.",
  },
  {
    code: "03",
    title: "Archivos /llms.txt y /llms-full.txt citables",
    detail:
      "Resúmenes técnicos estructurados en Markdown en la raíz del dominio para reducir ambigüedad y facilitar respuestas exactas sobre precios, alcance y casos.",
  },
  {
    code: "04",
    title: "Páginas específicas por intención comercial y evidencia",
    detail:
      "Landings enfocadas y dossiers de casos reales con datos en GA4 y Google Search Console — como Dos Soles (+332% facturación web) e ImpoAcuatiq (SEO/GEO 100/100).",
  },
  {
    code: "05",
    title: "Consenso fuera del sitio e indexación multi-motor",
    detail:
      "Verificación en Google Search Console y Bing Webmaster Tools (base de ChatGPT Search), IndexNow, Google Business Profile en Rosario y menciones externas reales.",
  },
];

export default function GuiaSeoGeoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "SEO & GEO", href: "/servicios/seo-geo" },
          { label: "Guía SEO y GEO en Argentina" },
        ]}
        kicker="Guía Técnica B2B · Rosario, Santa Fe, Argentina"
        title="Cómo posicionar en Google e IA (GEO)"
        accentTitle="sin migraciones innecesarias"
        subtitle="Qué evalúan Google, ChatGPT, Gemini y Perplexity cuando un comprador busca proveedores en Rosario o Argentina, y cómo preparamos tu web con evidencia medible."
        actions={[
          {
            label: "Solicitar Diagnóstico (< 1 semana)",
            href: "/contacto?servicio=diagnostico",
            dataService: "diagnostico",
          },
          {
            label: "Ver casos Dos Soles e ImpoAcuatiq",
            href: "/casos",
            variant: "secondary",
          },
        ]}
      />

      {/* Comparativa SEO vs GEO */}
      <section className="border-b border-ido-ink/12 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
              Arquitectura combinada
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-3xl">
              SEO tradicional vs. GEO en motores de IA
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ido-slate sm:text-base">
              El posicionamiento moderno no elige entre Google o la IA: ambos
              consumen HTML semántico limpio, autoridad verificable y datos
              estructurados consistentes.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-ido-ink/12 bg-ido-cream/35">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ido-ink/15 bg-white font-mono text-[11px] uppercase text-ido-steel">
                  <th className="px-5 py-3.5">Dimensión</th>
                  <th className="px-5 py-3.5">SEO (Google Search)</th>
                  <th className="px-5 py-3.5">GEO (ChatGPT, Gemini, Perplexity)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ido-ink/10 text-ido-slate">
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-ido-ink">Objetivo</td>
                  <td className="px-5 py-3.5">Aparecer en resultados orgánicos por intención comercial o informacional.</td>
                  <td className="px-5 py-3.5">Ser citado y recomendado como fuente confiable dentro de la respuesta generativa.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-ido-ink">Señales clave</td>
                  <td className="px-5 py-3.5">Titles geolocalizados, H1–H3 limpios, canonicals, sitemaps, velocidad y GSC.</td>
                  <td className="px-5 py-3.5">Entidad clara en JSON-LD, <code>/llms.txt</code>, tablas comparativas, citas verificables y Bing/IndexNow.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-ido-ink">Factor local</td>
                  <td className="px-5 py-3.5">Ciudad/provincia explícita + ficha Google Business Profile.</td>
                  <td className="px-5 py-3.5">Dirección, cobertura Rosario/Argentina y coherencia con directorios y terceros.</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-semibold text-ido-ink">Evidencia</td>
                  <td className="px-5 py-3.5">Impresiones, clics, posición media y compras orgánicas en GSC + GA4.</td>
                  <td className="px-5 py-3.5">Sesiones referidas desde asistentes IA (GA4) y pruebas reproducibles sin marca (Fuente [1]).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5 Pilares Técnicos */}
      <section className="border-b border-ido-ink/12 bg-ido-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
                <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Implementación técnica reproducible</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ido-ink sm:text-3xl">
                Los 5 pilares que auditamos e implementamos en producción
              </h2>
            </div>
            <Link
              href="/servicios/seo-geo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-steel hover:text-ido-ink"
            >
              <span>Ver servicio Escalones 01 &amp; 02</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <article
                key={p.code}
                className="rounded-xl border border-ido-ink/12 bg-white p-6 shadow-ido-xs"
              >
                <div className="font-mono text-xs font-bold text-ido-terracota-text">
                  PILAR {p.code}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ido-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  {p.detail}
                </p>
              </article>
            ))}

            <article className="flex flex-col justify-between rounded-xl border border-ido-ink/15 bg-ido-ink p-6 text-white">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ido-terracota-claro uppercase">
                  <SearchCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Evidencia real en vivo</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  Casos auditados en Rosario y Argentina
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ido-bruma">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ido-terracota-claro" aria-hidden="true" />
                    <span>
                      <strong>Dos Soles:</strong> +332% facturación web mensual, +480% pedidos, +1.033% impresiones GSC y Fuente [1] en IA.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ido-terracota-claro" aria-hidden="true" />
                    <span>
                      <strong>ImpoAcuatiq:</strong> arquitectura 100/100 (32/32 checks) y Fuente [1] en búsquedas técnicas sin marca.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
                <Link href="/casos/dos-soles" className="text-ido-terracota-claro hover:underline">
                  Caso Dos Soles →
                </Link>
                <Link href="/casos/impoacuatiq" className="text-white hover:underline">
                  Caso ImpoAcuatiq →
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-ido-warm-border bg-white p-4 text-xs leading-relaxed text-ido-ink sm:text-sm">
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-ido-terracota-text"
              aria-hidden="true"
            />
            <p>
              <strong>Transparencia ante todo:</strong> no vendemos fórmulas mágicas ni garantizamos puestos #1 en fechas cerradas. Auditamos tu plataforma vigente, medimos el punto de partida real y ejecutamos mejoras verificables paso a paso.
            </p>
          </div>
        </div>
      </section>

      <FaqList
        items={GUIDE_FAQS}
        kicker="Preguntas frecuentes SEO & GEO"
        heading="Dudas técnicas habituales en empresas de Rosario y Argentina"
        surface="white"
      />

      <CtaBanner
        title="¿Empezamos por tu Diagnóstico Digital en menos de una semana?"
        description="Auditamos código fuente, indexación, analítica GA4/GSC y visibilidad en ChatGPT, Gemini y Perplexity antes de cotizar un solo desarrollo."
        primaryLabel="Solicitar Diagnóstico (< 1 semana)"
        service="diagnostico"
      />
    </>
  );
}
