"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, ShieldCheck } from "lucide-react";
import { LiveConsole } from "./LiveConsole";
import { EDITORIAL_EASE, useIntroReady } from "./MotionPrimitives";

const HERO_KPIS = [
  { value: "0 migraciones", label: "Optimizamos sobre tu Wix, WP o web actual" },
  { value: "+20%", label: "Conversión medible en CRM (Zellart)" },
  { value: "24/7", label: "WhatsApp + Whisper calibrado" },
  { value: "3–5 días", label: "Diagnóstico con evidencia verificable" },
];

export function HeroSection() {
  const reduced = useReducedMotion();
  const introReady = useIntroReady();
  const ready = reduced || introReady;

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip border-b border-ido-line bg-ido-cream bg-dot-grid py-14 sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-text uppercase"
          >
            <span
              className="h-1.5 w-1.5 bg-ido-terracota"
              aria-hidden="true"
            />
            <span>Rosario, Santa Fe · Consultoría B2B ES/EN</span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.56, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mt-4 text-4xl leading-[1.06] font-semibold tracking-[-0.03em] text-ido-ink sm:text-5xl lg:text-[3.35rem]"
          >
            Sistemas que posicionan.{" "}
            <span className="relative inline-block text-ido-steel">
              Lenguaje que convierte.
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { scaleX: 0 }}
                animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.34,
                  ease: EDITORIAL_EASE,
                }}
                className="absolute right-0 -bottom-1 left-0 h-[2px] origin-left bg-ido-terracota"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ido-slate sm:text-lg"
          >
            Unimos ingeniería de software, SEO/GEO, automatización en WhatsApp e
            IA con sociolingüística aplicada para multiplicar{" "}
            <strong className="font-semibold text-ido-ink">
              visibilidad, confiabilidad, ventas y rentabilidad
            </strong>{" "}
            sin prometer atajos artificiales.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.48, delay: 0.24, ease: EDITORIAL_EASE }}
          >
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center gap-2 rounded-[3px] bg-ido-steel px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ido-steel-hover"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#demos"
                className="inline-flex items-center gap-2 rounded-[3px] border border-ido-line-strong bg-white px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:border-ido-steel"
              >
                <span>Probar demos en vivo</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-ido-slate">
              <ShieldCheck
                className="h-4 w-4 text-ido-steel"
                aria-hidden="true"
              />
              <span>
                Trato directo con sus socios fundadores · Sin ejecutivos
                intermedios
              </span>
            </div>
          </motion.div>

          <div className="mt-8 grid grid-cols-2 gap-px border border-ido-line bg-ido-line sm:grid-cols-4">
            {HERO_KPIS.map((kpi, idx) => (
              <motion.div
                key={kpi.value}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{
                  duration: 0.46,
                  delay: 0.3 + idx * 0.07,
                  ease: EDITORIAL_EASE,
                }}
                className="bg-white p-3.5"
              >
                <strong className="block font-mono text-sm font-semibold text-ido-ink">
                  {kpi.value}
                </strong>
                <span className="mt-1 block text-[11px] leading-snug text-ido-slate">
                  {kpi.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, x: 26, y: 16 }}
          animate={
            ready
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: 26, y: 16 }
          }
          transition={{ duration: 0.62, delay: 0.18, ease: EDITORIAL_EASE }}
          className="lg:col-span-6"
        >
          <LiveConsole />
        </motion.div>
      </div>
    </section>
  );
}
