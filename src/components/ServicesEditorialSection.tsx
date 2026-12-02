"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";
import type { ServiceKey } from "@/data/site-content";

interface EditorialPractice {
  step: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  serviceKey: ServiceKey;
  highlight?: boolean;
}

const EDITORIAL_PRACTICES: EditorialPractice[] = [
  {
    step: "01",
    phase: "Detectar y Capturar",
    title: "Diagnóstico (3–5 días) & Core SEO + GEO",
    subtitle: "Entrada con evidencia · Sin migrar tu plataforma",
    description:
      "Auditoría técnica y semántica en vivo y saneamiento orgánico sobre Wix, WordPress o sitio propio para ganar visibilidad, confiabilidad y clientes calificados en Google, ChatGPT, Gemini y Perplexity.",
    href: "/servicios/seo-geo",
    serviceKey: "seo-geo",
    highlight: true,
  },
  {
    step: "02",
    phase: "Convertir 24/7",
    title: "Automatizaciones Calibradas 24/7",
    subtitle: "WhatsApp Cloud API · Whisper · OpenAI · CRM · Calendar",
    description:
      "Asistentes que transcriben notas de voz y responden con regulación sociolingüística continua para calificar leads, sostener tu tono comercial y agendar reuniones automáticamente.",
    href: "/servicios/automatizacion-whatsapp-ia",
    serviceKey: "automatizacion",
  },
  {
    step: "03",
    phase: "Construir",
    title: "Desarrollo Web SEO/GEO & Software a Medida",
    subtitle: "Arquitectura nativa · Integraciones web, CRM, ERP y APIs",
    description:
      "Creación desde cero de sitios rápidos con JSON-LD y analítica integrados desde el origen, e integraciones a medida entre tu ecosistema digital y tus herramientas operativas.",
    href: "/servicios/desarrollo-software",
    serviceKey: "desarrollo-software",
  },
  {
    step: "04",
    phase: "Escalar",
    title: "Inglés ESP, Propuesta de Valor & Equipos Productivos",
    subtitle: "No son clases particulares de inglés general",
    description:
      "Entrenamiento ejecutivo para gerentes, supervisores y mandos medios en presentaciones de propuesta de valor, articulado con team building y dinámicas psicosociales para transformar grupos en equipos.",
    href: "/servicios/ingles-esp-equipos",
    serviceKey: "ingles-esp-equipos",
  },
  {
    step: "05",
    phase: "Capacitar",
    title: "IDO Tech · Formación IT & IA",
    subtitle: "Programas B2B in-company y mentorías 1-a-1 / cohortes",
    description:
      "Capacitación práctica para equipos de producto, PMs y perfiles no técnicos apoyada en simuladores interactivos en vivo (Model Routing, Batch API/TCO, Build vs. Buy y AI Evals).",
    href: "/formacion-it-ia",
    serviceKey: "formacion",
  },
];

export function ServicesEditorialSection() {
  return (
    <section
      id="servicios"
      className="border-b border-ido-line/80 bg-ido-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 border-b border-ido-line pb-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                Método IDO · Ingeniería de Oportunidades
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                Cinco prácticas para detectar, capturar y convertir oportunidades
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                Cada línea resuelve un punto real de pérdida comercial para
                multiplicar visibilidad, confiabilidad, clientes, ventas y
                rentabilidad.
              </p>
            </div>

            <Link
              href="/servicios"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-ido-line-strong bg-white px-4 py-2.5 text-sm font-semibold text-ido-steel shadow-ido-sm transition-colors hover:border-ido-steel"
            >
              <span>Ver mapa completo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid stagger={0.07} className="divide-y divide-ido-line">
          {EDITORIAL_PRACTICES.map((item) => (
            <StaggerItem key={item.step} y={18}>
              <div className="group grid items-center gap-5 rounded-xl px-2 py-7 transition-colors hover:bg-white/85 md:grid-cols-12 md:px-5">
                <div className="flex items-start gap-4 md:col-span-5">
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold ${
                      item.highlight
                        ? "text-ido-terracota-text"
                        : "text-ido-slate"
                    }`}
                  >
                    {item.step}
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-ido-steel uppercase">
                      {item.phase}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-ido-ink sm:text-xl">
                      {item.title}
                    </h3>
                    <span className="mt-0.5 block text-xs font-medium text-ido-slate">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ido-slate md:col-span-5">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 md:col-span-2 md:justify-end">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-steel transition-colors hover:text-ido-ink"
                  >
                    <span>Ver detalle</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/contacto?servicio=${item.serviceKey}`}
                    data-service={item.serviceKey}
                    className="text-xs font-medium text-ido-terracota-text underline-offset-4 hover:underline"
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
