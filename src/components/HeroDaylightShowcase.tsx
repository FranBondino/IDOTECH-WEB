"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck2, Check, Globe2, MessageSquareText, Pause, Play } from "lucide-react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const WAVEFORM = [9, 17, 12, 22, 15, 24, 10, 19, 21, 13, 18, 11, 20, 14, 16, 8];

export function HeroDaylightShowcase() {
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const animateWave = playing && !reduced;

  return (
    <div className="relative mx-auto max-w-lg lg:max-w-none">
      {/* Top Elevated Card: WhatsApp 24/7 Voice-Note Calibration */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
        className="relative z-10 rounded-xl border border-ido-line/90 bg-white p-5 shadow-ido-lg sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ido-mist text-ido-steel">
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-sm font-semibold text-ido-ink">
                Canal WhatsApp B2B
              </div>
              <div className="text-xs text-ido-slate">
                Whisper + Calibración lingüística
              </div>
            </div>
          </div>

          <span className="rounded-lg bg-ido-mist px-2.5 py-1 font-mono text-[11px] font-medium text-ido-steel">
            24/7 Activo
          </span>
        </div>

        {/* Interactive Voice-Note Row */}
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-ido-cream px-3.5 py-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={
              playing
                ? "Pausar animación de audio WhatsApp"
                : "Reproducir animación de audio WhatsApp"
            }
            aria-pressed={playing}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ido-steel text-white transition-colors hover:bg-ido-steel-hover"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>

          <div
            className="flex h-6 flex-1 items-center gap-[3.5px]"
            aria-hidden="true"
          >
            {WAVEFORM.map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: h }}
                animate={
                  animateWave
                    ? {
                        height: [
                          h,
                          Math.max(6, 24 - h),
                          Math.min(22, h + 4),
                          h,
                        ],
                      }
                    : { height: h }
                }
                transition={
                  animateWave
                    ? {
                        repeat: Infinity,
                        duration: 1.2 + (i % 4) * 0.2,
                        delay: i * 0.05,
                        ease: "easeInOut",
                      }
                    : { duration: 0 }
                }
                className={`w-[3px] rounded-sm ${
                  i % 4 === 0 ? "bg-ido-terracota" : "bg-ido-steel/70"
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-xs font-medium text-ido-slate">
            0:18
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-ido-ink">
            <CalendarCheck2
              className="h-4 w-4 text-ido-terracota-text"
              aria-hidden="true"
            />
            <span>Reunión agendada en Google Calendar</span>
          </span>
          <span className="font-mono font-semibold text-ido-steel">
            +20% CRM (Zellart)
          </span>
        </div>
      </motion.div>

      {/* Bottom Overlapping Card: SEO + GEO Visibility Curve */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, delay: 0.24, ease: EDITORIAL_EASE }}
        className="relative z-20 -mt-3 rounded-xl border border-ido-line/90 bg-white p-5 shadow-ido-lg sm:ml-10 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-ido-ink">
            <span
              className="h-2 w-2 rounded-sm bg-ido-terracota"
              aria-hidden="true"
            />
            <span>SEO + GEO · Sin migraciones</span>
          </div>
          <span className="rounded-lg bg-ido-warm-bg px-2.5 py-1 text-[11px] font-medium text-ido-terracota-text">
            Wix · WordPress · Sitio Propio
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-ido-ink sm:text-[15px]">
          <Globe2 className="h-4 w-4 shrink-0 text-ido-steel" aria-hidden="true" />
          <span>Indexable en Google · Citable en ChatGPT y Gemini</span>
        </div>

        {/* Clean SVG Sparkline */}
        <div className="mt-3">
          <svg
            viewBox="0 0 360 66"
            className="h-14 w-full overflow-visible"
            role="img"
            aria-label="Curva de saneamiento técnico y visibilidad orgánica verificable"
          >
            <defs>
              <linearGradient id="idoDaylightCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B4353" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1B4353" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 4 54 C 70 52, 130 46, 188 34 C 244 22, 296 15, 348 11 L 348 62 L 4 62 Z"
              fill="url(#idoDaylightCurveFill)"
            />
            <motion.path
              d="M 4 54 C 70 52, 130 46, 188 34 C 244 22, 296 15, 348 11"
              fill="none"
              stroke="#1B4353"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: EDITORIAL_EASE }}
            />
            <circle cx="348" cy="11" r="5" fill="#FAD3C8" />
            <circle cx="348" cy="11" r="3" fill="#E06D53" />
          </svg>

          <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-ido-slate">
            <span>Diagnóstico (3–5 días)</span>
            <span className="inline-flex items-center gap-1 text-ido-steel">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Visibilidad orgánica medible</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
