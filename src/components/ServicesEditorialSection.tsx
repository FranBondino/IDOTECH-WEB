"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import type { ServiceKey } from "@/data/site-content";

interface ServiceCardItem {
  step: string;
  tag: string;
  title: string;
  summary: string;
  includes: string[];
  impact: string;
  href: string;
  serviceKey: ServiceKey;
  featured?: boolean;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    step: "01",
    tag: "Posicionamiento en Google e IA",
    title: "Diagnóstico en menos de una semana, SEO en Google & GEO en ChatGPT/IA",
    summary:
      "Auditamos en menos de una semana tu presencia actual y la viabilidad de tu plataforma: optimizamos tu web si el código es editable, o evaluamos migrar solo cuando la herramienta lo impide.",
    includes: [
      "Auditoría técnica real, medición GA4/GTM y visibilidad en Google, ChatGPT, Gemini y Perplexity.",
      "Contenidos orientados a búsquedas reales de tus clientes y Schema JSON-LD.",
      "Sin migraciones innecesarias cuando tu sitio vigente permite trabajar bien.",
    ],
    impact:
      "Protege tu rentabilidad inicial y aumenta visibilidad y confiabilidad para atraer más clientes.",
    href: "/servicios/seo-geo",
    serviceKey: "seo-geo",
    featured: true,
  },
  {
    step: "02",
    tag: "Atención y ventas 24/7",
    title: "Automatización de WhatsApp con IA que entiende audios",
    summary:
      "Asistentes en WhatsApp Cloud API con transcripción de notas de voz, respuestas calibradas y conexión directa a tu CRM y agenda.",
    includes: [
      "Interpreta audios reales con Whisper y responde con criterio humano.",
      "Califica consultas y agenda reuniones en Google Calendar las 24 horas.",
    ],
    impact:
      "Convierte consultas fuera de horario en reuniones agendadas, generando más ventas y menor carga operativa.",
    href: "/servicios/automatizacion-whatsapp-ia",
    serviceKey: "automatizacion",
  },
  {
    step: "03",
    tag: "Web SEO y software a medida",
    title: "Desarrollo Web SEO/GEO & Software a Medida",
    summary:
      "Cuando tu plataforma actual limita el crecimiento o necesitás conectar sistemas, diseñamos webs e integraciones desde cero.",
    includes: [
      "Sitios rápidos con arquitectura SEO y GEO lista desde la base.",
      "Integraciones y software a medida entre web, CRM, ERP, turneros y APIs.",
    ],
    impact:
      "Activos digitales confiables y escalables que acompañan el crecimiento en clientes, ventas y rentabilidad.",
    href: "/servicios/desarrollo-software",
    serviceKey: "desarrollo-software",
  },
  {
    step: "04",
    tag: "Capacitación para empresas y PMs",
    title: "IDO Tech · Formación IT & IA",
    summary:
      "Programas prácticos in-company y mentorías 1-a-1 para que equipos de producto, gerencias y profesionales que no trabajen en áreas de Desarrollo y Software decidan mejor sobre tecnología e IA.",
    includes: [
      "Adopción práctica de IA en procesos comerciales y evaluación clara de costos.",
      "Articulable con módulos de comunicación ejecutiva e inglés corporativo.",
    ],
    impact:
      "Decisiones tecnológicas más rentables, mejor coordinación con áreas técnicas y menor riesgo operativo.",
    href: "/formacion-it-ia",
    serviceKey: "formacion",
  },
  {
    step: "05",
    tag: "Comunicación estratégica y equipos",
    title: "Comunicación Estratégica y Liderazgo Colaborativo",
    summary:
      "Mentorías y capacitaciones en Comunicación con Impacto, Propuesta de Valor y Equipos Productivos.",
    includes: [
      "Transformación de grupos en equipos productivos mediante team building, focus group y dinámicas psicosociales.",
      "Mentorías en liderazgo colaborativo, clima laboral y comunicación interna orientada a resultados.",
    ],
    impact:
      "Gerentes y mandos medios que defienden con solidez tu propuesta comercial y equipos alineados que elevan confiabilidad, ventas y rentabilidad.",
    href: "/servicios/ingles-esp-equipos#equipos",
    serviceKey: "ingles-esp-equipos",
  },
  {
    step: "06",
    tag: "Inglés corporativo",
    title: "Inglés con Fines Específicos",
    summary:
      "Entrenamos a gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir.",
    includes: [
      "Entrenamiento ejecutivo en inglés aplicado a presentaciones y reuniones reales de negocio.",
      "No son clases particulares de inglés general: foco 100% en casos y propuestas reales de tu empresa.",
    ],
    impact:
      "Mandos que defienden con solidez tu propuesta de valor frente a clientes, socios y directorios internacionales.",
    href: "/servicios/ingles-esp-equipos",
    serviceKey: "ingles-esp-equipos",
  },
];

export function ServicesEditorialSection() {
  const featured = SERVICE_CARDS[0];
  const secondary = SERVICE_CARDS.slice(1);

  return (
    <section
      id="servicios"
      className="border-b border-ido-ink/12 bg-ido-cream-alt/55 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 sm:pb-12 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                02 — Servicios B2B · Qué hacemos
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.65rem]">
                Servicios pensados para ganar visibilidad, confianza, clientes y
                rentabilidad
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ido-slate sm:text-base">
                Cada línea resuelve un problema concreto de crecimiento: aparecer
                cuando te buscan en Google o en IA, atender y cerrar ventas por
                WhatsApp, construir software a medida y potenciar a tus equipos —
                siempre empezando por un diagnóstico real en menos de una semana.
              </p>
            </div>

            <Link
              href="/servicios"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
            >
              <span>Ver todos los servicios</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Featured Entry Service Card (01) */}
        <Reveal>
          <article className="mb-6 rounded-2xl border border-ido-steel bg-ido-steel p-6 text-white shadow-ido-md sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                  {featured.step} · {featured.tag}
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                  <Link
                    href={featured.href}
                    className="transition-colors hover:text-ido-bruma"
                  >
                    {featured.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ido-cream/90 sm:text-base">
                  {featured.summary}
                </p>

                <div className="mt-5 border-l-2 border-ido-terracota bg-black/20 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-cream sm:text-[13px]">
                  <strong className="text-ido-terracota-claro">
                    Resultado:{" "}
                  </strong>
                  {featured.impact}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/15 bg-black/15 p-5 lg:col-span-5">
                <ul className="space-y-2.5 text-sm text-white/95">
                  {featured.includes.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={featured.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E4E2DD] px-4 py-2.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
                  >
                    <span>Ver detalle</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contacto?servicio=${featured.serviceKey}`}
                    data-service={featured.serviceKey}
                    className="inline-flex items-center rounded-lg border border-white/25 px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-white/10"
                  >
                    Consultar
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Cards 02–03 in 2 columns + Cards 04–06 in balanced 3 columns */}
        <StaggerGrid stagger={0.07} className="grid gap-6 md:grid-cols-2">
          {secondary.slice(0, 2).map((item) => (
            <StaggerItem key={item.step} y={16}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-ido-ink/12 bg-white p-6 shadow-ido-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ido-steel/40 hover:shadow-ido-md sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                      {item.step} · {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-2xl">
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ido-steel"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ido-slate">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-ido-ink/10 pt-4 text-[13.5px] leading-relaxed text-ido-ink/90">
                    {item.includes.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="border-l-2 border-ido-steel bg-ido-mist/55 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                    <strong className="text-ido-steel">Resultado: </strong>
                    {item.impact}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                    >
                      <span>Ver detalle</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/contacto?servicio=${item.serviceKey}`}
                      data-service={item.serviceKey}
                      className="font-mono text-[11px] font-semibold tracking-wider text-ido-terracota-text uppercase underline-offset-4 hover:underline"
                    >
                      Consultar
                    </Link>
                    {item.serviceKey === "automatizacion" && (
                      <Link
                        href="/demo-whatsapp"
                        className="font-mono text-[11px] font-semibold tracking-wider text-ido-steel uppercase underline-offset-4 hover:underline"
                      >
                        Probar demo en vivo
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <StaggerGrid stagger={0.07} className="mt-6 grid gap-6 lg:grid-cols-3">
          {secondary.slice(2).map((item) => (
            <StaggerItem key={item.step} y={16}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-ido-ink/12 bg-white p-6 shadow-ido-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ido-steel/40 hover:shadow-ido-md sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                      {item.step} · {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-2xl">
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ido-steel"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ido-slate">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-ido-ink/10 pt-4 text-[13.5px] leading-relaxed text-ido-ink/90">
                    {item.includes.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="border-l-2 border-ido-steel bg-ido-mist/55 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                    <strong className="text-ido-steel">Resultado: </strong>
                    {item.impact}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                    >
                      <span>Ver detalle</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/contacto?servicio=${item.serviceKey}`}
                      data-service={item.serviceKey}
                      className="font-mono text-[11px] font-semibold tracking-wider text-ido-terracota-text uppercase underline-offset-4 hover:underline"
                    >
                      Consultar
                    </Link>
                    {item.serviceKey === "automatizacion" && (
                      <Link
                        href="/demo-whatsapp"
                        className="font-mono text-[11px] font-semibold tracking-wider text-ido-steel uppercase underline-offset-4 hover:underline"
                      >
                        Probar demo en vivo
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
