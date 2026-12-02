"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate } from "animejs";
import { ArrowRight } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

const PRESETS = [
  { label: "Código", target: 86 },
  { label: "Fusión 50/50", target: 50 },
  { label: "Diálogo", target: 14 },
] as const;

export function HeroXrayFusion() {
  const [split, setSplit] = useState<number>(50);
  const [sliderFocused, setSliderFocused] = useState(false);
  const splitRef = useRef<number>(50);
  const tweenRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    splitRef.current = split;
  }, [split]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const proxy = { value: 70 };
    setSplit(70);
    tweenRef.current = animate(proxy, {
      value: 50,
      duration: 1350,
      delay: 240,
      ease: "inOutCubic",
      onUpdate: () => {
        setSplit(proxy.value);
      },
    });

    return () => {
      tweenRef.current?.revert();
    };
  }, []);

  const animateSplitTo = (target: number) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    tweenRef.current?.revert();

    if (reducedMotion) {
      setSplit(target);
      return;
    }

    const proxy = { value: splitRef.current };
    tweenRef.current = animate(proxy, {
      value: target,
      duration: 580,
      ease: "outExpo",
      onUpdate: () => {
        setSplit(proxy.value);
      },
    });
  };

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8 lg:pt-16 lg:pb-32">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="font-medium text-ido-terracota-text">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-slate">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: High-Hierarchy Editorial Copy */}
          <div className="lg:col-span-5">
            <h1 className="text-[2.55rem] leading-[1.01] font-semibold tracking-[-0.04em] text-ido-ink sm:text-5xl lg:text-[3.85rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-steel">Lenguaje que convierte.</span>
            </h1>

            <p className="mt-6 text-base leading-[1.65] text-ido-slate sm:text-lg">
              Detrás de cada conversación que cierra una venta existe
              arquitectura técnica real. Deslizá el prisma para ver cómo
              fusionamos código e ingeniería con diálogo calibrado.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center gap-2.5 rounded-lg bg-ido-ink px-6 py-3.5 text-sm font-semibold text-ido-cream transition-colors hover:bg-ido-steel"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-lg border border-ido-ink/20 px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:border-ido-ink hover:bg-ido-ink/[0.03]"
              >
                <span>Explorar prácticas</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive X-Ray Fusion Plaque */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-ido-ink/15 bg-white">
              {/* Top Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ido-ink px-4 py-3 text-ido-cream sm:px-5">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-ido-bruma uppercase">
                  Rayos X · Deslizá el prisma
                </span>

                <div
                  role="group"
                  aria-label="Posiciones rápidas del deslizador de fusión"
                  className="flex items-center gap-1.5"
                >
                  {PRESETS.map((preset) => {
                    const isNear = Math.abs(split - preset.target) < 8;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => animateSplitTo(preset.target)}
                        aria-pressed={isNear}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors ${
                          isNear
                            ? "bg-ido-cream font-semibold text-ido-ink"
                            : "bg-white/8 text-ido-bruma hover:bg-white/16 hover:text-white"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dual-Layer X-Ray Stage */}
              <div className="relative min-h-[350px] touch-pan-y select-none sm:min-h-[375px]">
                {/* BASE LAYER: Human Calibrated Dialogue (White Surface) */}
                <div className="relative z-0 flex min-h-[350px] flex-col justify-between bg-white p-6 sm:min-h-[375px] sm:p-8">
                  <div className="flex items-center justify-between gap-2 border-b border-ido-ink/10 pb-3">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                      Capa visible · Diálogo humano calibrado
                    </span>
                    <span className="font-mono text-[10.5px] text-ido-slate">
                      WhatsApp &amp; IA
                    </span>
                  </div>

                  <div className="my-5 space-y-4">
                    <div className="border-l-2 border-ido-ink/20 pl-4">
                      <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-slate uppercase">
                        Consulta entrante (Nota de voz 0:14)
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ido-ink sm:text-[15px]">
                        “Necesitamos aparecer en Google e IA sin tirar nuestra
                        web en Wix y responder consultas de WhatsApp con nivel.”
                      </p>
                    </div>

                    <div className="border-l-2 border-ido-terracota pl-4">
                      <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-steel uppercase">
                        Respuesta calibrada · IDO Tech
                      </div>
                      <p className="mt-1 font-display text-base leading-snug font-medium text-ido-ink sm:text-lg">
                        “Auditamos tu Wix actual en 3–5 días sin migraciones y
                        calibramos el canal 24/7 para agendar directo con tus
                        decisores.”
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ido-ink/10 pt-3 font-mono text-[11px] font-medium text-ido-steel">
                    <span>Reunión agendada en Google Calendar</span>
                    <span>+20% CRM (Zellart)</span>
                  </div>
                </div>

                {/* CLIPPED OVERLAY LAYER: Structured Programming & Architecture (#0D2630) */}
                <div
                  aria-hidden="true"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-ido-ink p-6 text-white sm:p-8"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-bruma uppercase">
                      [ Capa técnica · Ingeniería IDO Tech
                    </span>
                    <span className="font-mono text-[10.5px] text-ido-terracota-claro">
                      pipeline.ts
                    </span>
                  </div>

                  <div className="my-5 space-y-2 font-mono text-[11.5px] leading-relaxed sm:text-[12.5px]">
                    <div className="text-ido-bruma/60">
                      {"export const idoOpportunityEngine = {"}
                    </div>
                    <div className="pl-3">
                      <span className="text-ido-terracota-claro">schema</span>
                      <span className="text-ido-bruma/70">: </span>
                      <span className="text-white">
                        &quot;JSON-LD + FAQPage + llms.txt&quot;
                      </span>
                      <span className="text-ido-bruma/70">,</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-ido-terracota-claro">
                        cmsMigration
                      </span>
                      <span className="text-ido-bruma/70">: </span>
                      <span className="text-white">false</span>
                      <span className="text-ido-bruma/60">
                        {" "}
                        // Wix / WP nativo
                      </span>
                    </div>
                    <div className="pl-3">
                      <span className="text-ido-terracota-claro">audio</span>
                      <span className="text-ido-bruma/70">: </span>
                      <span className="text-white">
                        whisper.transcribe(&quot;es-AR&quot;)
                      </span>
                      <span className="text-ido-bruma/70">,</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-ido-terracota-claro">
                        linguistics
                      </span>
                      <span className="text-ido-bruma/70">: </span>
                      <span className="text-white">
                        calibrateTone(&quot;B2B_consultivo&quot;)
                      </span>
                      <span className="text-ido-bruma/70">,</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-ido-terracota-claro">crmSync</span>
                      <span className="text-ido-bruma/70">: </span>
                      <span className="text-white">
                        calendar.bookDirect(&quot;socios&quot;)
                      </span>
                    </div>
                    <div className="text-ido-bruma/60">{"};"}</div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono text-[11px] text-ido-bruma">
                    <span>0 migraciones forzadas</span>
                    <span className="text-ido-terracota-claro">
                      Diagnóstico: 3–5 días
                    </span>
                  </div>
                </div>

                {/* Vertical Terracota Prism Divider + Canonical V2 Pro Knob */}
                <div
                  aria-hidden="true"
                  style={{ left: `${split}%` }}
                  className="pointer-events-none absolute inset-y-0 z-20 -ml-px w-[2px] bg-ido-terracota"
                >
                  <div
                    className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ido-terracota bg-ido-cream shadow-ido-md transition-transform ${
                      sliderFocused ? "scale-110 ring-2 ring-ido-steel ring-offset-2" : ""
                    }`}
                  >
                    <BrandIsotype variant="light" size={24} />
                  </div>
                </div>

                {/* Accessible Full-Stage Range Control (Drag + Touch + Keyboard) */}
                <input
                  type="range"
                  min={10}
                  max={90}
                  step={1}
                  value={Math.round(split)}
                  aria-label="Deslizador de fusión entre capa de programación y capa de diálogo humano"
                  onFocus={() => setSliderFocused(true)}
                  onBlur={() => setSliderFocused(false)}
                  onChange={(e) => {
                    tweenRef.current?.revert();
                    setSplit(Number(e.target.value));
                  }}
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              {/* Bottom Hairline Legend */}
              <div className="flex items-center justify-between border-t border-ido-ink/12 bg-[#ECEAE3]/70 px-4 py-2.5 font-mono text-[10.5px] font-medium sm:px-5">
                <span className="text-ido-ink">← [ Capa de Código</span>
                <span className="text-ido-terracota-text">
                  Capa de Diálogo →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
