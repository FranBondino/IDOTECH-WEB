"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface HeroServiceLine {
  step: string;
  title: string;
  detail: string;
  href: string;
}

const HERO_SERVICE_LINES: HeroServiceLine[] = [
  {
    step: "01",
    title: "SEO en Google & IA (GEO)",
    detail: "Auditoría en <1 semana y visibilidad orgánica sin migraciones innecesarias.",
    href: "/servicios/seo-geo",
  },
  {
    step: "02",
    title: "WhatsApp con IA 24/7",
    detail: "Entiende audios con Whisper, califica consultas y agenda en tu CRM.",
    href: "/servicios/automatizacion-whatsapp-ia",
  },
  {
    step: "03",
    title: "Web SEO & Software a medida",
    detail: "Sitios rápidos desde cero e integraciones entre web, CRM, ERP y turneros.",
    href: "/servicios/desarrollo-software",
  },
  {
    step: "04",
    title: "Formación IT & IA",
    detail: "Talleres in-company y mentorías 1-a-1 para equipos y PMs no técnicos.",
    href: "/formacion-it-ia",
  },
  {
    step: "05",
    title: "Comunicación & Equipos Productivos",
    detail: "Liderazgo colaborativo, team building, focus group y dinámicas psicosociales.",
    href: "/servicios/ingles-esp-equipos#equipos",
  },
  {
    step: "06",
    title: "Inglés con Fines Específicos (ESP)",
    detail: "Presentaciones ejecutivas de propuesta de valor para gerentes y mandos.",
    href: "/servicios/ingles-esp-equipos",
  },
];

export function HeroMonolithBridge() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = listRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root: container }).add(() => {
      animate(".hero-service-row", {
        opacity: [0.85, 1],
        translateY: [6, 0],
        duration: 380,
        delay: stagger(40),
        ease: "outCubic",
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 bg-ido-ink text-[#E4E2DD]"
    >
      {/* Subtle Tonal Depth (Petróleo Acero fade, zero grid/neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 80% 25%, rgba(27, 67, 83, 0.35) 0%, rgba(13, 38, 48, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean Editorial Headline + CTAs + Direct Partner Stamp */}
          <div className="flex flex-col items-start gap-7 lg:col-span-6">
            <h1 className="text-[2.4rem] leading-[1.04] font-bold tracking-[-0.038em] text-[#F7F5F0] sm:text-5xl lg:text-[3.65rem] xl:text-[4.1rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-ido-bruma/90 sm:text-[1.08rem]">
              Consultora B2B en Rosario para Argentina y LATAM: unimos
              ingeniería en Google, IA y WhatsApp con comunicación estratégica
              aplicada.
            </p>

            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#F7F5F0] px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white sm:w-auto"
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/demo-whatsapp"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors hover:border-white/40 hover:bg-white/[0.04] sm:w-auto"
              >
                <span>Probar demo WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 text-ido-terracota-claro transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex shrink-0 -space-x-2">
                <img
                  src="/images/team/francisco-bondino.jpg"
                  alt="Ing. Francisco Bondino"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border-2 border-ido-ink object-cover object-top ring-1 ring-white/15"
                />
                <img
                  src="/images/team/jorgelina-avatar.jpg"
                  alt="Lic. Jorgelina Vernuccio"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full border-2 border-ido-ink object-cover object-top ring-1 ring-white/15"
                />
              </div>
              <span className="font-mono text-[11.5px] leading-snug text-ido-bruma/85">
                Trato directo con socios fundadores · Ing. Bondino &amp; Lic.
                Vernuccio
              </span>
            </div>
          </div>

          {/* Right Column: Open Hairline Editorial Index (no glass box, no icon boxes, no pills) */}
          <div ref={listRef} className="lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-claro uppercase">
                Qué resolvemos
              </span>
              <a
                href="#servicios"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ido-bruma/85 transition-colors hover:text-white"
              >
                <span>Explorar detalle</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-4 divide-y divide-white/10 border-t border-b border-white/15">
              {HERO_SERVICE_LINES.map((line) => (
                <li key={line.step} className="hero-service-row">
                  <Link
                    href={line.href}
                    className="group flex items-start justify-between gap-4 py-3.5 transition-colors"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span className="w-6 shrink-0 pt-0.5 font-mono text-xs font-semibold tabular-nums text-ido-terracota-claro/85">
                        {line.step}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[15px] font-semibold tracking-[-0.01em] text-[#F7F5F0] transition-colors group-hover:text-white">
                          {line.title}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-snug text-ido-bruma/80">
                          {line.detail}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-ido-bruma/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ido-terracota-claro"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
