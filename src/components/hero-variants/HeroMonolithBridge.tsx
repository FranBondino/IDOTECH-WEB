"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";

const V2_BRACKET =
  "M22.5 17H46.22A27 27 0 0 0 31.39 27.5H26.5Q24 27.5 24 30V56Q24 58.5 26.5 58.5H31.39A27 27 0 0 0 46.22 69H22.5A9 9 0 0 1 13.5 60V26A9 9 0 0 1 22.5 17Z";

const V2_BUBBLE_SHELL =
  "M70.89 55.64A21.5 21.5 0 1 0 61.55 62.93L73.4 68.7Q74.7 69.3 74.1 67.9Z";

interface BridgeScenario {
  id: string;
  tab: string;
  codeHeader: string;
  codeLines: Array<{
    indent?: boolean;
    key?: string;
    value: string;
    highlight?: "warm" | "accent" | "plain";
  }>;
  quote: string;
  metric: string;
  meta: string;
}

const BRIDGE_SCENARIOS: BridgeScenario[] = [
  {
    id: "seo",
    tab: "01 SEO + GEO",
    codeHeader: "[ ARQUITECTURA · JSON-LD · GEO · 0 MIGRACIONES",
    codeLines: [
      { value: "{", highlight: "warm" },
      { indent: true, key: '"@context"', value: '"https://schema.org",', highlight: "warm" },
      { indent: true, key: '"@type"', value: '"ProfessionalService",', highlight: "warm" },
      { indent: true, key: '"migrationRequired"', value: "false,", highlight: "accent" },
      { indent: true, key: '"aiEngines"', value: '["Google", "ChatGPT", "Gemini"],', highlight: "warm" },
      { indent: true, key: '"region"', value: '"Rosario · LATAM · ES/EN"', highlight: "warm" },
      { value: "}", highlight: "warm" },
    ],
    quote:
      "“Necesitamos posicionar nuestros servicios en Google y motores generativos sin rehacer la plataforma actual.”",
    metric: "0 migraciones forzadas",
    meta: "SANEAMIENTO DIRECTO SOBRE WIX, WORDPRESS O WEB PROPIA",
  },
  {
    id: "whatsapp",
    tab: "02 WhatsApp 24/7",
    codeHeader: "[ AGENTE B2B · WHATSAPP CLOUD API · WHISPER",
    codeLines: [
      { value: "const assistant = calibrateDialogue({", highlight: "warm" },
      { indent: true, key: "channel", value: '"whatsapp-cloud-api",', highlight: "warm" },
      { indent: true, key: "audio", value: 'whisper.transcribe("es-AR"),', highlight: "warm" },
      { indent: true, key: "linguistics", value: '"regulación-sociolingüística",', highlight: "accent" },
      { indent: true, key: "calendarSync", value: '"google-calendar + crm"', highlight: "accent" },
      { value: "});", highlight: "warm" },
    ],
    quote:
      "“Escuché tu nota de voz: trabajamos sobre tu sitio actual con diagnóstico en 3–5 días. Te reservo un horario directo con los socios.”",
    metric: "+20% CRM (Zellart)",
    meta: "IMPACTO COMERCIAL VERIFICADO CON REGULACIÓN CONVERSACIONAL",
  },
  {
    id: "formacion",
    tab: "03 Formación IT & ESP",
    codeHeader: "[ FORMACIÓN IT & IA · INGLÉS ESP · EQUIPOS",
    codeLines: [
      { value: "const program = {", highlight: "warm" },
      { indent: true, key: "vertical", value: '"IDO Tech · Formación IT & IA",', highlight: "warm" },
      { indent: true, key: "simulators", value: '["ModelRouting", "BatchTCO", "Evals"],', highlight: "warm" },
      { indent: true, key: "englishESP", value: '"Propuesta de valor (no general)",', highlight: "accent" },
      { indent: true, key: "teams", value: '"Dinámicas psicosociales B2B"', highlight: "accent" },
      { value: "};", highlight: "warm" },
    ],
    quote:
      "“No son clases particulares de inglés general: entrenamos a gerentes, supervisores y mandos medios en presentaciones de propuesta de valor, dinámicas psicosociales de equipos productivos y decisiones IT/IA con simuladores en vivo.”",
    metric: "In-company & Mentorías",
    meta: "SIMULADORES INTERACTIVOS EN VIVO + COHESIÓN DE EQUIPOS",
  },
];

export function HeroMonolithBridge() {
  const [activeId, setActiveId] = useState<string>(BRIDGE_SCENARIOS[0].id);
  const heroRef = useRef<HTMLElement>(null);
  const bridgeRef = useRef<HTMLDivElement>(null);
  const hasSwitchedRef = useRef(false);

  const active =
    BRIDGE_SCENARIOS.find((s) => s.id === activeId) ?? BRIDGE_SCENARIOS[0];

  // Continuous horizontal (desktop) + vertical (mobile) light pulse + synchronous V2 Pro acoustic bar resonance
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".monolith-beam-runner", {
        translateX: ["-120%", "240%"],
        opacity: [0, 1, 1, 0],
        duration: 2400,
        loop: true,
        ease: "inOutCubic",
      });

      animate(".monolith-beam-runner-v", {
        translateY: ["-120%", "240%"],
        opacity: [0, 1, 1, 0],
        duration: 2400,
        loop: true,
        ease: "inOutCubic",
      });

      animate(".monolith-core-bar", {
        scaleY: [1, 1.32, 0.84, 1],
        duration: 1400,
        delay: stagger(110),
        loop: true,
        ease: "inOutSine",
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  // Crisp anime.js choreography on tab switches (first SSR render stays visible immediately)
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
      animate(".bridge-code-line", {
        opacity: [0, 1],
        translateX: [-8, 0],
        duration: 380,
        delay: stagger(42),
        ease: "outCubic",
      });

      animate(".bridge-dialogue-reveal", {
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 460,
        delay: stagger(70, { start: 90 }),
        ease: "outCubic",
      });

      animate(".monolith-medallion-box", {
        scale: [1, 1.07, 1],
        duration: 520,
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
      ref={heroRef}
      className="relative overflow-hidden border-b border-white/10 bg-ido-ink text-[#E4E2DD]"
    >
      {/* Subtle Atmospheric Radial Depth Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(52% 46% at 50% 62%, rgba(224, 109, 83, 0.16) 0%, rgba(130, 39, 20, 0.08) 38%, rgba(13, 38, 48, 0) 76%), radial-gradient(40% 42% at 90% 8%, rgba(191, 212, 210, 0.09) 0%, rgba(13, 38, 48, 0) 72%)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 pt-8 pb-16 sm:gap-12 sm:px-6 sm:pt-12 sm:pb-24 lg:gap-14 lg:px-8 lg:pt-14 lg:pb-24">
        {/* Top Architectural Metadata Hairline */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase sm:text-[11px]">
            <span className="text-ido-bruma/85">
              IDO Tech — Ingeniería de Oportunidades · Rosario, AR · LATAM &amp;
              ES/EN
            </span>
            <span className="hidden text-ido-terracota-claro/90 sm:inline">
              INGENIERÍA [ × LINGÜÍSTICA
            </span>
          </div>
          <div className="h-px w-full bg-white/12" aria-hidden="true" />
        </div>

        {/* Monumental Display Headline + Executive Thesis */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="text-[2.05rem] leading-[1.07] font-semibold tracking-[-0.036em] text-[#F7F5F0] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.03] xl:text-[4.15rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-ido-bruma/95 sm:text-[17px]">
              SEO/GEO sin migraciones, automatizaciones WhatsApp 24/7, software
              a medida, Inglés ESP para equipos y Formación IT &amp; IA para
              impulsar visibilidad, confiabilidad, más clientes, más ventas y
              rentabilidad.
            </p>
            <div className="flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#E4E2DD] px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white sm:w-auto"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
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
        </div>

        {/* Wide 12-Column Matte Obsidian Fusion Bridge */}
        <div
          ref={bridgeRef}
          className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B1215]/94 shadow-[0_24px_64px_rgba(0,0,0,0.42)] backdrop-blur-xl"
        >
          {/* Bridge Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 bg-[#0D2630]/55 px-4 py-2 sm:px-8 lg:px-10">
            <div
              role="tablist"
              aria-label="Escenarios de arquitectura y diálogo"
              className="no-scrollbar -mx-1 flex w-full flex-nowrap items-center gap-5 overflow-x-auto px-1 sm:w-auto sm:gap-7"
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
                    className={`relative min-h-[42px] shrink-0 py-2.5 font-mono text-[11px] tracking-[0.1em] whitespace-nowrap uppercase transition-colors ${
                      selected
                        ? "font-semibold text-[#F7F5F0]"
                        : "text-ido-bruma/70 hover:text-[#F7F5F0]"
                    }`}
                  >
                    {sc.tab}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 left-0 h-[2px] bg-ido-terracota transition-opacity ${
                        selected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-ido-bruma/70 uppercase md:inline-block">
              PROGRAMACIÓN [ × DIÁLOGO
            </span>
          </div>

          {/* 3-Chamber Horizontal (desktop) / Vertical (mobile/tablet) Bridge */}
          <div
            id={`monolith-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`monolith-tab-${active.id}`}
            className="grid grid-cols-1 items-center gap-4 p-4 sm:gap-6 sm:p-8 lg:min-h-[296px] lg:grid-cols-12 lg:gap-8 lg:p-10"
          >
            {/* Left Chamber: Authentic Code Layer */}
            <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
              <span className="font-mono text-[10.5px] leading-snug tracking-[0.12em] break-words text-ido-bruma/85 uppercase sm:text-[11px]">
                {active.codeHeader}
              </span>
              <pre className="rounded-lg border border-white/8 bg-[#0D2630]/70 p-4 font-mono text-[11.5px] leading-[1.68] break-words whitespace-pre-wrap text-ido-bruma sm:overflow-x-auto sm:p-5 sm:text-[12.5px] sm:whitespace-pre">
                <code>
                  {active.codeLines.map((line, i) => (
                    <span
                      key={`${active.id}-${i}`}
                      className={`bridge-code-line block ${
                        line.indent ? "pl-4" : ""
                      }`}
                    >
                      {line.key && (
                        <>
                          <span className="text-[#F7F5F0]">{line.key}</span>
                          <span className="text-ido-bruma/70">: </span>
                        </>
                      )}
                      <span
                        className={
                          line.highlight === "accent"
                            ? "font-medium text-ido-terracota-claro"
                            : "text-ido-bruma"
                        }
                      >
                        {line.value}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>

            {/* Center Chamber: Canonical V2 Pro Medallion + Directional Light Beam */}
            <div className="relative flex items-center justify-center py-3 lg:col-span-2 lg:py-5">
              {/* Horizontal beam for desktop row layout */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 overflow-hidden bg-gradient-to-r from-ido-bruma/15 via-ido-terracota/70 to-ido-bruma/15 lg:block"
              >
                <div className="monolith-beam-runner h-full w-1/3 bg-gradient-to-r from-transparent via-[#FAD3C8] to-transparent" />
              </div>

              {/* Vertical beam for mobile/tablet stacked layout */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 overflow-hidden bg-gradient-to-b from-ido-bruma/15 via-ido-terracota/70 to-ido-bruma/15 lg:hidden"
              >
                <div className="monolith-beam-runner-v h-1/2 w-full bg-gradient-to-b from-transparent via-[#FAD3C8] to-transparent" />
              </div>

              <div className="monolith-medallion-box relative z-10 flex h-14 w-16 items-center justify-center rounded-lg border border-white/12 bg-[#0B1215] shadow-[0_0_28px_rgba(224,109,83,0.18)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 88 88"
                  width={38}
                  height={38}
                  fill="none"
                  aria-hidden="true"
                >
                  <path d={V2_BRACKET} fill="#F7F5F0" />
                  <path d={V2_BUBBLE_SHELL} fill="#E06D53" />
                  <rect
                    x="43.7"
                    y="36.5"
                    width="4.8"
                    height="13"
                    rx="2.4"
                    fill="#0B1215"
                    className="monolith-core-bar"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                    }}
                  />
                  <rect
                    x="51.1"
                    y="32"
                    width="4.8"
                    height="22"
                    rx="2.4"
                    fill="#0B1215"
                    className="monolith-core-bar"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                    }}
                  />
                  <rect
                    x="58.5"
                    y="35"
                    width="4.8"
                    height="16"
                    rx="2.4"
                    fill="#0B1215"
                    className="monolith-core-bar"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                    }}
                  />
                </svg>
              </div>
            </div>

            {/* Right Chamber: Calibrated Editorial Dialogue & Verified Outcome */}
            <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
              <span className="font-mono text-[10.5px] leading-snug tracking-[0.12em] text-ido-terracota-claro/85 uppercase sm:text-[11px]">
                DIÁLOGO CALIBRADO · IMPACTO B2B
              </span>

              <blockquote className="bridge-dialogue-reveal text-[1.05rem] leading-[1.58] font-normal text-[#F7F5F0] sm:text-[1.15rem]">
                {active.quote}
              </blockquote>

              <div className="bridge-dialogue-reveal flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="mt-3.5 h-[2px] w-8 shrink-0 bg-ido-terracota"
                />
                <div className="flex min-w-0 flex-col">
                  <span className="font-display text-xl font-medium tracking-[-0.02em] text-ido-terracota-claro sm:text-[1.65rem]">
                    {active.metric}
                  </span>
                  <span className="mt-0.5 font-mono text-[10.5px] leading-relaxed tracking-[0.11em] text-ido-bruma/75 uppercase">
                    {active.meta}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
