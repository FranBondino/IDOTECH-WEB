"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import type { ServiceKey } from "@/data/site-content";

interface EditorialPractice {
  step: string;
  title: string;
  summary: string;
  impact: string;
  href: string;
  serviceKey: ServiceKey;
  highlight?: boolean;
}

const EDITORIAL_PRACTICES: EditorialPractice[] = [
  {
    step: "01",
    title: "Diagnóstico (3–5 días) & Core SEO + GEO sin Migraciones",
    summary:
      "Auditoría en vivo en 3–5 días antes de cotizar desarrollos grandes y saneamiento SEO + GEO directo sobre tu web vigente (Wix, WordPress o sitio propio), respetando LMS, turneros o ERP.",
    impact:
      "Impacto: protege tu rentabilidad inicial y aumenta la visibilidad orgánica y la confiabilidad en Google, ChatGPT, Gemini y Perplexity para atraer más clientes.",
    href: "/servicios/seo-geo",
    serviceKey: "seo-geo",
    highlight: true,
  },
  {
    step: "02",
    title: "Automatizaciones Calibradas 24/7",
    summary:
      "Asistentes en WhatsApp Cloud API, OpenAI y Whisper (audios) conectados a CRM y Google Calendar, regulados lingüísticamente para responder con criterio humano real.",
    impact:
      "Impacto: convierte consultas y notas de voz fuera de horario en reuniones agendadas, generando más ventas y menor carga operativa.",
    href: "/servicios/automatizacion-whatsapp-ia",
    serviceKey: "automatizacion",
  },
  {
    step: "03",
    title: "Desarrollo Web SEO/GEO & Software a Medida",
    summary:
      "Creación desde cero de sitios y landings con arquitectura SEO/GEO nativa e integraciones o software a medida entre web, CRM, ERP, turneros y APIs.",
    impact:
      "Impacto: activos digitales rápidos, confiables y escalables que sostienen el crecimiento en clientes, ventas y rentabilidad.",
    href: "/servicios/desarrollo-software",
    serviceKey: "desarrollo-software",
  },
  {
    step: "04",
    title:
      "Inglés con Fines Específicos (ESP), Propuesta de Valor & Equipos Productivos",
    summary:
      "No son clases particulares de inglés general: entrenamos a gerentes, supervisores y mandos medios en realizar presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir, junto con transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales.",
    impact:
      "Impacto: mandos que defienden con solvencia tu propuesta comercial y equipos cohesionados que elevan la confiabilidad, las ventas y la rentabilidad.",
    href: "/servicios/ingles-esp-equipos",
    serviceKey: "ingles-esp-equipos",
  },
  {
    step: "05",
    title: "IDO Tech · Formación IT & IA",
    summary:
      "Capacitaciones B2B in-company y mentorías 1-a-1 o cohortes para equipos de producto, PMs y perfiles no técnicos, con diagramas y simuladores interactivos propios en vivo.",
    impact:
      "Impacto: decisiones técnicas y de IA más rentables y menos riesgo operativo, articulable con comunicación ejecutiva e inglés técnico (ESP).",
    href: "/formacion-it-ia",
    serviceKey: "formacion",
  },
];

export function ServicesEditorialSection() {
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
                02 — Servicios B2B · Método IDO
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.65rem]">
                Servicios diseñados para aumentar visibilidad, confiabilidad,
                ventas y rentabilidad
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ido-slate sm:text-base">
                Cada línea de trabajo resuelve un cuello de botella real de tu
                negocio para atraer más clientes calificados, cerrar más ventas y
                cuidar la rentabilidad — empezando con diagnóstico con evidencia
                en 3–5 días y sin migraciones forzadas.
              </p>
            </div>

            <Link
              href="/servicios"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
            >
              <span>Arquitectura completa de servicios</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid
          stagger={0.07}
          className="divide-y divide-ido-ink/12 border-t border-b border-ido-ink/15"
        >
          {EDITORIAL_PRACTICES.map((item) => (
            <StaggerItem key={item.step} y={16}>
              <div className="group grid items-baseline gap-4 px-2 py-7 transition-colors hover:bg-ido-ink/[0.018] sm:py-9 lg:grid-cols-12 lg:px-4">
                <div className="lg:col-span-1">
                  <span
                    className={`font-mono text-xs font-medium ${
                      item.highlight
                        ? "text-ido-terracota-text"
                        : "text-ido-slate"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-ido-ink sm:text-2xl">
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ido-steel"
                    >
                      {item.title}
                    </Link>
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-ido-slate">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-ido-steel">
                    {item.impact}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1 lg:col-span-2 lg:justify-end lg:pt-0">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                  >
                    <span>Explorar</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/contacto?servicio=${item.serviceKey}`}
                    data-service={item.serviceKey}
                    className="font-mono text-[11px] font-medium tracking-wider text-ido-terracota-text uppercase underline-offset-4 hover:underline"
                  >
                    Consultar
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
