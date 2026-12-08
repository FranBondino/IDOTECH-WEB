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
  includes?: string[];
  impact: string;
  href: string;
  serviceKey: ServiceKey;
  featured?: boolean;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    step: "01",
    tag: "Posicionamiento en Google e IA",
    title: "Diagnóstico (< 1 semana), SEO en Google & GEO en IA",
    summary:
      "Auditamos tu sitio actual y su viabilidad técnica antes de proponer cambios. Optimizamos sobre tu plataforma vigente si admite edición; solo sugerimos migrar cuando la herramienta lo impide.",
    includes: [
      "Auditoría técnica real, GA4/GTM, Schema JSON-LD y visibilidad en Google, ChatGPT, Gemini y Perplexity.",
      "Sin migraciones innecesarias cuando tu web actual permite trabajar bien.",
    ],
    impact:
      "Protege tu inversión inicial y atrae consultas orgánicas calificadas.",
    href: "/servicios/seo-geo",
    serviceKey: "seo-geo",
    featured: true,
  },
  {
    step: "02",
    tag: "Atención y ventas 24/7",
    title: "WhatsApp con IA que entiende audios",
    summary:
      "Responde en segundos, transcribe notas de voz con Whisper y agenda directo en tu CRM y Google Calendar.",
    impact:
      "Convierte consultas fuera de horario en reuniones reales sin carga manual.",
    href: "/servicios/automatizacion-whatsapp-ia",
    serviceKey: "automatizacion",
  },
  {
    step: "03",
    tag: "Arquitectura desde cero",
    title: "Desarrollo Web SEO/GEO & Software",
    summary:
      "Sitios rápidos preparados para buscadores e integraciones a medida entre web, CRM, ERP, turneros y APIs.",
    impact:
      "Activos digitales propios y escalables que acompañan tu crecimiento.",
    href: "/servicios/desarrollo-software",
    serviceKey: "desarrollo-software",
  },
  {
    step: "04",
    tag: "In-company & 1-a-1",
    title: "IDO Tech · Formación IT & IA",
    summary:
      "Programas prácticos para gerencias, PMs y perfiles no técnicos que deciden sobre tecnología, costos e IA.",
    impact:
      "Menos riesgo operativo, mejor criterio de inversión y coordinación técnica.",
    href: "/formacion-it-ia",
    serviceKey: "formacion",
  },
  {
    step: "05",
    tag: "Liderazgo & clima",
    title: "Comunicación Estratégica & Equipos",
    summary:
      "Transformación de grupos en equipos productivos mediante team building, focus group y dinámicas psicosociales.",
    impact:
      "Equipos alineados que defienden con solidez tu propuesta comercial.",
    href: "/servicios/ingles-esp-equipos#equipos",
    serviceKey: "ingles-esp-equipos",
  },
  {
    step: "06",
    tag: "Inglés corporativo",
    title: "Inglés con Fines Específicos (ESP)",
    summary:
      "Entrenamiento ejecutivo para gerentes y mandos medios en presentaciones de propuesta de valor (no clases generales).",
    impact:
      "Seguridad frente a clientes, socios y directorios internacionales.",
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
      className="border-b border-ido-ink/12 bg-ido-cream-alt/55 py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 sm:pb-12 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                02 — Servicios B2B · Qué hacemos
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.5rem]">
                Seis líneas para ganar visibilidad, clientes y rentabilidad
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ido-slate sm:text-base">
                Desde el diagnóstico inicial en menos de una semana hasta la
                ejecución técnica, automatización y formación de equipos.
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
                  {(featured.includes ?? []).map((point) => (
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
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                    {item.step} · {item.tag}
                  </span>

                  <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-2xl">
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
                </div>

                <div className="mt-5 space-y-4">
                  <div className="border-l-2 border-ido-steel bg-ido-mist/55 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                    <strong className="text-ido-steel">Impacto: </strong>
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
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                    {item.step} · {item.tag}
                  </span>

                  <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-[1.35rem]">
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
                </div>

                <div className="mt-5 space-y-4">
                  <div className="border-l-2 border-ido-steel bg-ido-mist/55 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                    <strong className="text-ido-steel">Impacto: </strong>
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
