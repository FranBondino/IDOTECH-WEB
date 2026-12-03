"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const CORE_BARS = [
  { x: 205, baseH: 14, altH: 26, accent: false },
  { x: 213, baseH: 28, altH: 16, accent: true },
  { x: 221, baseH: 20, altH: 34, accent: false },
  { x: 229, baseH: 36, altH: 22, accent: true },
  { x: 237, baseH: 18, altH: 30, accent: false },
  { x: 245, baseH: 26, altH: 14, accent: false },
  { x: 253, baseH: 14, altH: 24, accent: true },
];

export function HeroArchitecturalDiagram() {
  const [playing, setPlaying] = useState(true);
  const reduced = useReducedMotion();
  const animateBars = playing && !reduced;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
      className="relative mx-auto max-w-lg border border-ido-ink/14 bg-[#F2EFE8] p-5 sm:p-7 lg:max-w-none"
    >
      {/* Subtle Architectural Corner Crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:bg-ido-ink/35 after:absolute after:top-0 after:left-1/2 after:h-full after:w-px after:bg-ido-ink/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-3 w-3 before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:bg-ido-ink/35 after:absolute after:top-0 after:left-1/2 after:h-full after:w-px after:bg-ido-ink/35"
      />

      {/* Diagram Header */}
      <div className="flex items-center justify-between gap-3 border-b border-ido-ink/10 pb-3.5">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-ido-slate uppercase">
          SISTEMA IDO TECH · ARQUITECTURA DE CONVERSIÓN
        </span>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          aria-label={
            playing
              ? "Pausar animación del diagrama"
              : "Activar animación del diagrama"
          }
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-wider text-ido-steel uppercase transition-colors hover:text-ido-ink"
        >
          {playing ? (
            <Pause className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Play className="h-3 w-3" aria-hidden="true" />
          )}
          <span>{playing ? "Activo" : "Pausado"}</span>
        </button>
      </div>

      {/* Pure Geometric Vector Schematic (Zero masks) */}
      <div className="mt-4">
        <svg
          viewBox="0 0 440 360"
          className="h-auto w-full"
          role="img"
          aria-label="Diagrama arquitectónico del sistema IDO Tech: demanda en Google e IA procesada por ingeniería y lingüística hacia conversión en WhatsApp y CRM"
        >
          {/* Stratum Guide Hairlines */}
          <line
            x1="12"
            y1="24"
            x2="428"
            y2="24"
            stroke="#0D2630"
            strokeOpacity="0.08"
            strokeDasharray="2 4"
          />
          <line
            x1="12"
            y1="112"
            x2="428"
            y2="112"
            stroke="#0D2630"
            strokeOpacity="0.08"
            strokeDasharray="2 4"
          />
          <line
            x1="12"
            y1="252"
            x2="428"
            y2="252"
            stroke="#0D2630"
            strokeOpacity="0.08"
            strokeDasharray="2 4"
          />

          {/* STRATUM 01 — DEMANDA */}
          <text
            x="16"
            y="18"
            fill="#475D66"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            01 · DEMANDA
          </text>

          {/* 3 Demand Input Nodes */}
          <g>
            <rect
              x="16"
              y="40"
              width="124"
              height="34"
              fill="#F7F5F0"
              stroke="#0D2630"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx="30" cy="57" r="2.5" fill="#1B4353" />
            <text
              x="40"
              y="60.5"
              fill="#0D2630"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              letterSpacing="0.8"
            >
              GOOGLE SEARCH
            </text>

            <rect
              x="158"
              y="40"
              width="124"
              height="34"
              fill="#F7F5F0"
              stroke="#0D2630"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx="172" cy="57" r="2.5" fill="#E06D53" />
            <text
              x="182"
              y="60.5"
              fill="#0D2630"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              letterSpacing="0.8"
            >
              CHATGPT &amp; GEMINI
            </text>

            <rect
              x="300"
              y="40"
              width="124"
              height="34"
              fill="#F7F5F0"
              stroke="#0D2630"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx="314" cy="57" r="2.5" fill="#1B4353" />
            <text
              x="324"
              y="60.5"
              fill="#0D2630"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              letterSpacing="0.8"
            >
              SITIO ACTUAL
            </text>
          </g>

          {/* Precision Convergence Paths */}
          <path
            d="M 78 74 L 78 96 Q 78 104 86 104 L 212 104 Q 220 104 220 112 L 220 128"
            fill="none"
            stroke="#1B4353"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <line
            x1="220"
            y1="74"
            x2="220"
            y2="128"
            stroke="#E06D53"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <path
            d="M 362 74 L 362 96 Q 362 104 354 104 L 228 104 Q 220 104 220 112"
            fill="none"
            stroke="#1B4353"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* STRATUM 02 — NÚCLEO IDO TECH */}
          <text
            x="16"
            y="128"
            fill="#475D66"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            02 · NÚCLEO IDO TECH
          </text>

          {/* Left Lateral Annotation */}
          <line
            x1="16"
            y1="182"
            x2="152"
            y2="182"
            stroke="#0D2630"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <text
            x="16"
            y="174"
            fill="#1B4353"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            letterSpacing="0.9"
          >
            JSON-LD / GEO
          </text>
          <text
            x="16"
            y="196"
            fill="#475D66"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            Saneamiento técnico
          </text>

          {/* Right Lateral Annotation */}
          <line
            x1="288"
            y1="182"
            x2="424"
            y2="182"
            stroke="#0D2630"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <text
            x="424"
            y="174"
            textAnchor="end"
            fill="#B8472E"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            letterSpacing="0.9"
          >
            WHISPER / LINGÜÍSTICA
          </text>
          <text
            x="424"
            y="196"
            textAnchor="end"
            fill="#475D66"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            Calibración de tono
          </text>

          {/* Central Core: Structural Bracket [ + Concentric Ring + 7 Precision Bars */}
          <circle
            cx="231"
            cy="182"
            r="54"
            fill="#F7F5F0"
            stroke="#0D2630"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle
            cx="231"
            cy="182"
            r="44"
            fill="none"
            stroke="#1B4353"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          {/* Structural Bracket [ echoing V2 Pro */}
          <path
            d="M 192 146 H 178 A 6 6 0 0 0 172 152 V 212 A 6 6 0 0 0 178 218 H 192"
            fill="none"
            stroke="#1B4353"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 7 Precision Acoustic Bars */}
          {CORE_BARS.map((bar, i) => {
            const fill = bar.accent ? "#E06D53" : "#1B4353";
            const yStatic = 182 - bar.baseH / 2;
            const yAlt = 182 - bar.altH / 2;
            return (
              <motion.rect
                key={bar.x}
                x={bar.x}
                width="3.6"
                rx="1.8"
                fill={fill}
                initial={{ y: yStatic, height: bar.baseH }}
                animate={
                  animateBars
                    ? {
                        y: [yStatic, yAlt, yStatic],
                        height: [bar.baseH, bar.altH, bar.baseH],
                      }
                    : { y: yStatic, height: bar.baseH }
                }
                transition={
                  animateBars
                    ? {
                        repeat: Infinity,
                        duration: 1.8 + (i % 3) * 0.35,
                        delay: i * 0.08,
                        ease: "easeInOut",
                      }
                    : { duration: 0 }
                }
              />
            );
          })}

          {/* Output Vector to Stratum 03 */}
          <line
            x1="220"
            y1="236"
            x2="220"
            y2="290"
            stroke="#1B4353"
            strokeWidth="1.2"
          />
          <circle cx="220" cy="290" r="3" fill="#E06D53" />

          {/* STRATUM 03 — CONVERSIÓN */}
          <text
            x="16"
            y="268"
            fill="#475D66"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            03 · CONVERSIÓN
          </text>

          <rect
            x="40"
            y="296"
            width="360"
            height="46"
            fill="#0D2630"
          />
          <text
            x="220"
            y="323"
            textAnchor="middle"
            fill="#F7F5F0"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="var(--font-mono)"
            letterSpacing="1.1"
          >
            WHATSAPP 24/7  →  GOOGLE CALENDAR &amp; CRM
          </text>
        </svg>
      </div>

      {/* Bottom Hairline Caption */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ido-ink/10 pt-3.5 font-mono text-[10.5px] tracking-wider text-ido-slate uppercase">
        <span>CRITERIO TÉCNICO HONESTO</span>
        <span className="font-semibold text-ido-steel">
          +20% CONVERSIÓN EN CRM (ZELLART)
        </span>
      </div>
    </motion.div>
  );
}
