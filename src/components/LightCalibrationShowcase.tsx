"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CRM_SCENARIOS, type CrmScenario } from "@/data/site-content";
import { EDITORIAL_EASE, Reveal } from "./MotionPrimitives";

export function LightCalibrationShowcase({
  kicker = "05 — Ejemplo real · WhatsApp 24/7",
}: {
  kicker?: string;
}) {
  const [scenarioId, setScenarioId] = useState<CrmScenario["id"]>("audio");
  const reduced = useReducedMotion();

  const activeScenario =
    CRM_SCENARIOS.find((s) => s.id === scenarioId) ?? CRM_SCENARIOS[0];

  return (
    <section
      id="demos"
      className="border-b border-ido-ink/12 bg-ido-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                {kicker}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl">
                La diferencia entre automatizar respuestas y calibrar
                conversaciones
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ido-slate sm:text-base">
                Elegí una consulta típica de tus clientes por WhatsApp para
                comparar un bot rígido frente a un asistente calibrado por IDO
                Tech.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Escenarios de calibración conversacional"
              className="no-scrollbar -mx-1 flex w-full shrink-0 flex-nowrap gap-5 overflow-x-auto border-b border-ido-ink/12 px-1 lg:w-auto lg:gap-6"
            >
              {CRM_SCENARIOS.map((sc) => {
                const selected = sc.id === scenarioId;
                return (
                  <button
                    key={sc.id}
                    id={`demo-tab-${sc.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`demo-panel-${sc.id}`}
                    onClick={() => setScenarioId(sc.id)}
                    className={`-mb-px shrink-0 border-b-2 py-2.5 font-mono text-xs tracking-wider whitespace-nowrap uppercase transition-colors ${
                      selected
                        ? "border-ido-terracota font-semibold text-ido-ink"
                        : "border-transparent text-ido-slate hover:text-ido-ink"
                    }`}
                  >
                    {sc.tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScenario.id}
            id={`demo-panel-${activeScenario.id}`}
            role="tabpanel"
            aria-labelledby={`demo-tab-${activeScenario.id}`}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="mt-12"
          >
            {/* 3-Column Architectural Hairline Ledger */}
            <div className="grid divide-y divide-ido-ink/12 border-t border-b border-ido-ink/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div className="py-8 lg:col-span-4 lg:pr-8">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-slate uppercase">
                  1. Consulta del cliente
                </div>
                <div className="mt-2 text-xs font-medium text-ido-steel">
                  {activeScenario.context}
                </div>
                <p className="mt-4 font-display text-lg leading-snug font-medium text-ido-ink">
                  {activeScenario.userQuote}
                </p>
              </div>

              <div className="py-8 lg:col-span-4 lg:px-8">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  2. Bot genérico (pierde la venta)
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ido-slate">
                  {activeScenario.coldBot}
                </p>
              </div>

              <div className="py-8 lg:col-span-4 lg:pl-8">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                  3. Asistente calibrado · IDO Tech
                </div>
                <p className="mt-4 text-sm leading-relaxed font-medium text-ido-ink">
                  {activeScenario.calibratedBot}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeScenario.linguisticNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded border border-ido-ink/15 bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium text-ido-slate"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <div className="mt-4 border-t border-ido-ink/10 pt-3 font-mono text-[11px] text-ido-steel">
                  Resultado → {activeScenario.outcome}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/demo-whatsapp"
                className="inline-flex items-center gap-2 rounded-lg bg-ido-ink px-4 py-2.5 text-xs font-semibold text-ido-cream shadow-ido-sm transition-colors hover:bg-ido-steel sm:text-sm"
              >
                <span>Probar simulador interactivo en vivo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/automatizacion-whatsapp-ia"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ido-ink transition-colors hover:text-ido-steel sm:text-sm"
              >
                <span>Ver cómo funciona la automatización en WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
