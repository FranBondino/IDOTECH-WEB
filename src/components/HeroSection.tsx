"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeroArchitecturalDiagram } from "./HeroArchitecturalDiagram";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8 lg:pt-16 lg:pb-32">
        {/* Top Architectural Hairline Metadata Row */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.03, ease: EDITORIAL_EASE }}
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase"
        >
          <span className="font-medium text-ido-terracota-text">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-slate">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </motion.div>

        {/* Main Architectural Hero Grid */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.08, ease: EDITORIAL_EASE }}
              className="text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ido-ink sm:text-6xl lg:text-[4.25rem]"
            >
              Sistemas que posicionan.
              <br className="hidden sm:block" />{" "}
              <span className="text-ido-steel">Lenguaje que convierte.</span>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-xl text-base leading-[1.65] text-ido-slate sm:text-[1.15rem]"
            >
              Unimos ingeniería de software y comunicación estratégica en
              Rosario para aumentar la visibilidad, la confiabilidad, los
              clientes, las ventas y la rentabilidad de tu negocio — con SEO en
              Google e IA (GEO), automatizaciones WhatsApp 24/7, desarrollo a
              medida, Inglés ESP y Formación IT &amp; IA.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center gap-2.5 rounded-lg bg-ido-ink px-6 py-3.5 text-sm font-semibold text-ido-cream transition-colors hover:bg-ido-steel"
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-lg border border-ido-ink/20 px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:border-ido-ink hover:bg-ido-ink/[0.03]"
              >
                <span>Explorar prácticas</span>
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <HeroArchitecturalDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
