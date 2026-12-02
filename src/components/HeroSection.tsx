"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, ShieldCheck } from "lucide-react";
import { HeroStoryStage } from "./HeroStoryStage";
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
      className="relative overflow-x-clip border-b border-ido-line bg-ido-cream bg-dot-grid"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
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
            className="mt-6 max-w-lg text-base leading-relaxed text-ido-slate sm:text-lg"
          >
            Unimos ingeniería SEO/GEO y automatización WhatsApp con
            sociolingüística aplicada para multiplicar visibilidad, clientes y
            rentabilidad.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.48, delay: 0.24, ease: EDITORIAL_EASE }}
          >
            <div className="mt-8 flex flex-wrap items-center gap-3">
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

            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ido-slate">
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
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, x: 24, y: 16 }}
          animate={
            ready
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: 24, y: 16 }
          }
          transition={{ duration: 0.62, delay: 0.16, ease: EDITORIAL_EASE }}
          className="lg:col-span-6"
        >
          <HeroStoryStage />
        </motion.div>
      </div>

      {/* Full-Width 4-KPI Hairline Strip Below Hero */}
      <div className="border-t border-ido-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-ido-line sm:grid-cols-4 sm:divide-y-0">
          {HERO_KPIS.map((kpi, idx) => (
            <motion.div
              key={kpi.value}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: 0.45,
                delay: 0.28 + idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="px-4 py-4 sm:px-6"
            >
              <strong className="block font-mono text-sm font-semibold text-ido-ink">
                {kpi.value}
              </strong>
              <span className="mt-0.5 block text-xs leading-snug text-ido-slate">
                {kpi.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
