"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AudioLines,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import {
  calcFinOps,
  formatUsd,
  SEO_STACKS,
  WHATSAPP_DEMO,
  type SeoStackKey,
} from "@/data/site-content";
import { AnimatedNumber } from "./MotionPrimitives";

type ConsoleTab = "seo" | "wa" | "finops";

const TABS: Array<{ id: ConsoleTab; label: string; icon: React.ReactNode }> = [
  {
    id: "seo",
    label: "SEO + GEO",
    icon: <Code2 className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "wa",
    label: "WhatsApp + Whisper",
    icon: <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "finops",
    label: "Model Routing",
    icon: <Cpu className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

const STACK_KEYS: SeoStackKey[] = ["wix", "wordpress", "custom"];
const FINOPS_PRESETS = [
  { pct: 0, label: "0% Sin routing" },
  { pct: 80, label: "80% Equilibrado" },
  { pct: 90, label: "90% Optimizado" },
];

export function LiveConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("seo");
  const [stackKey, setStackKey] = useState<SeoStackKey>("wix");
  const [waMode, setWaMode] = useState<"before" | "after">("after");
  const [finopsPct, setFinopsPct] = useState<number>(80);

  const currentStack = SEO_STACKS[stackKey];
  const currentWa = WHATSAPP_DEMO[waMode];
  const finopsRes = calcFinOps(finopsPct, false);

  return (
    <aside
      aria-label="Consola interactiva en vivo de IDO Tech"
      className="relative overflow-hidden rounded-[4px] border border-ido-bruma/25 bg-ido-ink text-white shadow-ido-md"
    >
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-black/25 px-3.5 py-2.5">
        <div
          role="tablist"
          aria-label="Demos en vivo de IDO Tech"
          className="flex flex-wrap items-center gap-1"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`console-tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`console-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active ? "text-ido-ink" : "text-ido-bruma hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-console-tab"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-[2px] bg-ido-cream"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ido-bruma uppercase">
          <span
            className="inline-block h-1.5 w-1.5 bg-ido-terracota"
            aria-hidden="true"
          />
          DEMO EN VIVO
        </span>
      </div>

      {/* Console Body */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === "seo" && (
            <motion.div
              key="panel-seo"
              id="console-panel-seo"
              role="tabpanel"
              aria-labelledby="console-tab-seo"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-3.5"
            >
              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Elegir plataforma actual del cliente"
              >
                {STACK_KEYS.map((key) => {
                  const selected = stackKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setStackKey(key)}
                      className={`rounded-[2px] border px-3 py-1 text-xs font-semibold transition-colors ${
                        selected
                          ? "border-ido-bruma bg-ido-steel text-white"
                          : "border-white/15 bg-white/5 text-ido-bruma hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {SEO_STACKS[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[3px] border border-white/12 bg-white/5 p-3.5">
                <div className="mb-2 font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                  Saneamiento sin migraciones · {currentStack.platform}
                </div>
                <ul className="space-y-1.5 text-xs text-white/90 sm:text-[13px]">
                  {currentStack.findings.map((finding) => (
                    <li key={finding} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ido-bruma"
                        aria-hidden="true"
                      />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <pre className="overflow-x-auto rounded-[3px] border border-white/10 bg-[#081920] p-3 font-mono text-[11px] leading-relaxed text-ido-bruma">
                {currentStack.schema}
              </pre>

              <div className="flex items-start gap-2 rounded-[3px] border border-ido-bruma/25 bg-ido-steel/35 px-3 py-2 text-xs text-ido-cream">
                <Sparkles
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ido-terracota-claro"
                  aria-hidden="true"
                />
                <span>{currentStack.citation}</span>
              </div>
            </motion.div>
          )}

          {activeTab === "wa" && (
            <motion.div
              key="panel-wa"
              id="console-panel-wa"
              role="tabpanel"
              aria-labelledby="console-tab-wa"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-3"
            >
              <div
                className="grid grid-cols-2 gap-1 rounded-[3px] border border-white/12 bg-black/25 p-1"
                role="group"
                aria-label="Comparar respuesta de WhatsApp"
              >
                <button
                  type="button"
                  aria-pressed={waMode === "before"}
                  onClick={() => setWaMode("before")}
                  className={`rounded-[2px] px-3 py-2 text-xs font-semibold transition-colors ${
                    waMode === "before"
                      ? "bg-ido-terracota text-ido-ink"
                      : "text-ido-bruma hover:text-white"
                  }`}
                >
                  Bot Genérico
                </button>
                <button
                  type="button"
                  aria-pressed={waMode === "after"}
                  onClick={() => setWaMode("after")}
                  className={`rounded-[2px] px-3 py-2 text-xs font-semibold transition-colors ${
                    waMode === "after"
                      ? "bg-ido-bruma text-ido-ink"
                      : "text-ido-bruma hover:text-white"
                  }`}
                >
                  Calibración IDO Tech
                </button>
              </div>

              <div className="rounded-[3px] border border-white/12 bg-white/5 p-3">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ido-bruma">
                    <AudioLines className="h-3.5 w-3.5" aria-hidden="true" />
                    {currentWa.userSender}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-white/90 sm:text-[13px]">
                  {currentWa.userText}
                </p>
              </div>

              <motion.div
                key={waMode}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`rounded-[3px] border p-3 ${
                  waMode === "before"
                    ? "border-ido-terracota/55 bg-ido-terracota/15"
                    : "border-ido-bruma/45 bg-ido-steel/45"
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-ido-terracota-claro">
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentWa.botSender}</span>
                </div>
                <p className="text-xs leading-relaxed text-white sm:text-[13px]">
                  {currentWa.botText}
                </p>
              </motion.div>

              <div className="rounded-[3px] border border-white/10 bg-[#081920] px-3 py-2 font-mono text-[11px] text-ido-bruma">
                Traza: {currentWa.trace}
              </div>
            </motion.div>
          )}

          {activeTab === "finops" && (
            <motion.div
              key="panel-finops"
              id="console-panel-finops"
              role="tabpanel"
              aria-labelledby="console-tab-finops"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-3.5"
            >
              <div className="rounded-[3px] border border-white/12 bg-white/5 p-3.5">
                <div className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                  Simulador Rápido · 100.000 consultas/mes
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/85">
                  Vista previa interactiva de nuestra vertical{" "}
                  <strong>Formación IT &amp; IA</strong> para PMs y mandos no
                  técnicos.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Porcentaje de enrutamiento rápido"
              >
                {FINOPS_PRESETS.map((preset) => {
                  const selected = finopsPct === preset.pct;
                  return (
                    <button
                      key={preset.pct}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFinopsPct(preset.pct)}
                      className={`rounded-[2px] border px-3 py-1 text-xs font-semibold transition-colors ${
                        selected
                          ? "border-ido-bruma bg-ido-steel text-white"
                          : "border-white/15 bg-white/5 text-ido-bruma hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[3px] border border-white/12 bg-white/5 p-3">
                  <span className="block text-[11px] text-ido-bruma">
                    Sin routing
                  </span>
                  <strong className="mt-1 block font-mono text-sm font-semibold text-white sm:text-base">
                    $1.200 USD
                  </strong>
                </div>
                <div className="rounded-[3px] border border-ido-bruma/35 bg-ido-steel/40 p-3">
                  <span className="block text-[11px] text-ido-bruma">
                    Con routing
                  </span>
                  <AnimatedNumber
                    value={finopsRes.total}
                    formatter={formatUsd}
                    className="mt-1 block font-mono text-sm font-semibold text-white sm:text-base"
                  />
                </div>
                <div className="rounded-[3px] border border-ido-terracota/40 bg-ido-terracota/15 p-3">
                  <span className="block text-[11px] text-ido-terracota-claro">
                    Ahorro
                  </span>
                  <AnimatedNumber
                    value={finopsRes.savingsPct}
                    formatter={(v) => `${Math.round(v)}%`}
                    className="mt-1 block font-mono text-sm font-semibold text-ido-terracota-claro sm:text-base"
                  />
                </div>
              </div>

              <Link
                href="/formacion-it-ia"
                className="inline-flex w-full items-center justify-center rounded-[3px] border border-white/20 bg-white/8 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/14"
              >
                Abrir simulador completo con Batch API &rarr;
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
