import React from "react";
import { Reveal } from "./MotionPrimitives";

const MANIFESTO_PILLARS = [
  {
    title: "Evidencia primero",
    body: "Auditamos código, Google, IA y conversaciones antes de presupuestar.",
  },
  {
    title: "Un solo equipo",
    body: "Ingeniería técnica y calibración del mensaje trabajando juntos.",
  },
  {
    title: "Trato directo",
    body: "Hablás siempre con los socios fundadores, sin ejecutivos intermedios.",
  },
];

export function ManifestoSection() {
  return (
    <section
      aria-labelledby="manifiesto-heading"
      className="border-b border-ido-ink/12 bg-ido-cream py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2
              id="manifiesto-heading"
              className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase"
            >
              01 — Por qué IDO Tech
            </h2>
            <p className="mt-3 max-w-xs font-mono text-xs leading-relaxed text-ido-slate">
              Rosario, Santa Fe · Argentina y LATAM
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-display text-2xl leading-[1.2] font-semibold tracking-[-0.028em] text-ido-ink sm:text-3xl lg:text-[2.1rem]">
              El problema típico: la técnica sin estrategia comercial no
              convierte, y el marketing sin código no posiciona.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ido-slate sm:text-lg">
              En{" "}
              <strong className="font-semibold text-ido-ink">
                IDO Tech (Ingeniería de Oportunidades)
              </strong>{" "}
              unimos ingeniería de software, SEO/GEO e IA con comunicación
              estratégica en el mismo equipo.
            </p>

            <div className="mt-8 grid gap-6 border-t border-ido-ink/12 pt-6 sm:grid-cols-3">
              {MANIFESTO_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <div className="font-mono text-xs font-semibold text-ido-ink">
                    {pillar.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
