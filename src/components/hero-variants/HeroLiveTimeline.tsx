"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, createTimer, stagger } from "animejs";
import { ArrowRight, Pause, Play } from "lucide-react";

const VOICE_BARS = [
  0.42, 0.78, 0.55, 0.96, 0.64, 0.88, 0.45, 0.74, 0.92, 0.58, 0.82, 0.48, 0.86,
  0.62, 0.76, 0.44, 0.68, 0.5,
];

const STAGES = [
  {
    id: "01",
    label: "01 · Entrada (WhatsApp · Nota de voz 0:14)",
  },
  {
    id: "02",
    label: "02 · Calibración (IDO Tech · Whisper + Lingüística aplicada)",
  },
  {
    id: "03",
    label: "03 · Conversión (Google Calendar & CRM)",
  },
] as const;

export function HeroLiveTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!playing || reducedMotion) {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${(activeStage + 1) / 3})`;
      }
      return;
    }

    const scope = createScope({ root }).add(() => {
      animate(".hero-voice-bar", {
        scaleY: [0.38, 1.12],
        duration: 540,
        delay: stagger(42, { from: "center" }),
        loop: true,
        alternate: true,
        ease: "inOutSine",
      });

      const cycleTimer = createTimer({
        duration: 3200,
        loop: true,
        onLoop: () => {
          setActiveStage((prev) => (prev + 1) % 3);
        },
      });

      return () => {
        cycleTimer.revert();
      };
    });

    return () => {
      scope.revert();
    };
  }, [playing]);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !playing) {
      bar.style.transform = `scaleX(${(activeStage + 1) / 3})`;
      return;
    }

    const anim = animate(bar, {
      scaleX: [activeStage / 3, (activeStage + 1) / 3],
      duration: 3100,
      ease: "linear",
    });

    return () => {
      anim.revert();
    };
  }, [activeStage, playing]);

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
          <div className="lg:col-span-6">
            <h1 className="text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ido-ink sm:text-5xl lg:text-[4rem]">
              Sistemas que posicionan.
              <br className="hidden sm:block" />{" "}
              <span className="text-ido-steel">Lenguaje que convierte.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.65] text-ido-slate sm:text-lg">
              Detectamos con evidencia dónde tu organización pierde oportunidades
              en Google, motores de IA y WhatsApp, y las convertimos en ventas
              medibles sin migrar tu plataforma.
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

          <div className="lg:col-span-6">
            <div
              ref={rootRef}
              className="rounded-xl border border-ido-ink/12 bg-white/85 p-5 sm:p-7"
            >
              {/* Header Bar + Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ido-ink/10 pb-3.5">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-ido-slate uppercase">
                  Flujo real · WhatsApp &amp; CRM
                </span>

                <div className="flex items-center gap-2">
                  <div
                    role="group"
                    aria-label="Seleccionar etapa de secuencia"
                    className="flex items-center gap-1"
                  >
                    {STAGES.map((st, idx) => {
                      const selected = activeStage === idx;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setPlaying(false);
                            setActiveStage(idx);
                          }}
                          aria-pressed={selected}
                          className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            selected
                              ? "bg-ido-ink text-ido-cream"
                              : "text-ido-slate hover:bg-ido-cream hover:text-ido-ink"
                          }`}
                        >
                          {st.id}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-pressed={playing}
                    aria-label={
                      playing ? "Pausar secuencia" : "Reproducir secuencia"
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-ido-ink/15 px-2.5 py-1 font-mono text-[10.5px] font-medium text-ido-steel transition-colors hover:border-ido-ink hover:text-ido-ink"
                  >
                    {playing ? (
                      <Pause className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Play className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{playing ? "Pausa" : "Play"}</span>
                  </button>
                </div>
              </div>

              {/* 2px AnimeJS Progress Hairline */}
              <div className="h-[2px] w-full overflow-hidden bg-ido-ink/8">
                <div
                  ref={progressRef}
                  className="h-full w-full origin-left bg-ido-terracota"
                />
              </div>

              {/* 3 Real Responsive HTML/CSS Stages */}
              <div className="mt-5 space-y-3.5">
                {/* Stage 01 */}
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStage(0);
                  }}
                  aria-current={activeStage === 0 ? "step" : undefined}
                  className={`block w-full cursor-pointer rounded-lg border p-4 text-left transition-all duration-300 ${
                    activeStage === 0
                      ? "border-ido-steel/45 bg-ido-cream/75 shadow-ido-sm"
                      : "border-ido-ink/10 bg-white/60 hover:border-ido-ink/25 hover:bg-ido-cream/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-ido-terracota-text uppercase">
                      {STAGES[0].label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeStage === 0
                          ? "bg-ido-terracota"
                          : "bg-ido-ink/20"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className="mt-3 flex h-6 items-center gap-1"
                    aria-hidden="true"
                  >
                    {VOICE_BARS.map((scale, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${Math.round(scale * 22)}px` }}
                        className={`hero-voice-bar w-1 origin-center rounded-sm ${
                          idx % 4 === 0 ? "bg-ido-terracota" : "bg-ido-steel/75"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ido-ink sm:text-sm">
                    “Hola, tenemos el sitio en Wix y queremos mejorar Google y
                    WhatsApp sin rehacer todo.”
                  </p>
                </button>

                {/* Stage 02 */}
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStage(1);
                  }}
                  aria-current={activeStage === 1 ? "step" : undefined}
                  className={`block w-full cursor-pointer rounded-lg border p-4 text-left transition-all duration-300 ${
                    activeStage === 1
                      ? "border-ido-steel/45 bg-ido-cream/75 shadow-ido-sm"
                      : "border-ido-ink/10 bg-white/60 hover:border-ido-ink/25 hover:bg-ido-cream/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-ido-steel uppercase">
                      {STAGES[1].label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeStage === 1
                          ? "bg-ido-terracota"
                          : "bg-ido-ink/20"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed font-medium text-ido-ink sm:text-sm">
                    Trabajamos directo sobre Wix sin migraciones forzadas.
                    Empezamos con un diagnóstico con evidencia en 3–5 días.
                  </p>
                </button>

                {/* Stage 03 */}
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStage(2);
                  }}
                  aria-current={activeStage === 2 ? "step" : undefined}
                  className={`block w-full cursor-pointer rounded-lg border p-4 text-left text-ido-cream transition-all duration-300 ${
                    activeStage === 2
                      ? "border-ido-terracota/70 bg-ido-ink shadow-ido-sm"
                      : "border-transparent bg-ido-ink/90 hover:bg-ido-ink"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-ido-terracota-claro uppercase">
                      {STAGES[2].label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeStage === 2
                          ? "bg-ido-terracota"
                          : "bg-white/25"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed font-medium text-white sm:text-sm">
                    Diagnóstico agendado con dirección · Seguimiento trazable en
                    CRM (+20% caso Zellart)
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
