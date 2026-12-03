"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight, CalendarDays, CheckCircle2, GripVertical } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

const PRESETS = [
  { id: "code", label: "Código", target: 88 },
  { id: "fusion", label: "Fusión 50/50", target: 50 },
  { id: "dialogue", label: "Diálogo", target: 12 },
] as const;

export function HeroXrayFusion() {
  const [split, setSplit] = useState<number>(50);
  const [sliderFocused, setSliderFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const splitRef = useRef<number>(50);
  const tweenRef = useRef<ReturnType<typeof animate> | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    splitRef.current = split;
  }, [split]);

  // Tactile anime.js entrance + introductory prism sweep demonstrating X-Ray fusion
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".xray-hero-reveal", {
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 540,
        delay: stagger(65),
        ease: "outExpo",
      });
    });

    const proxy = { value: 68 };
    setSplit(68);
    tweenRef.current = animate(proxy, {
      value: 50,
      duration: 1250,
      delay: 260,
      ease: "inOutCubic",
      onUpdate: () => {
        setSplit(proxy.value);
      },
    });

    return () => {
      scope.revert();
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
      duration: 560,
      ease: "outExpo",
      onUpdate: () => {
        setSplit(proxy.value);
      },
    });
  };

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 Columns: Monumental Quiet Editorial Power */}
          <div className="flex min-w-0 flex-col items-start lg:col-span-5">
            <div className="xray-hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full bg-[#EFECE5] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-ido-terracota"
              />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                IDO Tech — Ingeniería de Oportunidades
              </span>
            </div>

            <h1 className="xray-hero-reveal text-[2.6rem] leading-[1.03] font-bold tracking-[-0.035em] text-ido-ink sm:text-5xl lg:text-[4.15rem]">
              Sistemas que posicionan. Lenguaje que convierte.
            </h1>

            <p className="xray-hero-reveal mt-6 max-w-xl text-base leading-[1.65] text-ido-slate sm:text-[17px]">
              Posicionamiento SEO en Google y en IA (GEO), automatizaciones
              WhatsApp 24/7 con audios, desarrollo a medida, Inglés ESP para
              mandos y equipos productivos, y Formación IT &amp; IA para aumentar
              visibilidad, confiabilidad, más clientes, más ventas y
              rentabilidad.
            </p>

            <div className="xray-hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-ido-ink px-6 py-3.5 text-sm font-semibold text-white shadow-ido-md transition-colors hover:bg-ido-steel"
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#equipo"
                className="inline-flex items-center gap-2.5 text-xs font-medium text-ido-slate transition-colors hover:text-ido-ink"
              >
                <span className="flex -space-x-2">
                  <img
                    src="/images/team/francisco-bondino.jpg"
                    alt="Ing. Francisco Bondino"
                    width={30}
                    height={30}
                    className="h-7 w-7 rounded-full border-2 border-ido-cream object-cover object-top"
                  />
                  <img
                    src="/images/team/jorgelina-avatar.jpg"
                    alt="Lic. Jorgelina Vernuccio"
                    width={30}
                    height={30}
                    className="h-7 w-7 rounded-full border-2 border-ido-cream object-cover object-top"
                  />
                </span>
                <span className="font-mono text-[11px]">
                  Trato directo con socios · sin intermediarios
                </span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Tactile Interactive X-Ray Fusion Lens */}
          <div className="xray-hero-reveal flex w-full min-w-0 flex-col lg:col-span-7">
            {/* Top Pill Preset Selector + Drag Hint */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div
                role="group"
                aria-label="Modo de visualización del lente"
                className="inline-flex items-center gap-1 rounded-full bg-[#EFECE5] p-1"
              >
                {PRESETS.map((preset, idx) => {
                  const isActive = Math.abs(split - preset.target) < 8;
                  return (
                    <React.Fragment key={preset.id}>
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-xs text-ido-ink/25 select-none"
                        >
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => animateSplitTo(preset.target)}
                        aria-pressed={isActive}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-white text-ido-ink shadow-ido-sm"
                            : "text-ido-slate hover:text-ido-ink"
                        }`}
                      >
                        {preset.label}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>

              <span className="hidden items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.14em] text-ido-slate uppercase sm:inline-flex">
                <GripVertical
                  className="h-3.5 w-3.5 text-ido-terracota-text"
                  aria-hidden="true"
                />
                <span>Arrastrar lente</span>
              </span>
            </div>

            {/* X-Ray Fusion Lens Plaque */}
            <div className="relative h-[435px] w-full overflow-hidden rounded-2xl border border-ido-ink/10 bg-white shadow-ido-lg touch-pan-y select-none sm:h-[470px]">
              {/* BASE LAYER (RIGHT SIDE): Pristine Warm White — Calibrated Human Dialogue */}
              <div className="absolute inset-0 flex flex-col justify-between bg-white p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-ido-terracota"
                    />
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ido-steel uppercase">
                      Capa Humana · WhatsApp B2B
                    </span>
                  </div>
                  <span className="rounded-full bg-ido-warm-bg px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-ido-terracota-text uppercase">
                    Calibrado
                  </span>
                </div>

                <div className="my-auto ml-auto flex w-full max-w-[420px] flex-col gap-3.5">
                  <div className="rounded-xl border border-ido-ink/6 bg-[#F5F3EE] p-4 sm:p-5">
                    <p className="text-[13.5px] leading-relaxed text-ido-ink sm:text-[15px]">
                      “Escuché tu audio: primero auditamos si podemos optimizar
                      tu web actual o si conviene migrar. Empezamos con un
                      diagnóstico con evidencia en menos de una semana.”
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-ido-ink/8 bg-white p-3.5 shadow-ido-md sm:p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ido-mist text-ido-ink sm:h-10 sm:w-10">
                        <CalendarDays className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-ido-ink sm:text-sm">
                          Reunión confirmada · Google Calendar
                        </p>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="flex shrink-0 -space-x-1.5">
                            <img
                              src="/images/team/francisco-bondino.jpg"
                              alt=""
                              aria-hidden="true"
                              width={18}
                              height={18}
                              className="h-4 w-4 rounded-full border border-white object-cover object-top"
                            />
                            <img
                              src="/images/team/jorgelina-avatar.jpg"
                              alt=""
                              aria-hidden="true"
                              width={18}
                              height={18}
                              className="h-4 w-4 rounded-full border border-white object-cover object-top"
                            />
                          </span>
                          <p className="truncate text-[11.5px] text-ido-slate sm:text-xs">
                            Diagnóstico con socios · IDO Tech
                          </p>
                        </div>
                      </div>
                    </div>
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-ido-terracota-text"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="inline-flex items-center rounded-lg bg-ido-mist px-3 py-1.5 font-mono text-xs font-bold text-ido-ink">
                    +20% CRM · Zellart
                  </div>
                  <span className="font-mono text-[11px] text-ido-slate">
                    Atención 24/7 · Diagnóstico &lt; 1 semana
                  </span>
                </div>
              </div>

              {/* CLIPPED OVERLAY LAYER (LEFT SIDE): Deep Petroleum #0D2630 X-Ray Architecture */}
              <div
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-ido-ink p-5 text-white sm:p-8"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-ido-terracota" />
                    <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ido-bruma uppercase">
                      X-Ray · Arquitectura
                    </span>
                  </div>
                  <span className="rounded-full bg-ido-steel/55 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#F7F5F0] uppercase">
                    JSON-LD + Whisper
                  </span>
                </div>

                <div className="my-auto overflow-hidden font-mono text-[11.5px] leading-[1.68] text-ido-bruma sm:text-[13px]">
                  <div className="mb-1 text-ido-bruma/65">
                    {"// Schema.org & GEO Indexing"}
                  </div>
                  <div>
                    <span className="text-ido-terracota-claro">
                      &quot;@context&quot;
                    </span>
                    :{" "}
                    <span className="text-white">
                      &quot;https://schema.org&quot;
                    </span>
                    ,
                  </div>
                  <div>
                    <span className="text-ido-terracota-claro">
                      &quot;cmsMigration&quot;
                    </span>
                    :{" "}
                    <span className="font-semibold text-ido-terracota-claro">
                      false
                    </span>
                    ,
                  </div>

                  <div className="mt-3 text-ido-bruma/65">
                    {"// Audio-to-Intent Pipeline"}
                  </div>
                  <div>
                    <span className="text-ido-bruma">whisper</span>.
                    <span className="text-white">transcribe</span>(audio, {"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-ido-terracota-claro">lang</span>:{" "}
                    <span className="text-white">&quot;es-AR&quot;</span>
                  </div>
                  <div>{"});"}</div>

                  <div className="mt-3 text-ido-bruma/65">
                    {"// Linguistic Calibration"}
                  </div>
                  <div>
                    <span className="text-ido-bruma">calibrateTone</span>({"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-ido-terracota-claro">rigor</span>:{" "}
                    <span className="text-white">&quot;B2B&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-ido-terracota-claro">crm</span>:{" "}
                    <span className="text-white">&quot;Zellart&quot;</span>
                  </div>
                  <div>{"});"}</div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 font-mono text-[11px]">
                  <span className="text-ido-bruma/75">
                    index_status: 200 OK
                  </span>
                  <span className="text-ido-terracota-claro">
                    Diagnóstico: &lt; 1 semana
                  </span>
                </div>
              </div>

              {/* Vertical Terracota Prism Divider + Canonical V2 Pro Tactile Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${split}%` }}
                className="pointer-events-none absolute inset-y-0 z-20 -ml-px w-[2px] bg-ido-terracota"
              >
                <div
                  className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ido-ink/10 bg-white shadow-ido-lg transition-transform duration-150 ${
                    dragging || sliderFocused
                      ? "scale-110 ring-2 ring-ido-steel ring-offset-2"
                      : ""
                  }`}
                >
                  <BrandIsotype variant="light" size={24} />
                </div>
              </div>

              {/* Accessible Full-Stage Drag, Touch & Keyboard Slider */}
              <input
                type="range"
                min={8}
                max={92}
                step={1}
                value={Math.round(split)}
                aria-label="Deslizador de fusión entre capa de código y capa de diálogo humano"
                aria-valuetext={`${Math.round(split)}% código y ${Math.round(100 - split)}% diálogo`}
                onFocus={() => setSliderFocused(true)}
                onBlur={() => setSliderFocused(false)}
                onPointerDown={() => setDragging(true)}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
                onChange={(e) => {
                  tweenRef.current?.revert();
                  setSplit(Number(e.target.value));
                }}
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
