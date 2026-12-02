"use client";

import React, { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { HeroKineticCanvas } from "./HeroKineticCanvas";
import { HeroLiveTimeline } from "./HeroLiveTimeline";
import { HeroEditorialTypographic } from "./HeroEditorialTypographic";
import { ManifestoSection } from "../ManifestoSection";

type VariantId = "kinetic" | "timeline" | "editorial";

const OPTIONS: Array<{ id: VariantId; label: string; hint: string }> = [
  {
    id: "kinetic",
    label: "01 · Órbita IDO Tech (Canvas 3D + anime.js)",
    hint: "Monolito #0D2630 con captura orbital de oportunidades y núcleo V2 Pro",
  },
  {
    id: "timeline",
    label: "02 · Secuencia Viva (HTML + anime.js)",
    hint: "Flujo paso a paso 100% DOM responsive",
  },
  {
    id: "editorial",
    label: "03 · Editorial Tipográfico",
    hint: "Ancho completo sin gráfico lateral",
  },
];

export function HeroPreviewSwitcher() {
  const [selected, setSelected] = useState<VariantId>("kinetic");
  const [mobileSim, setMobileSim] = useState(false);

  const activeOption = OPTIONS.find((o) => o.id === selected) ?? OPTIONS[0];

  return (
    <div className="bg-ido-cream">
      {/* Compact Sticky Comparison Bar */}
      <div className="sticky top-[62px] z-40 border-b border-white/12 bg-ido-ink text-ido-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
            <span className="shrink-0 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
              Comparativa Hero:
            </span>
            <div
              role="tablist"
              aria-label="Opciones de Hero para IDO Tech"
              className="flex items-center gap-1.5"
            >
              {OPTIONS.map((opt) => {
                const isSelected = opt.id === selected;
                return (
                  <button
                    key={opt.id}
                    id={`preview-tab-${opt.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`preview-panel-${opt.id}`}
                    onClick={() => setSelected(opt.id)}
                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      isSelected
                        ? "bg-ido-cream font-semibold text-ido-ink"
                        : "bg-white/6 text-ido-bruma hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden items-center gap-1.5 md:flex">
            <button
              type="button"
              onClick={() => setMobileSim(false)}
              aria-pressed={!mobileSim}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                !mobileSim
                  ? "bg-white/16 font-semibold text-white"
                  : "text-ido-bruma/80 hover:text-white"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Escritorio</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileSim(true)}
              aria-pressed={mobileSim}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                mobileSim
                  ? "bg-white/16 font-semibold text-white"
                  : "text-ido-bruma/80 hover:text-white"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simular Mobile 390px</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Stage */}
      <div
        id={`preview-panel-${activeOption.id}`}
        role="tabpanel"
        aria-labelledby={`preview-tab-${activeOption.id}`}
        className={
          mobileSim
            ? "mx-auto max-w-[390px] border-x border-ido-ink/20 bg-ido-cream shadow-ido-lg transition-all"
            : "w-full transition-all"
        }
      >
        <div className="border-b border-ido-ink/10 bg-[#ECEAE3]/70 px-4 py-2 text-center font-mono text-[11px] text-ido-slate">
          Vista activa: <strong className="text-ido-ink">{activeOption.label}</strong>{" "}
          — {activeOption.hint}
        </div>

        {selected === "kinetic" && <HeroKineticCanvas />}
        {selected === "timeline" && <HeroLiveTimeline />}
        {selected === "editorial" && <HeroEditorialTypographic />}

        <ManifestoSection />
      </div>
    </div>
  );
}
