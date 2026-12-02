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
  href: string;
  serviceKey: ServiceKey;
  highlight?: boolean;
}

const EDITORIAL_PRACTICES: EditorialPractice[] = [
  {
    step: "01",
    title: "Diagnóstico (3–5 días) & Core SEO + GEO",
    summary:
      "Auditoría en vivo y saneamiento orgánico en Google, ChatGPT, Gemini y Perplexity sobre tu plataforma vigente.",
    href: "/servicios/seo-geo",
    serviceKey: "seo-geo",
    highlight: true,
  },
  {
    step: "02",
    title: "Automatizaciones Calibradas 24/7",
    summary:
      "Asistentes en WhatsApp Cloud API y Whisper con regulación sociolingüística para calificar leads y agendar en CRM.",
    href: "/servicios/automatizacion-whatsapp-ia",
    serviceKey: "automatizacion",
  },
  {
    step: "03",
    title: "Desarrollo Web SEO/GEO & Software a Medida",
    summary:
      "Sitios con arquitectura SEO/GEO nativa e integraciones a medida entre web, CRM, ERP y APIs.",
    href: "/servicios/desarrollo-software",
    serviceKey: "desarrollo-software",
  },
  {
    step: "04",
    title: "Inglés ESP, Propuesta de Valor & Equipos Productivos",
    summary:
      "Entrenamiento ejecutivo en presentaciones de propuesta de valor (no son clases generales) y cohesión de equipos.",
    href: "/servicios/ingles-esp-equipos",
    serviceKey: "ingles-esp-equipos",
  },
  {
    step: "05",
    title: "IDO Tech · Formación IT & IA",
    summary:
      "Programas in-company y mentorías con simuladores propios en vivo para equipos de producto, PMs y negocio.",
    href: "/formacion-it-ia",
    serviceKey: "formacion",
  },
];

export function ServicesEditorialSection() {
  return (
    <section
      id="servicios"
      className="border-b border-ido-ink/12 bg-ido-cream-alt/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                02 — Prácticas · Método IDO
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.65rem]">
                Cinco prácticas conectadas de punta a punta
              </h2>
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
              <div className="group grid items-baseline gap-4 px-2 py-8 transition-colors hover:bg-ido-ink/[0.018] sm:py-10 md:grid-cols-12 md:px-4">
                <div className="md:col-span-1">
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

                <div className="md:col-span-5">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-ido-ink sm:text-2xl">
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-ido-steel"
                    >
                      {item.title}
                    </Link>
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-ido-slate md:col-span-4">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center gap-5 md:col-span-2 md:justify-end">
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
