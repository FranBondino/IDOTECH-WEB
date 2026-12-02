"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { HeroDaylightShowcase } from "./HeroDaylightShowcase";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="inicio"
      className="hero-daylight-mesh relative overflow-x-clip border-b border-ido-line/80"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2 rounded-lg bg-ido-cream px-3 py-1.5 text-xs font-medium text-ido-terracota-text"
          >
            <span
              className="h-1.5 w-1.5 rounded-sm bg-ido-terracota"
              aria-hidden="true"
            />
            <span>
              IDO Tech · Ingeniería de Oportunidades · Rosario, Argentina
            </span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mt-5 text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-ido-ink sm:text-5xl lg:text-[3.45rem]"
          >
            Sistemas que posicionan.{" "}
            <span className="text-ido-steel">Lenguaje que convierte.</span>
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ido-slate sm:text-lg"
          >
            Optimizamos visibilidad en Google e IA sin migraciones forzadas,
            calibramos asistentes en WhatsApp 24/7 y capacitamos equipos en IT,
            IA y comunicación comercial.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.22, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/contacto?servicio=diagnostico"
              data-service="diagnostico"
              className="inline-flex items-center gap-2 rounded-lg bg-ido-steel px-5 py-3 text-sm font-semibold text-white shadow-ido-sm transition-colors hover:bg-ido-steel-hover"
            >
              <span>Solicitar diagnóstico (3–5 días)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-lg border border-ido-line-strong bg-white px-5 py-3 text-sm font-semibold text-ido-ink shadow-ido-sm transition-colors hover:border-ido-steel hover:bg-ido-cream/50"
            >
              <span>Explorar servicios</span>
            </a>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.48, delay: 0.28, ease: EDITORIAL_EASE }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ido-slate"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-3.5 w-3.5 text-ido-steel"
                aria-hidden="true"
              />
              <span>Auditoría con evidencia</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers
                className="h-3.5 w-3.5 text-ido-steel"
                aria-hidden="true"
              />
              <span>Sin migrar tu plataforma</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck
                className="h-3.5 w-3.5 text-ido-steel"
                aria-hidden="true"
              />
              <span>Trato directo con socios</span>
            </span>
          </motion.div>
        </div>

        <div className="lg:col-span-6">
          <HeroDaylightShowcase />
        </div>
      </div>
    </section>
  );
}
