"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, MessageSquareText, Sparkles } from "lucide-react";
import { CRM_SCENARIOS, type CrmScenario } from "@/data/site-content";

export function WhatsappCalibrationLab() {
  const [scenarioId, setScenarioId] = useState<CrmScenario["id"]>("audio");

  const activeScenario =
    CRM_SCENARIOS.find((s) => s.id === scenarioId) ?? CRM_SCENARIOS[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#12313D]/70 p-6 text-white shadow-ido-lg">
      <div>
        <div>
          <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
            Ejemplo real en WhatsApp · Comparativa
          </span>
          <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.015em] text-white">
            Cómo responde un bot genérico vs. un asistente calibrado
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ido-bruma/85">
            Elegí un caso típico para ver cómo un cliente real recibe respuesta
            en el WhatsApp de tu empresa.
          </p>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Escenarios reales de conversación en WhatsApp"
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
                className={`relative rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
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
            <div className="rounded-xl border border-white/12 bg-black/25 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-ido-bruma">
                <MessageSquareText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>1. Mensaje del cliente</span>
              </div>
              <div className="mb-1.5 font-mono text-[10.5px] text-ido-bruma/80">
                {activeScenario.context}
              </div>
              <p className="text-xs leading-relaxed text-white/95 sm:text-[13px]">
                {activeScenario.userQuote}
              </p>
            </div>

            <div className="rounded-xl border border-ido-terracota/45 bg-ido-terracota/12 p-3.5">
              <div className="mb-1 font-mono text-[11px] font-semibold text-ido-terracota-claro">
                2. Bot genérico · pierde al cliente
              </div>
              <p className="text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {activeScenario.coldBot}
              </p>
            </div>

            <div className="rounded-xl border border-ido-bruma/45 bg-ido-steel/50 p-3.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-ido-bruma">
                <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>3. Asistente calibrado por IDO Tech</span>
              </div>
              <p className="text-xs leading-relaxed text-white sm:text-[13px]">
                {activeScenario.calibratedBot}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeScenario.linguisticNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-lg border border-ido-bruma/30 bg-black/25 px-2 py-0.5 font-mono text-[10.5px] font-medium text-ido-bruma"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/12 bg-[#081920] px-3.5 py-2.5 text-xs font-medium text-ido-cream">
        <Sparkles
          className="h-4 w-4 shrink-0 text-ido-terracota-claro"
          aria-hidden="true"
        />
        <span>Qué pasa después: {activeScenario.outcome}</span>
      </div>
    </div>
  );
}
