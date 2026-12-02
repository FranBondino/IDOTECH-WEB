import React from "react";
import { Reveal } from "./MotionPrimitives";

export function ManifestoSection() {
  return (
    <section
      aria-labelledby="manifiesto-heading"
      className="border-b border-ido-ink/12 bg-ido-cream py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2
              id="manifiesto-heading"
              className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase"
            >
              01 — Tesis · Ingeniería de Oportunidades
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ido-slate">
              Ingeniería de software y lingüística aplicada integradas bajo
              dirección directa de socios.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-display text-2xl leading-[1.24] font-medium tracking-[-0.028em] text-ido-ink sm:text-3xl lg:text-[2.2rem]">
              Las agencias técnicas construyen sistemas precisos que conversan
              como máquinas. Las consultoras de comunicación cuidan el tono,
              pero no auditan código, datos estructurados ni integraciones.
            </p>

            <p className="mt-6 font-display text-xl leading-[1.36] font-normal tracking-[-0.02em] text-ido-slate sm:text-2xl">
              IDO significa Ingeniería de Oportunidades: intervenir con evidencia
              técnica y regulación lingüística los puntos exactos donde hoy se
              pierden consultas B2B.
            </p>

            <div className="mt-14 grid gap-8 border-t border-ido-ink/12 pt-8 sm:grid-cols-3">
              <div>
                <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-3xl">
                  3–5 días
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ido-slate sm:text-sm">
                  Diagnóstico técnico y conversacional con evidencia en vivo
                  antes de cotizar desarrollos.
                </p>
              </div>

              <div>
                <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-3xl">
                  0 migraciones
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ido-slate sm:text-sm">
                  Saneamiento SEO y visibilidad en IA ejecutados sobre tu Wix,
                  WordPress o sitio actual.
                </p>
              </div>

              <div>
                <div className="font-display text-2xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-3xl">
                  +20% en CRM
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ido-slate sm:text-sm">
                  Mejora comercial verificada al regular lingüísticamente la
                  atención (caso Zellart).
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
