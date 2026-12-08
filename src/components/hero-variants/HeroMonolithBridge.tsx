"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe2,
  MessageSquareText,
  Play,
  Search,
  Users,
} from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

interface HeroServiceLine {
  step: string;
  title: string;
  detail: string;
  href: string;
  badge?: string;
  badgeTone?: "warm" | "cool";
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const HERO_SERVICE_LINES: HeroServiceLine[] = [
  {
    step: "01",
    title: "SEO en Google & IA (GEO)",
    detail: "Auditoría en <1 semana y visibilidad orgánica sin migraciones innecesarias.",
    href: "/servicios/seo-geo",
    badge: "< 1 SEM",
    badgeTone: "warm",
    icon: Search,
  },
  {
    step: "02",
    title: "WhatsApp con IA 24/7",
    detail: "Entiende audios con Whisper, califica consultas y agenda en tu CRM.",
    href: "/servicios/automatizacion-whatsapp-ia",
    badge: "24/7",
    badgeTone: "cool",
    icon: MessageSquareText,
  },
  {
    step: "03",
    title: "Web SEO & Software a medida",
    detail: "Sitios rápidos desde cero e integraciones entre web, CRM, ERP y turneros.",
    href: "/servicios/desarrollo-software",
    icon: Code2,
  },
  {
    step: "04",
    title: "Formación IT & IA",
    detail: "Talleres in-company y mentorías 1-a-1 para equipos y PMs no técnicos.",
    href: "/formacion-it-ia",
    icon: Cpu,
  },
  {
    step: "05",
    title: "Comunicación & Equipos Productivos",
    detail: "Liderazgo colaborativo, team building, focus group y dinámicas psicosociales.",
    href: "/servicios/ingles-esp-equipos#equipos",
    icon: Users,
  },
  {
    step: "06",
    title: "Inglés con Fines Específicos (ESP)",
    detail: "Presentaciones ejecutivas de propuesta de valor para gerentes y mandos.",
    href: "/servicios/ingles-esp-equipos",
    icon: Globe2,
  },
];

const HERO_PROOF_STATS = [
  {
    value: "+332%",
    label: "Facturación web",
    source: "Dos Soles · GA4",
  },
  {
    value: "9 → ~33",
    label: "Matrículas / mes",
    source: "Bot Sofía · IGA",
  },
  {
    value: "+20%",
    label: "Conversión CRM",
    source: "Zellart · Calibrado",
  },
];

export function HeroMonolithBridge() {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root: panel }).add(() => {
      animate(".hero-service-row", {
        opacity: [0.85, 1],
        translateY: [8, 0],
        duration: 420,
        delay: stagger(45),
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
      {/* Atmospheric Radial Depth Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(54% 58% at 76% 48%, rgba(224, 109, 83, 0.16) 0%, rgba(130, 39, 20, 0.06) 40%, rgba(13, 38, 48, 0) 76%), radial-gradient(42% 44% at 92% 8%, rgba(191, 212, 210, 0.08) 0%, rgba(13, 38, 48, 0) 72%)",
        }}
      />

      {/* Subtle Micro-Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(247, 245, 240, 0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(247, 245, 240, 0.9) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 72% at 62% 45%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 72% at 62% 45%, #000 30%, transparent 100%)",
        }}
      />

      {/* Monumental Watermark V2 Pro Isotype */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 bottom-[-48px] hidden opacity-[0.035] lg:block"
      >
        <BrandIsotype variant="dark" size={360} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Monumental Display Headline + CTAs + Verified Proof */}
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <h1 className="text-[2.35rem] leading-[1.04] font-bold tracking-[-0.038em] text-[#F7F5F0] sm:text-5xl lg:text-[3.55rem] xl:text-[4rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ido-bruma/95 sm:text-[1.08rem]">
              Consultora B2B en Rosario para Argentina y LATAM: unimos
              ingeniería en Google, IA y WhatsApp con comunicación estratégica
              aplicada.
            </p>

            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#F7F5F0] px-6 py-3.5 text-sm font-semibold text-ido-ink shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-colors hover:bg-white sm:w-auto"
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/demo-whatsapp"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/18 bg-white/[0.05] px-5 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors hover:border-ido-terracota/55 hover:bg-white/[0.09] sm:w-auto"
              >
                <Play
                  className="h-3.5 w-3.5 fill-current text-ido-terracota-claro"
                  aria-hidden="true"
                />
                <span>Probar demo WhatsApp</span>
              </Link>
            </div>

            {/* Direct Partner Trust Stamp */}
            <div className="flex items-center gap-3 pt-0.5">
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
              <span className="font-mono text-[11.5px] leading-snug text-ido-bruma/90">
                Trato directo con socios fundadores · Ing. Bondino &amp; Lic.
                Vernuccio
              </span>
            </div>

            {/* Verified Proof Micro-Bar */}
            <a
              href="#casos-ingenieria"
              aria-label="Ver casos reales verificados"
              className="mt-1 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-5 transition-colors hover:border-white/20"
            >
              {HERO_PROOF_STATS.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <div className="font-mono text-lg font-bold tracking-tight text-[#F7F5F0] sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-ido-terracota-claro sm:text-xs">
                    {stat.label}
                  </div>
                  <div className="font-mono text-[10.5px] text-ido-bruma/70">
                    {stat.source}
                  </div>
                </div>
              ))}
            </a>
          </div>

          {/* Right Column: Architectural Interactive 6-Line Panel */}
          <div ref={panelRef} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#071820]/82 shadow-[0_28px_72px_rgba(0,0,0,0.44)] backdrop-blur-md">
              {/* Panel Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D2630]/60 px-5 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <BrandIsotype variant="dark" size={22} />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                    Qué resolvemos
                  </span>
                </div>
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-ido-bruma/85 uppercase">
                  6 líneas B2B
                </span>
              </div>

              {/* 6 Interactive Service Rows */}
              <ul className="divide-y divide-white/[0.08]">
                {HERO_SERVICE_LINES.map((line) => {
                  const Icon = line.icon;
                  return (
                    <li key={line.step} className="hero-service-row">
                      <Link
                        href={line.href}
                        className="group flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-white/[0.045] sm:px-6"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0D2630]/80 text-ido-bruma transition-colors group-hover:border-ido-terracota/45 group-hover:bg-ido-terracota/15 group-hover:text-ido-terracota-claro">
                          <Icon className="h-4 w-4" aria-hidden={true} />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-ido-bruma/60">
                              {line.step}
                            </span>
                            <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#F7F5F0] transition-colors group-hover:text-white">
                              {line.title}
                            </span>
                            {line.badge && (
                              <span
                                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                  line.badgeTone === "warm"
                                    ? "border-ido-terracota/30 bg-ido-terracota/18 text-ido-terracota-claro"
                                    : "border-white/15 bg-white/[0.08] text-ido-bruma"
                                }`}
                              >
                                {line.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-ido-bruma/80">
                            {line.detail}
                          </p>
                        </div>

                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-ido-bruma/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ido-terracota-claro"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Panel Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0D2630]/55 px-5 py-3 sm:px-6">
                <span className="font-mono text-[11px] tracking-[0.08em] text-ido-bruma/75 uppercase">
                  Ingeniería técnica [ + Lenguaje calibrado
                </span>
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ido-terracota-claro transition-colors hover:text-white"
                >
                  <span>Explorar detalle</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
