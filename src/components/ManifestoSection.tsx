import React from "react";
import { Reveal } from "./MotionPrimitives";

export function ManifestoSection() {
  return (
    <section
      aria-labelledby="manifiesto-heading"
      className="border-b border-ido-ink/12 bg-ido-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2
              id="manifiesto-heading"
              className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase"
            >
              01 — Por qué IDO Tech
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ido-slate">
              Rosario, Santa Fe, Argentina · Trato directo con los socios
              fundadores, sin ejecutivos de cuenta intermedios.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-display text-[1.45rem] leading-[1.26] font-medium tracking-[-0.028em] text-ido-ink sm:text-3xl lg:text-[2.2rem]">
              El problema típico: las agencias técnicas arman automatizaciones
              frías o SEO mecánico que no convierten, y las agencias de
              comunicación redactan bien pero no auditan código, JSON-LD, píxeles
              ni APIs.
            </p>

            <p className="mt-6 font-display text-lg leading-[1.42] font-normal tracking-[-0.02em] text-ido-slate sm:text-2xl sm:leading-[1.36]">
              IDO Tech (Ingeniería de Oportunidades) nace en Rosario, Santa Fe,
              Argentina uniendo ingeniería de software y lingüística aplicada en
              el mismo equipo, con trato directo con los socios fundadores (sin
              ejecutivos de cuenta intermedios) y decisiones basadas en evidencia
              verificable para aumentar la visibilidad, la confiabilidad, los
              clientes, las ventas y la rentabilidad de tu negocio.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
