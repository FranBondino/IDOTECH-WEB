"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Mic,
  Pause,
  Play,
  Search,
  TrendingDown,
} from "lucide-react";
import { BrandIsotype } from "./BrandLogo";
import { EDITORIAL_EASE } from "./MotionPrimitives";

type SceneId = "seo-geo" | "whatsapp" | "finops";

interface StoryScene {
  id: SceneId;
  tab: string;
  coreLabel: string;
  outcomeEyebrow: string;
  outcomeTitle: string;
}

const SCENES: StoryScene[] = [
  {
    id: "seo-geo",
    tab: "01 · SEO + IA",
    coreLabel: "IDO Tech · Schema JSON-LD + Contenido citable (0 migraciones)",
    outcomeEyebrow: "RESULTADO VERIFICABLE · GOOGLE · CHATGPT · GEMINI",
    outcomeTitle:
      "Tu negocio queda estructurado, verificable y citable sin rehacer tu web actual.",
  },
  {
    id: "whatsapp",
    tab: "02 · WhatsApp 24/7",
    coreLabel: "IDO Tech · Whisper transcribe + Calibración sociolingüística",
    outcomeEyebrow: "RESPUESTA EN 4 SEGUNDOS · +20% CRM (ZELLART)",
    outcomeTitle:
      "Responde con el tono real de tu empresa, califica el lead y agenda en Google Calendar.",
  },
  {
    id: "finops",
    tab: "03 · FinOps IA",
    coreLabel: "IDO Tech · Model Routing 80/20 + Batch API nocturno",
    outcomeEyebrow: "RENTABILIDAD MEDIBLE · -88% TCO",
    outcomeTitle:
      "Ahorro de $1.056 USD/mes · Criterio técnico propio con simuladores en vivo.",
  },
];

const EQ_PATTERN = [8, 16, 11, 20, 14, 22, 9, 18, 21, 12, 17, 10, 19, 13, 15, 7];

function SpineConnector({ animate }: { animate: boolean }) {
  return (
    <div
      className="relative mx-auto h-5 w-px overflow-hidden bg-white/20"
      aria-hidden="true"
    >
      {animate && (
        <motion.span
          initial={{ y: -8 }}
          animate={{ y: 22 }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: "linear",
          }}
          className="absolute top-0 left-0 h-2 w-px bg-ido-terracota"
        />
      )}
    </div>
  );
}

function SceneIcon({ id }: { id: SceneId }) {
  if (id === "seo-geo") {
    return <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  if (id === "whatsapp") {
    return <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
  return <TrendingDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
}

export function HeroStoryStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const shouldCycle = !paused && !hovered && !reduced;
  const flowAnimated = !paused && !reduced;
  const activeScene = SCENES[activeIdx];

  useEffect(() => {
    if (!shouldCycle) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SCENES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [shouldCycle]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((idx + 1) % SCENES.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((idx - 1 + SCENES.length) % SCENES.length);
    }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="overflow-hidden rounded-[4px] border border-ido-bruma/25 bg-ido-ink bg-dot-grid-dark text-white shadow-ido-lg"
    >
      {/* Top 3-Scene Tabs */}
      <div
        role="tablist"
        aria-label="Escenas de arquitectura IDO Tech"
        className="grid grid-cols-3 divide-x divide-white/12 border-b border-white/12 bg-black/25"
      >
        {SCENES.map((scene, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative flex items-center justify-center gap-1.5 px-2.5 py-3 font-mono text-[11px] font-medium transition-colors sm:px-3.5 sm:text-xs ${
                selected
                  ? "bg-ido-steel/45 font-semibold text-white"
                  : "text-ido-bruma/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <SceneIcon id={scene.id} />
              <span className="truncate">{scene.tab}</span>

              {selected && (
                <motion.span
                  key={shouldCycle ? `progress-${activeIdx}` : `static-${activeIdx}`}
                  initial={shouldCycle ? { scaleX: 0 } : { scaleX: 1 }}
                  animate={{ scaleX: 1 }}
                  transition={
                    shouldCycle
                      ? { duration: 5, ease: "linear" }
                      : { duration: 0 }
                  }
                  className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-ido-terracota"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main 3-Tier Vertical Pipeline Stage */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          >
            {/* TIER 1: REAL INPUT */}
            {activeScene.id === "seo-geo" && (
              <div className="rounded-[3px] border border-white/15 bg-[#081920] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                  <span>Consulta real · Google y ChatGPT</span>
                  <span className="text-ido-bruma/75">Búsqueda B2B</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5 rounded-[2px] border border-white/15 bg-black/35 px-3 py-2.5">
                  <Search
                    className="h-4 w-4 shrink-0 text-ido-bruma"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-white sm:text-[13px]">
                    “Consultora SEO, GEO y WhatsApp B2B en Rosario”
                  </span>
                  {flowAnimated && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1.05 }}
                      className="inline-block h-3.5 w-[2px] shrink-0 bg-ido-terracota"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            )}

            {activeScene.id === "whatsapp" && (
              <div className="rounded-[3px] border border-white/15 bg-[#081920] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                  <span>Audio de WhatsApp · 22:14 hs</span>
                  <span className="text-ido-bruma/75">Nota de voz</span>
                </div>
                <div className="mt-2.5 flex items-center gap-3 rounded-[2px] border border-white/15 bg-black/35 px-3 py-2.5">
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-ido-terracota text-ido-ink"
                    aria-hidden="true"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                  <div
                    className="flex h-6 flex-1 items-center gap-[3px]"
                    aria-hidden="true"
                  >
                    {EQ_PATTERN.map((h, i) => (
                      <motion.span
                        key={i}
                        initial={{ height: h }}
                        animate={
                          flowAnimated
                            ? {
                                height: [
                                  h,
                                  Math.max(5, 24 - h),
                                  Math.min(22, h + 4),
                                  h,
                                ],
                              }
                            : { height: h }
                        }
                        transition={
                          flowAnimated
                            ? {
                                repeat: Infinity,
                                duration: 1.15 + (i % 4) * 0.18,
                                delay: i * 0.05,
                                ease: "easeInOut",
                              }
                            : { duration: 0 }
                        }
                        className={`w-[3px] rounded-[1px] ${
                          i % 3 === 0 ? "bg-ido-terracota" : "bg-ido-bruma/75"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-semibold text-ido-bruma">
                    0:18
                  </span>
                </div>
                <p className="mt-2 text-xs text-ido-bruma/85">
                  “Hola, quería saber costos y disponibilidad para nuestro equipo...”
                </p>
              </div>
            )}

            {activeScene.id === "finops" && (
              <div className="rounded-[3px] border border-white/15 bg-[#081920] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                  <span>Escenario inicial · Sin routing</span>
                  <span className="font-semibold text-white">$1.200 USD/mes</span>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-ido-bruma">
                    <span>100% consultas enviadas a modelo premium</span>
                    <span className="font-mono text-[11px]">100k/mes</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-[2px] bg-white/10">
                    <div className="h-full w-full bg-white/28" />
                  </div>
                </div>
              </div>
            )}

            {/* CONNECTOR 1 */}
            <SpineConnector animate={flowAnimated} />

            {/* TIER 2: CENTER IDO TECH CORE */}
            <div className="flex items-center gap-3 rounded-[3px] border border-ido-terracota/55 bg-[#12313D] px-3.5 py-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-white/15 bg-[#081920]">
                <BrandIsotype variant="dark" size={20} />
              </span>
              <span className="text-xs font-semibold text-white sm:text-[13px]">
                {activeScene.coreLabel}
              </span>
            </div>

            {/* CONNECTOR 2 */}
            <SpineConnector animate={flowAnimated} />

            {/* TIER 3: VERIFIABLE OUTCOME */}
            <div className="rounded-[3px] border border-ido-bruma/30 bg-[#081920] p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-ido-terracota-claro uppercase">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{activeScene.outcomeEyebrow}</span>
              </div>

              {activeScene.id === "seo-geo" && (
                <>
                  <p className="mt-2 text-sm font-semibold leading-snug text-white">
                    {activeScene.outcomeTitle}
                  </p>
                  <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px] text-ido-bruma">
                        <span>Indexación técnica</span>
                        <span className="text-white">100%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-[2px] bg-white/12">
                        <motion.div
                          initial={reduced ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                          className="h-full w-full origin-left bg-ido-bruma"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px] text-ido-bruma">
                        <span>Entidad citable IA</span>
                        <span className="text-ido-terracota-claro">Verificada</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-[2px] bg-white/12">
                        <motion.div
                          initial={reduced ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.72,
                            delay: 0.1,
                            ease: EDITORIAL_EASE,
                          }}
                          className="h-full w-full origin-left bg-ido-terracota"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeScene.id === "whatsapp" && (
                <>
                  <p className="mt-2 text-sm font-semibold leading-snug text-white">
                    {activeScene.outcomeTitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["Audio → Texto", "Tono humano", "Lead en CRM"].map(
                      (chip) => (
                        <span
                          key={chip}
                          className="rounded-[2px] border border-ido-bruma/30 bg-ido-steel/45 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ido-bruma"
                        >
                          {chip}
                        </span>
                      )
                    )}
                  </div>
                </>
              )}

              {activeScene.id === "finops" && (
                <>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-ido-bruma">
                      Con Model Routing 80/20 + Batch API
                    </span>
                    <strong className="font-mono text-base font-semibold text-white">
                      $144 USD/mes
                    </strong>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-[2px] bg-white/10">
                    <motion.div
                      initial={reduced ? false : { scaleX: 1 }}
                      animate={{ scaleX: 0.12 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.12,
                        ease: EDITORIAL_EASE,
                      }}
                      className="h-full w-full origin-left bg-gradient-to-r from-ido-bruma to-ido-terracota"
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ido-bruma/90">
                    {activeScene.outcomeTitle}
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 bg-black/25 px-5 py-2.5 font-mono text-[11px] text-ido-bruma">
        <span>
          Escena 0{activeIdx + 1} / 03 · Sistema + Lenguaje
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-ido-bruma transition-colors hover:border-white/40 hover:text-white"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Reanudar</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pausar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
