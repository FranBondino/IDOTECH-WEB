"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { HeroFusionSplit } from "./HeroFusionSplit";
import { HeroMonolithBridge } from "./HeroMonolithBridge";
import { HeroAnthropicEditorial } from "./HeroAnthropicEditorial";
import { HeroXrayFusion } from "./HeroXrayFusion";
import { ManifestoSection } from "../ManifestoSection";

type VariantId = "split" | "monolith" | "editorial" | "xray";

const VALID_VARIANTS = new Set<VariantId>([
  "split",
  "monolith",
  "editorial",
  "xray",
]);

const OPTIONS: Array<{ id: VariantId; label: string; hint: string }> = [
  {
    id: "split",
    label: "01 · Split 50/50 (Código × Diálogo)",
    hint: "Contraste arquitectónico #0D2630 vs #F7F5F0 con fusión en vivo",
  },
  {
    id: "monolith",
    label: "02 · Monolito Oscuro (Puente V2 Pro)",
    hint: "Portada full-bleed #0D2630 + puente horizontal de 12 columnas",
  },
  {
    id: "editorial",
    label: "03 · Editorial Monumental (Anthropic)",
    hint: "Tipografía 5.15rem sobre papel cálido con [ y V2 Pro integrados",
  },
  {
    id: "xray",
    label: "04 · Lente Rayos-X (Código ↔ Diálogo)",
    hint: "Deslizá el prisma IDO Tech para comparar ingeniería y diálogo",
  },
];

export function HeroPreviewSwitcher() {
  const [selected, setSelected] = useState<VariantId>("split");
  const [mobileSim, setMobileSim] = useState(false);
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get("v") as VariantId | null;
    if (v && VALID_VARIANTS.has(v)) {
      setSelected(v);
    }
    if (params.get("embed") === "1") {
      setIsEmbed(true);
    }
  }, []);

  const activeOption = OPTIONS.find((o) => o.id === selected) ?? OPTIONS[0];

  const renderHero = () => {
    switch (selected) {
      case "monolith":
        return <HeroMonolithBridge />;
      case "editorial":
        return <HeroAnthropicEditorial />;
      case "xray":
        return <HeroXrayFusion />;
      case "split":
      default:
        return <HeroFusionSplit />;
    }
  };

  if (isEmbed) {
    return (
      <div className="bg-ido-cream">
        {renderHero()}
        <ManifestoSection />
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
              4 Conceptos Hero:
            </span>
            <div
              role="tablist"
              aria-label="Conceptos de Hero para IDO Tech"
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
          Concepto activo: <strong className="text-ido-ink">{activeOption.label}</strong>{" "}
          — {activeOption.hint}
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
          </>
        )}
      </div>
    </div>
  );
}
