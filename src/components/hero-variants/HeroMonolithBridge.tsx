"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

interface SystemRow {
  label: string;
  detail: string;
}

interface BridgeScenario {
  id: string;
  tab: string;
  systemsEyebrow: string;
  systemsTitle: string;
  systemsRows: SystemRow[];
  languageEyebrow: string;
  languageBody: string;
  outcomeTitle: string;
  impactLine: string;
}

const BRIDGE_SCENARIOS: BridgeScenario[] = [
  {
    id: "seo",
    tab: "SEO + GEO",
    systemsEyebrow: "[ POSICIONAMIENTO EN GOOGLE E IA",
    systemsTitle: "Visibilidad orgánica y auditoría técnica real",
    systemsRows: [
      {
        label: "Tu web actual",
        detail: "Optimizamos tu sitio si admite edición técnica; si es cerrada, evaluamos migrar",
      },
      {
        label: "Google y buscadores IA",
        detail: "Ordenamos código, datos estructurados y contenidos para búsquedas reales",
      },
      {
        label: "Medición comercial",
        detail: "GA4, GTM, Google Ads y LinkedIn trazando consultas reales",
      },
    ],
    languageEyebrow: "MENSAJE CLARO QUE CONVIERTE",
    languageBody:
      "Alineamos la propuesta de tu empresa con las búsquedas reales de tus clientes para que Google, ChatGPT, Gemini y Perplexity entiendan exactamente qué hacés y por qué elegirte.",
    outcomeTitle: "Criterio técnico honesto · Diagnóstico en menos de una semana",
    impactLine:
      "Más visibilidad orgánica, confiabilidad y consultas calificadas para tu negocio.",
  },
  {
    id: "whatsapp",
    tab: "WhatsApp IA",
    systemsEyebrow: "[ AUTOMATIZACIÓN WHATSAPP CON IA",
    systemsTitle: "Atención que entiende audios y agenda sola",
    systemsRows: [
      {
        label: "Notas de voz",
        detail: "Transcripción automática de audios en español argentino con Whisper",
      },
      {
        label: "Atención 24/7",
        detail: "Respuesta en segundos las 24 hs sin perder consultas fuera de horario",
      },
      {
        label: "CRM y Calendar",
        detail: "Calificación automática de leads y reunión confirmada en agenda",
      },
    ],
    languageEyebrow: "ATENCIÓN CERCANA SIN SONAR ROBÓTICO",
    languageBody:
      "Cada respuesta está calibrada por Lic. Jorgelina Vernuccio: tono humano, manejo de objeciones reales y derivación oportuna al equipo comercial.",
    outcomeTitle: "Atención continua 24/7 · Caso Zellart (+20% en CRM)",
    impactLine:
      "Más ventas y menos carga operativa sin perder leads fuera de horario.",
  },
  {
    id: "formacion",
    tab: "Equipos & IA",
    systemsEyebrow: "[ SOFTWARE A MEDIDA Y FORMACIÓN IT & IA",
    systemsTitle: "Desarrollo web SEO, software y capacitación",
    systemsRows: [
      {
        label: "Web SEO y software",
        detail: "Sitios rápidos desde cero e integraciones entre web, CRM, ERP y turneros",
      },
      {
        label: "Formación IT & IA",
        detail: "Talleres in-company y mentorías 1-a-1 para equipos no técnicos y PMs",
      },
      {
        label: "Foco en negocio",
        detail: "Decisiones claras de tecnología, costos y prioridades sin jerga innecesaria",
      },
    ],
    languageEyebrow: "INGLÉS CORPORATIVO Y EQUIPOS PRODUCTIVOS",
    languageBody:
      "No son clases particulares de inglés general: entrenamos a gerentes, supervisores y mandos medios en presentaciones de propuesta de valor y dinámicas psicosociales de equipos.",
    outcomeTitle: "Modalidad in-company y mentorías 1-a-1",
    impactLine:
      "Equipos alineados, mejor comunicación ejecutiva y mayor rentabilidad.",
  },
];

export function HeroMonolithBridge() {
  const [activeId, setActiveId] = useState<string>(BRIDGE_SCENARIOS[0].id);
  const bridgeRef = useRef<HTMLDivElement>(null);
  const hasSwitchedRef = useRef(false);

  const active =
    BRIDGE_SCENARIOS.find((s) => s.id === activeId) ?? BRIDGE_SCENARIOS[0];

  // Calm, crisp transition when switching scenarios (initial SSR render stays immediately visible)
  useEffect(() => {
    if (!hasSwitchedRef.current) {
      hasSwitchedRef.current = true;
      return;
    }

    const bridge = bridgeRef.current;
    if (!bridge) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root: bridge }).add(() => {
      animate(".bridge-panel-item", {
        opacity: [0, 1],
        translateY: [6, 0],
        duration: 320,
        delay: stagger(45),
        ease: "outCubic",
      });
    });

    return () => {
      scope.revert();
    };
  }, [activeId]);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 bg-ido-ink text-[#E4E2DD]"
    >
      {/* Subtle Atmospheric Radial Depth Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(52% 46% at 50% 62%, rgba(224, 109, 83, 0.14) 0%, rgba(130, 39, 20, 0.06) 38%, rgba(13, 38, 48, 0) 76%), radial-gradient(40% 42% at 90% 8%, rgba(191, 212, 210, 0.08) 0%, rgba(13, 38, 48, 0) 72%)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-4 pt-6 pb-14 sm:gap-9 sm:px-6 sm:pt-8 sm:pb-18 lg:gap-10 lg:px-8 lg:pt-8 lg:pb-20">
        {/* Top Metadata Hairline */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase sm:text-[11px]">
            <span className="text-ido-bruma/85">
              IDO Tech — Ingeniería de Oportunidades · Rosario, Santa Fe ·
              Argentina y LATAM
            </span>
            <span className="hidden text-ido-terracota-claro/90 sm:inline">
              SEO · GEO · WHATSAPP IA
            </span>
          </div>
          <div className="h-px w-full bg-white/12" aria-hidden="true" />
        </div>

        {/* Monumental Display Headline + Executive Thesis (Balanced Top-Aligned Split) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <h1 className="text-[2.15rem] leading-[1.06] font-semibold tracking-[-0.036em] text-[#F7F5F0] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.04] xl:text-[3.85rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>

            <div className="flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#E4E2DD] px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white sm:w-auto"
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex justify-center py-1 text-sm font-medium text-ido-bruma underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                Explorar servicios
              </a>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex shrink-0 -space-x-2">
                <img
                  src="/images/team/francisco-bondino.jpg"
                  alt="Ing. Francisco Bondino"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-ido-ink object-cover object-top"
                />
                <img
                  src="/images/team/jorgelina-avatar.jpg"
                  alt="Lic. Jorgelina Vernuccio"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-ido-ink object-cover object-top"
                />
              </div>
              <span className="font-mono text-[11px] leading-snug text-ido-bruma/85">
                Trato directo con socios (sin intermediarios) · Ing. Bondino
                &amp; Lic. Vernuccio
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/10 bg-[#0B1215]/55 p-5 sm:p-6">
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-claro/90 uppercase">
                QUÉ RESOLVEMOS · SOLUCIONES B2B
              </div>
              <ul className="mt-3.5 space-y-2.5 text-[14px] leading-snug text-ido-bruma/95 sm:text-[15px]">
                {[
                  "Posicionamiento SEO en Google y en ChatGPT/IA (GEO), automatización de WhatsApp con IA con desarrollo de comunicación efectiva que generan visibilidad, confiabilidad, clientes, ventas y rentabilidad.",
                  "Desarrollo web y software a medida.",
                  "Mentorías y capacitación en IT/IA.",
                  "Mentorías y capacitaciones en Comunicación con Impacto y Liderazgo Colaborativo.",
                  "Team Building para transformar grupos en equipos, Focus Group y dinámicas grupales.",
                  "Inglés con Fines Específicos (ESP).",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Wide 12-Column Matte Obsidian Value Bridge */}
        <div
          ref={bridgeRef}
          className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B1215]/94 shadow-[0_24px_64px_rgba(0,0,0,0.42)] backdrop-blur-xl"
        >
          {/* Bridge Header Strip: all 3 tabs visible with zero clipping on 360px+ */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 bg-[#0D2630]/55 px-3 py-2 sm:px-8 lg:px-10">
            <div
              role="tablist"
              aria-label="Cómo integramos sistemas y lenguaje"
              className="grid w-full grid-cols-3 gap-1 sm:inline-flex sm:w-auto sm:gap-7"
            >
              {BRIDGE_SCENARIOS.map((sc) => {
                const selected = sc.id === active.id;
                return (
                  <button
                    key={sc.id}
                    id={`monolith-tab-${sc.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`monolith-panel-${sc.id}`}
                    onClick={() => setActiveId(sc.id)}
                    className={`relative min-h-[42px] px-1 py-2.5 text-center font-mono text-[10.5px] tracking-[0.06em] uppercase transition-colors sm:px-0 sm:text-[11px] sm:tracking-[0.1em] sm:whitespace-nowrap ${
                      selected
                        ? "font-semibold text-[#F7F5F0]"
                        : "text-ido-bruma/70 hover:text-[#F7F5F0]"
                    }`}
                  >
                    {sc.tab}
                    <span
                      aria-hidden="true"
                      className={`absolute right-1 bottom-0 left-1 h-[2px] bg-ido-terracota transition-opacity sm:right-0 sm:left-0 ${
                        selected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-ido-bruma/70 uppercase md:inline-block">
              SISTEMAS [ + LENGUAJE
            </span>
          </div>

          {/* 3-Chamber Horizontal (desktop) / Vertical (mobile/tablet) Bridge */}
          <div
            id={`monolith-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`monolith-tab-${active.id}`}
            className="grid grid-cols-1 items-center gap-5 p-4 sm:gap-6 sm:p-8 lg:min-h-[296px] lg:grid-cols-12 lg:gap-8 lg:p-10"
          >
            {/* Left Chamber: Clear Systems Value Card */}
            <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
              <div className="bridge-panel-item rounded-lg border border-white/10 bg-[#0D2630]/65 p-5 sm:p-6">
                <span className="block font-mono text-[10.5px] leading-snug tracking-[0.12em] text-ido-bruma/85 uppercase">
                  {active.systemsEyebrow}
                </span>
                <h2 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#F7F5F0] sm:text-xl">
                  {active.systemsTitle}
                </h2>
                <dl className="mt-4 divide-y divide-white/8 border-t border-white/10">
                  {active.systemsRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                    >
                      <dt className="font-mono text-[11px] font-medium text-ido-terracota-claro sm:col-span-5">
                        {row.label}
                      </dt>
                      <dd className="text-[13px] leading-snug text-ido-bruma sm:col-span-7">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Center Chamber: Calm Canonical V2 Pro Connector */}
            <div className="relative flex items-center justify-center py-2 lg:col-span-2 lg:py-4">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-ido-bruma/15 via-ido-terracota/55 to-ido-bruma/15 lg:block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-ido-bruma/15 via-ido-terracota/55 to-ido-bruma/15 lg:hidden"
              />

              <div className="relative z-10 flex h-13 w-14 items-center justify-center rounded-lg border border-white/12 bg-[#0B1215]">
                <BrandIsotype variant="dark" size={34} />
              </div>
            </div>

            {/* Right Chamber: Calibrated Language & Concrete Business Outcome */}
            <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
              <span className="bridge-panel-item font-mono text-[10.5px] leading-snug tracking-[0.12em] text-ido-terracota-claro/90 uppercase sm:text-[11px]">
                {active.languageEyebrow}
              </span>

              <p className="bridge-panel-item text-[15px] leading-[1.6] font-normal text-[#F7F5F0] sm:text-[1.08rem]">
                {active.languageBody}
              </p>

              <div className="bridge-panel-item flex items-start gap-3.5 border-t border-white/10 pt-4">
                <div
                  aria-hidden="true"
                  className="mt-2 h-[2px] w-6 shrink-0 bg-ido-terracota"
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-sm font-semibold tracking-[-0.01em] text-ido-terracota-claro">
                    {active.outcomeTitle}
                  </span>
                  <p className="text-xs leading-relaxed text-ido-bruma/85 sm:text-[13px]">
                    {active.impactLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
