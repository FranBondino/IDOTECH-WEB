"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Layers,
  Pause,
  Play,
  SlidersHorizontal,
} from "lucide-react";
import {
  calcFinOps,
  FORMACION_MODULES,
  FORMACION_SIMULATORS,
  formatUsd,
} from "@/data/site-content";
import {
  AnimatedNumber,
  Reveal,
  SpotlightSurface,
} from "./MotionPrimitives";

const PRESETS = [
  { pct: 0, label: "0% Todo a Premium" },
  { pct: 80, label: "80% Equilibrado" },
  { pct: 90, label: "90% Optimizado" },
];

export function FormacionLabSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const [pctLight, setPctLight] = useState<number>(80);
  const [batchChecked, setBatchChecked] = useState<boolean>(false);
  const [flowPaused, setFlowPaused] = useState<boolean>(false);
  const reduced = useReducedMotion();

  const res = calcFinOps(pctLight, batchChecked);
  const wLight = Number((1.8 + (res.pctLight / 100) * 8.2).toFixed(1));
  const wHeavy = Number((1.8 + (res.pctHeavy / 100) * 8.2).toFixed(1));
  const barRatio = Math.max(0.04, Math.min(1, res.total / res.baseCost));
  const animateFlow = !flowPaused && !reduced;

  return (
    <section
      id="formacion"
      className="relative overflow-x-clip bg-ido-ink py-16 text-white sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-bruma uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>03 / Vertical Dedicada · Rentabilidad con IA</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                IDO Tech · Formación IT &amp; IA para equipos y PMs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-bruma/90 sm:text-lg">
                Capacitación práctica B2B <em>in-company</em> y mentorías 1-a-1 /
                cohortes con simuladores interactivos propios en vivo para tomar
                decisiones rentables, confiables y medibles al adoptar sistemas e
                IA.
              </p>
            </div>
          </Reveal>
        )}

        <div className={`${showHeader ? "mt-10" : ""} grid gap-6 lg:grid-cols-12`}>
          {/* Left column: Visual + Program Overview */}
          <Reveal direction="left" delay={0.06} className="lg:col-span-5">
            <SpotlightSurface className="flex h-full flex-col justify-between rounded-[4px] border border-white/15 bg-[#12313D]/60 p-5">
              <div>
                <div className="rounded-[3px] border border-white/15 bg-[#081920]">
                  <div className="flex items-center justify-between border-b border-white/12 px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
                    <span className="text-ido-terracota-claro">
                      Módulos y entregables
                    </span>
                    <span className="text-ido-bruma">In-company · 1-a-1</span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {FORMACION_MODULES.map((mod) => (
                      <div key={mod.code} className="px-4 py-3">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-[11px] font-semibold text-ido-terracota-claro">
                            {mod.code}
                          </span>
                          <strong className="text-sm font-semibold text-white">
                            {mod.title}
                          </strong>
                        </div>
                        <span className="mt-1 block font-mono text-[11px] text-ido-bruma/90">
                          {mod.deliverable}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-claro uppercase">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simuladores propios en vivo</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.015em] text-white">
                    Criterio técnico accionable para perfiles no técnicos
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ido-cream/85">
                    Dirigida por <strong>Ing. Francisco Bondino</strong> y
                    articulable con módulos de comunicación ejecutiva e inglés
                    técnico/de negocios (ESP) junto a{" "}
                    <strong>Lic. Jorgelina Vernuccio</strong>.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {FORMACION_SIMULATORS.map((sim) => (
                    <span
                      key={sim}
                      className="rounded-[2px] border border-ido-bruma/30 bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ido-bruma"
                    >
                      {sim}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <Link
                  href="/contacto?servicio=formacion"
                  data-service="formacion"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-ido-bruma px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
                >
                  <span>Consultar Formación In-Company o 1-a-1</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Right column: Interactive FinOps Lab */}
          <Reveal direction="right" delay={0.14} className="lg:col-span-7">
            <SpotlightSurface className="flex h-full flex-col justify-between rounded-[4px] border border-white/15 bg-[#12313D]/60 p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ido-bruma uppercase">
                      <SlidersHorizontal
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Simulador FinOps · 100.000 consultas/mes
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tracking-[-0.015em] text-white">
                      Model Routing &amp; Batch API en tiempo real
                    </h3>
                  </div>

                  <button
                    type="button"
                    id="toggle-flow-btn"
                    onClick={() => setFlowPaused((p) => !p)}
                    aria-pressed={flowPaused}
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/20 bg-black/25 px-3 py-1.5 font-mono text-xs font-medium text-ido-bruma transition-colors hover:border-white/40 hover:text-white"
                  >
                    {flowPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reanudar flujo</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pausar flujo</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Preset Buttons */}
                <div
                  className="mt-4 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Escenarios predefinidos de routing"
                >
                  {PRESETS.map((preset) => {
                    const selected = pctLight === preset.pct;
                    return (
                      <button
                        key={preset.pct}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPctLight(preset.pct)}
                        className={`rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-ido-cream bg-ido-cream text-ido-ink"
                            : "border-white/15 bg-white/5 text-ido-bruma hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Slider + Value */}
                <div className="mt-5 rounded-[3px] border border-white/12 bg-black/25 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="routing-slider"
                      className="text-xs font-semibold text-ido-cream sm:text-sm"
                    >
                      Consultas simples derivadas a modelo liviano ($0,60 / 1k)
                    </label>
                    <span
                      id="routing-slider-val"
                      className="rounded-md bg-ido-steel px-2.5 py-1 font-mono text-xs font-bold text-white"
                    >
                      {pctLight}%
                    </span>
                  </div>
                  <input
                    id="routing-slider"
                    type="range"
                    min={0}
                    max={95}
                    step={5}
                    value={pctLight}
                    onChange={(e) => setPctLight(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer accent-[#E06D53]"
                  />

                  <label className="mt-3.5 flex cursor-pointer items-center gap-2.5 text-xs text-ido-bruma sm:text-[13px]">
                    <input
                      id="batch-toggle"
                      type="checkbox"
                      checked={batchChecked}
                      onChange={(e) => setBatchChecked(e.target.checked)}
                      className="h-4 w-4 rounded border-white/30 accent-[#E06D53]"
                    />
                    <span>
                      Ejecutar lotes nocturnos con{" "}
                      <strong className="text-white">Batch API (-50%)</strong>{" "}
                      para cargas asíncronas.
                    </span>
                  </label>
                </div>

                {/* Reactive SVG Diagram */}
                <div className="mt-4 overflow-hidden rounded-[3px] border border-white/12 bg-[#081920] p-3">
                  <svg
                    id="routing-svg"
                    viewBox="0 0 640 210"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Diagrama reactivo de distribución entre modelo liviano y modelo complejo"
                  >
                    <rect
                      x="18"
                      y="76"
                      width="132"
                      height="58"
                      rx="10"
                      fill="#12313D"
                      stroke="#BFD4D2"
                      strokeWidth="1.5"
                    />
                    <text
                      x="84"
                      y="101"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#FFFFFF"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      100k consultas
                    </text>
                    <text
                      x="84"
                      y="119"
                      textAnchor="middle"
                      fontSize="10"
                      fill="#BFD4D2"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      Tráfico mensual
                    </text>

                    <line
                      x1="150"
                      y1="105"
                      x2="215"
                      y2="105"
                      stroke="#BFD4D2"
                      strokeWidth="2.5"
                    />

                    <rect
                      x="215"
                      y="72"
                      width="130"
                      height="66"
                      rx="12"
                      fill="#1B4353"
                      stroke="#BFD4D2"
                      strokeWidth="1.5"
                    />
                    <text
                      x="280"
                      y="100"
                      textAnchor="middle"
                      fontSize="12.5"
                      fontWeight="800"
                      fill="#FFFFFF"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      Router Triage
                    </text>
                    <text
                      x="280"
                      y="119"
                      textAnchor="middle"
                      fontSize="10"
                      fill="#FAD3C8"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      Reglas + Clasificador
                    </text>

                    {/* Branch Light */}
                    <path
                      d="M 345 92 C 390 92, 395 48, 448 48"
                      fill="none"
                      stroke="#BFD4D2"
                      strokeOpacity={0.35}
                      strokeWidth={wLight}
                    />
                    <motion.path
                      d="M 345 92 C 390 92, 395 48, 448 48"
                      fill="none"
                      stroke="#BFD4D2"
                      strokeWidth={Math.max(1.4, wLight * 0.55)}
                      strokeDasharray="6 8"
                      style={{ opacity: res.pctLight === 0 ? 0 : 1 }}
                      animate={
                        animateFlow && res.pctLight > 0
                          ? { strokeDashoffset: [0, -28] }
                          : undefined
                      }
                      transition={{
                        repeat: Infinity,
                        duration: 1.2,
                        ease: "linear",
                      }}
                    />

                    {/* Branch Heavy */}
                    <path
                      d="M 345 118 C 390 118, 395 162, 448 162"
                      fill="none"
                      stroke="#E06D53"
                      strokeOpacity={0.38}
                      strokeWidth={wHeavy}
                    />
                    <motion.path
                      d="M 345 118 C 390 118, 395 162, 448 162"
                      fill="none"
                      stroke="#E06D53"
                      strokeWidth={Math.max(1.4, wHeavy * 0.55)}
                      strokeDasharray="6 8"
                      animate={
                        animateFlow
                          ? { strokeDashoffset: [0, -28] }
                          : undefined
                      }
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "linear",
                      }}
                    />

                    <rect
                      x="448"
                      y="18"
                      width="174"
                      height="60"
                      rx="10"
                      fill="#12313D"
                      stroke="#BFD4D2"
                      strokeWidth="1.5"
                    />
                    <text
                      x="535"
                      y="43"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#BFD4D2"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      Modelo Liviano ($0,60/1k)
                    </text>
                    <text
                      x="535"
                      y="62"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#FFFFFF"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {res.pctLight}% · {res.pctLight}k/mes
                    </text>

                    <rect
                      x="448"
                      y="132"
                      width="174"
                      height="60"
                      rx="10"
                      fill="#12313D"
                      stroke="#E06D53"
                      strokeWidth="1.5"
                    />
                    <text
                      x="535"
                      y="157"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#FAD3C8"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      Modelo Complejo ($12/1k)
                    </text>
                    <text
                      x="535"
                      y="176"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#FFFFFF"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {res.pctHeavy}% · {res.pctHeavy}k/mes
                    </text>
                  </svg>
                </div>
              </div>

              {/* KPI Strip + Animated Bar */}
              <div className="mt-5 space-y-4">
                <div
                  className="grid grid-cols-3 gap-3"
                  aria-live="polite"
                >
                  <div className="rounded-[3px] border border-white/12 bg-black/25 p-3.5">
                    <span className="block text-[11px] text-ido-bruma">
                      Sin routing
                    </span>
                    <strong className="mt-1 block font-mono text-base font-semibold text-white sm:text-xl">
                      $1.200 USD
                    </strong>
                  </div>
                  <div className="rounded-[3px] border border-ido-bruma/35 bg-ido-steel/50 p-3.5">
                    <span className="block text-[11px] text-ido-bruma">
                      Con routing
                    </span>
                    <AnimatedNumber
                      value={res.total}
                      formatter={formatUsd}
                      className="mt-1 block font-mono text-base font-semibold text-white sm:text-xl"
                    />
                  </div>
                  <div className="rounded-[3px] border border-ido-terracota/45 bg-ido-terracota/15 p-3.5">
                    <span className="block text-[11px] text-ido-terracota-claro">
                      Ahorro mensual
                    </span>
                    <AnimatedNumber
                      value={res.savingsPct}
                      formatter={(v) => `${Math.round(v)}%`}
                      className="mt-1 block font-mono text-base font-semibold text-ido-terracota-claro sm:text-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2 rounded-[3px] border border-white/12 bg-black/25 p-3.5">
                  <div className="flex items-center justify-between text-xs font-mono text-ido-bruma">
                    <span>Sin routing</span>
                    <span>$1.200 USD</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-[2px] bg-white/10">
                    <div className="h-full w-full bg-white/40" />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs font-mono text-ido-cream">
                    <span>Con estrategia IDO Tech</span>
                    <span>{formatUsd(res.total)}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-[2px] bg-white/10">
                    <motion.div
                      animate={{ scaleX: barRatio }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full origin-left bg-gradient-to-r from-ido-bruma to-ido-terracota"
                    />
                  </div>
                </div>
              </div>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
