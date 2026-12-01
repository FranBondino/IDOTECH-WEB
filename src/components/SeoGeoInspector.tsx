"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Code2, Sparkles } from "lucide-react";
import { SEO_STACKS, type SeoStackKey } from "@/data/site-content";
import { SpotlightSurface } from "./MotionPrimitives";

const STACK_KEYS: SeoStackKey[] = ["wix", "wordpress", "custom"];

export function SeoGeoInspector() {
  const [stackKey, setStackKey] = useState<SeoStackKey>("wix");
  const current = SEO_STACKS[stackKey];

  return (
    <SpotlightSurface className="rounded-[4px] border border-ido-bruma/25 bg-ido-ink p-5 text-white shadow-ido-md sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Inspector Técnico SEO + GEO por Plataforma
          </span>
          <h3 className="mt-1 text-lg font-semibold tracking-[-0.015em] text-white">
            Mirá qué saneamos sin migrar tu sitio
          </h3>
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Seleccionar plataforma actual"
        >
          {STACK_KEYS.map((key) => {
            const selected = key === stackKey;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => setStackKey(key)}
                className={`rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-ido-cream bg-ido-cream text-ido-ink"
                    : "border-white/20 bg-white/5 text-ido-bruma hover:border-white/40 hover:text-white"
                }`}
              >
                {SEO_STACKS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-5 grid gap-4 lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-6">
            <div className="rounded-[3px] border border-white/12 bg-white/5 p-4">
              <div className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-bruma uppercase">
                Plataforma: {current.platform}
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/95 sm:text-sm">
                {current.findings.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ido-bruma"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2 rounded-[3px] border border-ido-bruma/30 bg-ido-steel/45 p-3.5 text-xs leading-relaxed text-ido-cream sm:text-[13px]">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro"
                aria-hidden="true"
              />
              <span>{current.citation}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-[3px] border border-white/12 bg-[#081920] p-4">
              <div className="mb-2 font-mono text-[11px] font-medium text-ido-terracota-claro">
                Schema JSON-LD sugerido
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ido-bruma">
                {current.schema}
              </pre>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </SpotlightSurface>
  );
}
