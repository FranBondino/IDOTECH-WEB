"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { HeroMonolithBridge } from "./HeroMonolithBridge";
import { HeroXrayFusion } from "./HeroXrayFusion";
import { ManifestoSection } from "../ManifestoSection";
import { ServicesEditorialSection } from "../ServicesEditorialSection";
import { AboutTeamSection } from "../AboutTeamSection";

type VariantId = "b" | "d";

const OPTIONS: Array<{ id: VariantId; label: string; hint: string }> = [
  {
    id: "b",
    label: "Opción B · Monolito Oscuro #0D2630 (Puente V2 Pro)",
    hint: "Portada DeepMind/Neuralink + haz horizontal animado + 3 escenarios interactivos",
  },
  {
    id: "d",
    label: "Opción D · Lente Rayos-X Interactivo (Código ↔ Diálogo)",
    hint: "Deslizá el prisma IDO Tech para comparar código real y diálogo calibrado",
  },
];

export function HeroPreviewSwitcher() {
  const [selected, setSelected] = useState<VariantId>("b");
  const [mobileSim, setMobileSim] = useState(false);
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("v");
    if (v === "b" || v === "d") {
      setSelected(v);
    }
    if (params.get("embed") === "1") {
      setIsEmbed(true);
    }
  }, []);

  const activeOption = OPTIONS.find((o) => o.id === selected) ?? OPTIONS[0];

  const renderHero = () => {
    return selected === "d" ? <HeroXrayFusion /> : <HeroMonolithBridge />;
  };

  if (isEmbed) {
    return (
      <div className="bg-ido-cream">
        {renderHero()}
        <ManifestoSection />
        <ServicesEditorialSection />
        <AboutTeamSection showDirectoryLink />
      </div>
    );
  }

  return (
    <div className="bg-ido-cream">
      {/* Compact Sticky Comparison Bar */}
      <div className="sticky top-[62px] z-40 border-b border-white/12 bg-ido-ink text-ido-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
            <span className="shrink-0 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
              Finalistas Stitch + anime.js:
            </span>
            <div
              role="tablist"
              aria-label="Comparativa finalista entre Opción B y Opción D"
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
              <span>Mobile real 390px</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Stage */}
      <div
        id={`preview-panel-${activeOption.id}`}
        role="tabpanel"
        aria-labelledby={`preview-tab-${activeOption.id}`}
        className="w-full"
      >
        <div className="border-b border-ido-ink/10 bg-[#ECEAE3]/70 px-4 py-2 text-center font-mono text-[11px] text-ido-slate">
          Finalista activo:{" "}
          <strong className="text-ido-ink">{activeOption.label}</strong> —{" "}
          {activeOption.hint}
        </div>

        {mobileSim ? (
          <div className="bg-[#E6E3DB] py-10">
            <div className="mx-auto w-[390px] overflow-hidden rounded-2xl border border-ido-ink/20 bg-ido-cream shadow-ido-lg">
              <iframe
                key={selected}
                title={`Vista móvil 390px — ${activeOption.label}`}
                src={`/preview-hero?embed=1&v=${selected}`}
                className="block h-[780px] w-[390px] border-0"
              />
            </div>
          </div>
        ) : (
          <>
            {renderHero()}
            <ManifestoSection />
            <ServicesEditorialSection />
            <AboutTeamSection showDirectoryLink />
          </>
        )}
      </div>
    </div>
  );
}
