"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

interface BridgeCase {
  id: string;
  tab: string;
  codeTitle: string;
  codeRows: Array<{ label: string; value: string }>;
  dialogueTitle: string;
  dialogueBody: string;
  metric: string;
}

const BRIDGE_CASES: BridgeCase[] = [
  {
    id: "seo",
    tab: "01 · SEO + GEO",
    codeTitle: "[ ARQUITECTURA SEMÁNTICA",
    codeRows: [
      { label: "schema", value: 'JSON-LD + FAQPage + llms.txt' },
      { label: "cms", value: 'Wix / WordPress (0 migraciones)' },
      { label: "motores", value: 'Google · ChatGPT · Gemini · Perplexity' },
      { label: "entrada", value: 'Diagnóstico con evidencia (3–5 días)' },
    ],
    dialogueTitle: "AUTORIDAD CITABLE EN LENGUAJE REAL",
    dialogueBody:
      "“Tu propuesta técnica deja de ser invisible: los buscadores y los motores de IA entienden qué hacés, en qué plaza operás y por qué recomendarte.”",
    metric: "Visibilidad orgánica verificable sin descartar tu web actual",
  },
  {
    id: "wa",
    tab: "02 · WhatsApp 24/7",
    codeTitle: "[ MOTOR WHATSAPP + WHISPER",
    codeRows: [
      { label: "canal", value: 'WhatsApp Cloud API + Whisper' },
      { label: "criterio", value: 'Regulación sociolingüística continua' },
      { label: "agenda", value: 'Google Calendar + CRM automático' },
      { label: "cobertura", value: '24/7 sin menús robóticos' },
    ],
    dialogueTitle: "DIÁLOGO CALIBRADO QUE CONVIERTE",
    dialogueBody:
      "“Recibí tu nota de voz: podemos auditar tu sitio vigente en 3–5 días sin migrarlo. Te reservo un espacio directo con el equipo fundador.”",
    metric: "+20% conversión comercial verificada en CRM (caso Zellart)",
  },
  {
    id: "formacion",
    tab: "03 · Formación IT & ESP",
    codeTitle: "[ SIMULADORES + INGLÉS ESP",
    codeRows: [
      { label: "vertical", value: 'IDO Tech · Formación IT & IA' },
      { label: "labs", value: 'Model Routing · Batch TCO · AI Evals' },
      { label: "esp", value: 'Presentaciones ejecutivas (no inglés general)' },
      { label: "equipos", value: 'Dinámicas psicosociales y cohesión' },
    ],
    dialogueTitle: "CRITERIO TÉCNICO Y COMUNICACIÓN DE VALOR",
    dialogueBody:
      "“Equipos de producto, PMs y mandos medios preparados para decidir sobre sistemas e IA y defender la propuesta de valor en español e inglés.”",
    metric: "Capacitaciones B2B in-company, mentorías 1-a-1 y cohortes",
  },
];

export function HeroMonolithBridge() {
  const [activeId, setActiveId] = useState<string>(BRIDGE_CASES[0].id);
  const bridgeRef = useRef<HTMLDivElement>(null);

  const activeCase =
    BRIDGE_CASES.find((c) => c.id === activeId) ?? BRIDGE_CASES[0];

  useEffect(() => {
    const root = bridgeRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".monolith-beam", {
        translateX: ["-100%", "100%"],
        duration: 2100,
        loop: true,
        ease: "inOutSine",
      });

      animate(".monolith-row", {
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 420,
        delay: stagger(55),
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
      className="relative overflow-x-clip border-b border-white/12 bg-ido-ink text-white"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8 lg:pt-16 lg:pb-28">
        {/* Top Architectural Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="font-medium text-ido-terracota-claro">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-bruma/80">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </div>

        {/* Monumental Upper Display Stage */}
        <div className="grid items-end gap-8 pt-10 pb-12 lg:grid-cols-12 lg:pt-14 lg:pb-16">
          <div className="lg:col-span-8">
            <h1 className="text-[2.7rem] leading-[0.98] font-semibold tracking-[-0.042em] text-white sm:text-6xl lg:text-[4.85rem]">
              Sistemas que posicionan.
              <br className="hidden sm:block" />{" "}
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-ido-bruma/90 sm:text-base">
              Detectamos con evidencia dónde se pierden consultas en Google, IA
              y WhatsApp, y unimos ingeniería + lingüística para convertirlas en
              ventas reales.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center gap-2 rounded-lg bg-ido-cream px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ido-bruma underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                <span>Ver prácticas</span>
              </a>
            </div>
          </div>
        </div>

        {/* Wide 12-Column Interactive Fusion Bridge */}
        <div
          ref={bridgeRef}
          className="overflow-hidden rounded-2xl border border-white/14 bg-[#081A22]"
        >
          {/* Bridge Tab Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
            <div
              role="tablist"
              aria-label="Casos de fusión entre ingeniería y comunicación"
              className="flex flex-wrap gap-2"
            >
              {BRIDGE_CASES.map((item) => {
                const selected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    id={`monolith-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`monolith-panel-${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`rounded-md px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                      selected
                        ? "bg-ido-cream font-semibold text-ido-ink"
                        : "bg-white/6 text-ido-bruma hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10.5px] tracking-[0.14em] text-ido-bruma/75 uppercase">
              Programación [ × Diálogo
            </span>
          </div>

          {/* 3-Chamber Bridge */}
          <div
            id={`monolith-panel-${activeCase.id}`}
            role="tabpanel"
            aria-labelledby={`monolith-tab-${activeCase.id}`}
            className="grid items-stretch divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            {/* Left Chamber: Programming Layer */}
            <div className="p-6 sm:p-8 lg:col-span-5">
              <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-bruma uppercase">
                {activeCase.codeTitle}
              </div>

              <dl className="mt-5 divide-y divide-white/8 border-t border-b border-white/8 font-mono text-xs sm:text-[13px]">
                {activeCase.codeRows.map((row) => (
                  <div
                    key={row.label}
                    className="monolith-row flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-3"
                  >
                    <dt className="w-24 shrink-0 text-ido-terracota-claro">
                      {row.label}:
                    </dt>
                    <dd className="text-white/95">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Center Chamber: Canonical V2 Pro Optical Fusion Bridge */}
            <div className="relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-[#0D2630]/85 px-6 py-8 lg:col-span-2">
              <div
                aria-hidden="true"
                className="relative h-[2px] w-full max-w-[140px] overflow-hidden bg-white/12"
              >
                <div className="monolith-beam h-full w-1/2 bg-ido-terracota" />
              </div>

              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/14 bg-[#081A22]">
                <BrandIsotype variant="dark" size={48} />
              </div>

              <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-ido-bruma uppercase">
                Fusión IDO Tech
              </span>
            </div>

            {/* Right Chamber: Calibrated Human Dialogue */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-claro uppercase">
                  {activeCase.dialogueTitle}
                </div>
                <p className="monolith-row mt-5 font-display text-lg leading-[1.36] font-medium text-white sm:text-xl">
                  {activeCase.dialogueBody}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-ido-bruma">
                Impacto → {activeCase.metric}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
