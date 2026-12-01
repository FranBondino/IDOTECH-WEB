"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, MessageSquareText, Sparkles } from "lucide-react";
import { CRM_SCENARIOS } from "@/data/site-content";
import { SpotlightSurface } from "./MotionPrimitives";

export function WhatsappCalibrationLab() {
  const [scenarioId, setScenarioId] = useState<"audio" | "migracion" | "b2b">(
    "audio"
  );

  const activeScenario =
    CRM_SCENARIOS.find((s) => s.id === scenarioId) ?? CRM_SCENARIOS[0];

  return (
    <SpotlightSurface className="flex h-full flex-col justify-between rounded-[4px] border border-white/15 bg-[#12313D]/65 p-5 text-white shadow-ido-md">
      <div>
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
            Laboratorio conversacional · Dirección Lingüística
          </span>
          <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.015em] text-white">
            Bot genérico vs. Calibración IDO Tech
          </h3>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Escenarios reales de conversación CRM"
        >
          {CRM_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                id={`crm-tab-${sc.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`crm-panel-${sc.id}`}
                onClick={() => setScenarioId(sc.id)}
                className={`relative rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-ido-cream bg-ido-cream text-ido-ink"
                    : "border-white/15 bg-white/5 text-ido-bruma hover:border-white/30 hover:text-white"
                }`}
              >
                {sc.tab}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScenario.id}
            id={`crm-panel-${activeScenario.id}`}
            role="tabpanel"
            aria-labelledby={`crm-tab-${activeScenario.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-4 space-y-3"
          >
            <div className="rounded-[3px] border border-white/12 bg-black/25 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-medium text-ido-bruma">
                <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeScenario.context}</span>
              </div>
              <p className="text-xs leading-relaxed text-white/95 sm:text-[13px]">
                {activeScenario.userQuote}
              </p>
            </div>

            <div className="rounded-[3px] border border-ido-terracota/45 bg-ido-terracota/12 p-3.5">
              <div className="mb-1 font-mono text-[11px] font-semibold text-ido-terracota-claro">
                Bot estándar sin calibración (fuga de lead)
              </div>
              <p className="text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {activeScenario.coldBot}
              </p>
            </div>

            <div className="rounded-[3px] border border-ido-bruma/45 bg-ido-steel/50 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-ido-bruma">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Respuesta calibrada · IDO Tech</span>
              </div>
              <p className="text-xs leading-relaxed text-white sm:text-[13px]">
                {activeScenario.calibratedBot}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeScenario.linguisticNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-[2px] border border-ido-bruma/30 bg-black/25 px-2 py-0.5 font-mono text-[10.5px] font-medium text-ido-bruma"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-[3px] border border-white/12 bg-[#081920] px-3.5 py-2.5 text-xs font-medium text-ido-cream">
        <Sparkles
          className="h-4 w-4 shrink-0 text-ido-terracota-claro"
          aria-hidden="true"
        />
        <span>Resultado en CRM: {activeScenario.outcome}</span>
      </div>
    </SpotlightSurface>
  );
}
