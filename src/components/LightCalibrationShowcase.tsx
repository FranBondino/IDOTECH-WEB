"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Bot, CheckCircle2, MessageSquareText } from "lucide-react";
import { CRM_SCENARIOS } from "@/data/site-content";
import { EDITORIAL_EASE, Reveal } from "./MotionPrimitives";

export function LightCalibrationShowcase() {
  const [scenarioId, setScenarioId] = useState<"audio" | "migracion" | "b2b">(
    "audio"
  );
  const reduced = useReducedMotion();

  const activeScenario =
    CRM_SCENARIOS.find((s) => s.id === scenarioId) ?? CRM_SCENARIOS[0];

  return (
    <section
      id="demos"
      className="border-b border-ido-line/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                Prueba práctica de criterio
              </div>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                Por qué la calibración lingüística supera a los bots genéricos en
                WhatsApp
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-slate">
                Compará una respuesta automática rígida frente a una conversación
                regulada por lingüística aplicada y psicología social.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Escenarios de calibración conversacional"
              className="inline-flex flex-wrap gap-1.5 rounded-xl bg-ido-cream p-1.5"
            >
              {CRM_SCENARIOS.map((sc) => {
                const selected = sc.id === scenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setScenarioId(sc.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      selected
                        ? "bg-white text-ido-ink shadow-ido-sm"
                        : "text-ido-slate hover:text-ido-ink"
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
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="mt-8 space-y-5"
          >
            {/* User Inquiry Context */}
            <div className="rounded-xl bg-ido-cream/85 px-5 py-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-ido-steel">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>{activeScenario.context}</span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-ido-ink sm:text-base">
                {activeScenario.userQuote}
              </p>
            </div>

            {/* Clean Light Comparison Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-ido-warm-border/70 bg-ido-warm-bg/35 p-6">
                <div className="text-xs font-semibold tracking-wider text-ido-terracota-text uppercase">
                  Bot estándar sin calibración (fuga de consulta)
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ido-slate sm:text-[15px]">
                  {activeScenario.coldBot}
                </p>
              </div>

              <div className="rounded-xl border border-ido-steel/25 bg-white p-6 shadow-ido-md">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-ido-steel uppercase">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  <span>Respuesta calibrada · IDO Tech</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed font-medium text-ido-ink sm:text-[15px]">
                  {activeScenario.calibratedBot}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeScenario.linguisticNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded-lg bg-ido-mist/70 px-2.5 py-1 text-xs font-medium text-ido-steel"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ido-ink sm:text-sm">
                <CheckCircle2
                  className="h-4 w-4 text-ido-steel"
                  aria-hidden="true"
                />
                <span>Resultado en CRM: {activeScenario.outcome}</span>
              </span>

              <Link
                href="/servicios/automatizacion-whatsapp-ia"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ido-steel hover:text-ido-ink sm:text-sm"
              >
                <span>Ver arquitectura y simuladores completos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
