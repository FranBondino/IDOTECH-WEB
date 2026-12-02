"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    code: "01 · SEO + GEO sin migraciones",
    detail: "Google, ChatGPT, Gemini y Perplexity sobre tu plataforma actual.",
  },
  {
    code: "02 · WhatsApp IA calibrado 24/7",
    detail: "Whisper, regulación sociolingüística y agenda directa en CRM.",
  },
  {
    code: "03 · Formación IT & IA · Inglés ESP",
    detail: "Simuladores en vivo, presentaciones ejecutivas y cohesión de equipos.",
  },
];

export function HeroEditorialTypographic() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".ed-hero-reveal", {
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 640,
        delay: stagger(75),
        ease: "outExpo",
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={rootRef}
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-18 sm:pb-28 lg:px-8 lg:pt-22 lg:pb-32">
        <div className="ed-hero-reveal mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="font-medium text-ido-terracota-text">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-slate">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </div>

        <h1 className="ed-hero-reveal max-w-5xl text-[2.7rem] leading-[0.99] font-semibold tracking-[-0.042em] text-ido-ink sm:text-6xl lg:text-[5rem]">
          Sistemas que posicionan.
          <br className="hidden sm:block" />{" "}
          <span className="text-ido-steel">Lenguaje que convierte.</span>
        </h1>

        <div className="ed-hero-reveal mt-14 grid items-end gap-8 border-t border-ido-ink/12 pt-8 lg:grid-cols-12">
          <p className="text-base leading-relaxed text-ido-slate sm:text-lg lg:col-span-6">
            Detectamos con evidencia dónde tu organización pierde oportunidades
            en Google, motores de IA y WhatsApp, y las convertimos en ventas
            medibles sin migrar tu plataforma.
          </p>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <Link
              href="/contacto?servicio=diagnostico"
              data-service="diagnostico"
              className="inline-flex items-center gap-2.5 rounded-lg bg-ido-ink px-6 py-3.5 text-sm font-semibold text-ido-cream transition-colors hover:bg-ido-steel"
            >
              <span>Solicitar diagnóstico (3–5 días)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-lg border border-ido-ink/20 px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:border-ido-ink hover:bg-ido-ink/[0.03]"
            >
              <span>Explorar prácticas</span>
            </a>
          </div>
        </div>

        <div className="ed-hero-reveal mt-14 grid gap-6 border-t border-ido-ink/10 pt-6 sm:grid-cols-3">
          {PILLARS.map((item) => (
            <div key={item.code}>
              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ido-steel uppercase">
                {item.code}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
