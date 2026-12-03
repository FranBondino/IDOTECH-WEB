"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Layers } from "lucide-react";
import { FORMACION_MODULES } from "@/data/site-content";
import { Reveal } from "./MotionPrimitives";

const METHODOLOGY_HIGHLIGHTS = [
  {
    title: "Enfoque 100% práctico para perfiles de negocio y gestión",
    body: "Product Managers, gerentes y profesionales que no trabajen en áreas de Desarrollo y Software aprenden a evaluar soluciones, pedir presupuestos con criterio y detectar qué aporta retorno real.",
  },
  {
    title: "Casos concretos de tu propia operación",
    body: "No trabajamos con teoría abstracta: aplicamos los contenidos sobre procesos comerciales, atención, datos y herramientas reales de tu organización.",
  },
  {
    title: "Articulable con inglés corporativo y equipos",
    body: "Los talleres in-company y mentorías 1-a-1 pueden integrarse con módulos de comunicación ejecutiva y dinámicas de equipo junto a Lic. Jorgelina Vernuccio.",
  },
];

export function FormacionLabSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      id="formacion"
      className="relative overflow-x-clip bg-ido-ink py-16 text-white sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-bruma uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>Vertical Dedicada · Capacitación IT &amp; IA</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                IDO Tech · Formación IT &amp; IA para empresas y PMs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-bruma/90 sm:text-lg">
                Capacitación práctica B2B <em>in-company</em> y mentorías 1-a-1
                para tomar decisiones rentables, confiables y medibles al
                incorporar sistemas e inteligencia artificial.
              </p>
            </div>
          </Reveal>
        )}

        <div className={`${showHeader ? "mt-10" : ""} grid gap-6 lg:grid-cols-12`}>
          {/* Left column: Program Pillars */}
          <Reveal direction="left" delay={0.06} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#12313D]/65 p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-white/12 pb-3 font-mono text-[11px] font-medium tracking-[0.1em] uppercase">
                  <span className="inline-flex items-center gap-2 text-ido-terracota-claro">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ejes del programa</span>
                  </span>
                  <span className="text-ido-bruma">In-company · 1-a-1</span>
                </div>

                <div className="mt-2 divide-y divide-white/10">
                  {FORMACION_MODULES.map((mod) => (
                    <div key={mod.code} className="py-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-semibold text-ido-terracota-claro">
                          {mod.code}
                        </span>
                        <h3 className="text-base font-semibold text-white sm:text-lg">
                          {mod.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-ido-cream/85">
                        {mod.summary}
                      </p>
                      <span className="mt-1.5 block font-mono text-[11px] text-ido-bruma/80">
                        {mod.deliverable}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-white/12 pt-5">
                <Link
                  href="/contacto?servicio=formacion"
                  data-service="formacion"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E4E2DD] px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-white sm:w-auto"
                >
                  <span>Consultar Formación In-Company o 1-a-1</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right column: Methodology & Delivery */}
          <Reveal direction="right" delay={0.12} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#081920] p-6 sm:p-7">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ido-terracota-claro uppercase">
                  Cómo trabajamos
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                  Criterio técnico accionable sin perder foco en el negocio
                </h3>

                <ul className="mt-6 space-y-5">
                  {METHODOLOGY_HIGHLIGHTS.map((item) => (
                    <li
                      key={item.title}
                      className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                    >
                      <div className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro"
                          aria-hidden="true"
                        />
                        <div>
                          <strong className="block text-sm font-semibold text-white">
                            {item.title}
                          </strong>
                          <p className="mt-1 text-xs leading-relaxed text-ido-bruma/90 sm:text-[13px]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-white/12 bg-[#12313D]/60 p-4 text-xs leading-relaxed text-ido-cream">
                Dirigida y dictada por{" "}
                <strong className="text-white">Ing. Francisco Bondino</strong>{" "}
                (Ingeniero en Sistemas Informáticos), con experiencia real en
                producción de sistemas comerciales e IA en Latinoamérica.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
