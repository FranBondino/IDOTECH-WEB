"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Globe2,
  Play,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { TESTIMONIAL_MILICIC } from "@/data/site-content";
import { Reveal, ScrollParallax } from "./MotionPrimitives";

export function TestimonialVideoSection({
  tone = "dark",
  id = "testimonio",
  kicker = "Testimonio · Caso real",
  showAutomationLink = false,
}: {
  tone?: "dark" | "light";
  id?: string;
  kicker?: string;
  showAutomationLink?: boolean;
}) {
  const isDark = tone === "dark";
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);

  const handlePlay = () => {
    setHasStarted(true);
    setHasEnded(false);
    const el = videoRef.current;
    if (el) {
      if (hasEnded) el.currentTime = 0;
      el.play().catch(() => {
        // Native controls remain enabled
      });
    }
  };

  const transcriptPanelId = `${id}-transcript`;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`overflow-x-clip border-b py-16 sm:py-24 lg:py-28 ${
        isDark
          ? "border-white/12 bg-ido-ink text-white"
          : "border-ido-ink/12 bg-ido-cream text-ido-ink"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Open 9:16 Documentary Video Frame */}
          <Reveal
            direction="left"
            delay={0.05}
            className="flex flex-col items-center lg:col-span-4 lg:items-start"
          >
            <ScrollParallax
              offset={10}
              className="w-full max-w-[280px] sm:max-w-[296px]"
            >
              <div
                className={`relative aspect-[9/16] w-full overflow-hidden rounded-lg border ${
                  isDark
                    ? "border-white/15 bg-[#081920]"
                    : "border-ido-ink/15 bg-ido-ink"
                }`}
              >
                <video
                  ref={videoRef}
                  src={TESTIMONIAL_MILICIC.videoSrc}
                  poster={TESTIMONIAL_MILICIC.posterSrc}
                  preload="metadata"
                  playsInline
                  controls={hasStarted && !hasEnded}
                  onPlay={() => {
                    setHasStarted(true);
                    setHasEnded(false);
                  }}
                  onEnded={() => setHasEnded(true)}
                  aria-label={`${TESTIMONIAL_MILICIC.author} — ${TESTIMONIAL_MILICIC.subject}`}
                  className="h-full w-full object-cover"
                >
                  <track
                    kind="captions"
                    src={TESTIMONIAL_MILICIC.captionsSrc}
                    srcLang="es"
                    label="Español"
                    default
                  />
                </video>

                {(!hasStarted || hasEnded) && (
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label={
                      hasEnded
                        ? "Volver a ver el testimonio en video de la Dra. Sonia Milicic"
                        : "Reproducir testimonio en video de la Dra. Sonia Milicic"
                    }
                    className="group absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0D2630]/65 via-transparent to-[#0D2630]/35 p-3.5 text-left transition-colors hover:bg-[#0D2630]/20 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ido-bruma"
                  >
                    <div className="flex items-center justify-start">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0D2630]/80 px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-wider text-white">
                        <Volume2
                          className="h-3 w-3 text-ido-terracota-claro"
                          aria-hidden="true"
                        />
                        <span>{TESTIMONIAL_MILICIC.durationLabel} · AUDIO</span>
                      </span>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-ido-terracota text-ido-ink shadow-ido-md transition-transform duration-200 group-hover:scale-105">
                        {hasEnded ? (
                          <RotateCcw
                            className="relative h-5 w-5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Play
                            className="relative ml-0.5 h-5 w-5 fill-current"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="sr-only">
                        {hasEnded
                          ? "Volver a ver testimonio de Dra. Sonia Milicic"
                          : "Reproducir testimonio de Dra. Sonia Milicic"}
                      </span>
                    </div>

                    <div className="font-mono text-[10.5px] tracking-wider text-white/85 uppercase">
                      {TESTIMONIAL_MILICIC.author}
                    </div>
                  </button>
                )}
              </div>
            </ScrollParallax>
          </Reveal>

          {/* Editorial Quote, Context & SSR Transcript */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-8">
            <div
              className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${
                isDark ? "text-ido-terracota-claro" : "text-ido-terracota-text"
              }`}
            >
              {kicker}
            </div>

            <h2 id={`${id}-heading`} className="sr-only">
              {TESTIMONIAL_MILICIC.author} — {TESTIMONIAL_MILICIC.subject}
            </h2>

            <blockquote className="mt-6">
              <p
                className={`font-display text-xl leading-[1.26] font-medium tracking-[-0.025em] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.22] ${
                  isDark ? "text-white" : "text-ido-ink"
                }`}
              >
                “{TESTIMONIAL_MILICIC.pullQuote}”
              </p>
            </blockquote>

            <p
              className={`mt-6 max-w-2xl text-base leading-relaxed ${
                isDark ? "text-ido-bruma/85" : "text-ido-slate"
              }`}
            >
              {TESTIMONIAL_MILICIC.context}
            </p>

            {/* Hairline Attribution + Actions */}
            <div
              className={`mt-10 border-t pt-6 ${
                isDark ? "border-white/15" : "border-ido-ink/12"
              }`}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div
                  className={`text-base font-semibold ${
                    isDark ? "text-white" : "text-ido-ink"
                  }`}
                >
                  {TESTIMONIAL_MILICIC.author}
                </div>
                <div
                  className={`font-mono text-xs ${
                    isDark ? "text-ido-terracota-claro" : "text-ido-terracota-text"
                  }`}
                >
                  {TESTIMONIAL_MILICIC.role} · Caso Lic. Jorgelina Vernuccio
                </div>
              </div>

              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  aria-expanded={transcriptOpen}
                  aria-controls={transcriptPanelId}
                  onClick={() => setTranscriptOpen((prev) => !prev)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors sm:w-auto ${
                    isDark
                      ? "border-white/20 bg-white/6 text-ido-bruma hover:border-white/40 hover:text-white"
                      : "border-ido-ink/20 bg-transparent text-ido-ink hover:border-ido-ink"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {transcriptOpen
                      ? "Ocultar transcripción completa"
                      : `Leer transcripción completa (${TESTIMONIAL_MILICIC.durationLabel})`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      transcriptOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {showAutomationLink && (
                  <Link
                    href="/servicios/automatizacion-whatsapp-ia"
                    className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:w-auto ${
                      isDark
                        ? "bg-ido-cream text-ido-ink hover:bg-white"
                        : "bg-ido-ink text-ido-cream hover:bg-ido-steel"
                    }`}
                  >
                    <span>Ver cómo calibramos bots en IDO Tech</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}

                <a
                  href={TESTIMONIAL_MILICIC.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-4 py-2.5 font-mono text-xs font-semibold transition-colors sm:w-auto ${
                    isDark
                      ? "border-white/20 bg-white/6 text-white hover:border-white/40 hover:bg-white/10"
                      : "border-ido-ink/20 bg-white text-ido-ink hover:border-ido-steel hover:text-ido-steel"
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{TESTIMONIAL_MILICIC.websiteDomain}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Live Zellart Official Website Evidence Card */}
              <a
                href={TESTIMONIAL_MILICIC.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group mt-6 flex flex-col gap-4 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center ${
                  isDark
                    ? "border-white/15 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.07]"
                    : "border-ido-ink/12 bg-white hover:border-ido-steel/45"
                }`}
              >
                <div className="w-full shrink-0 overflow-hidden rounded-lg border border-ido-ink/15 sm:w-44">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#081920]">
                    <img
                      src={TESTIMONIAL_MILICIC.websiteShotSrc}
                      alt={TESTIMONIAL_MILICIC.websiteShotAlt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div
                    className={`font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase ${
                      isDark ? "text-ido-terracota-claro" : "text-ido-terracota-text"
                    }`}
                  >
                    Sitio web del caso · En vivo
                  </div>
                  <div
                    className={`text-sm font-semibold ${
                      isDark ? "text-white" : "text-ido-ink"
                    }`}
                  >
                    Zellart — Nutrición de precisión · Bio Aminoácidos
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-ido-bruma/85" : "text-ido-slate"
                    }`}
                  >
                    Ecosistema oficial de comunicación médica, capacitaciones y canal comercial calibrado por Lic. Jorgelina Vernuccio.
                  </p>
                  <div
                    className={`inline-flex items-center gap-1 pt-0.5 font-mono text-[11px] font-semibold ${
                      isDark ? "text-white" : "text-ido-steel"
                    }`}
                  >
                    <span>Visitar {TESTIMONIAL_MILICIC.websiteDomain}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </a>

              <motion.div
                id={transcriptPanelId}
                initial={false}
                animate={{
                  height: transcriptOpen ? "auto" : 0,
                  opacity: transcriptOpen ? 1 : 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden={!transcriptOpen}
                className="overflow-hidden"
              >
                <div
                  className={`mt-5 border-t pt-4 text-xs leading-relaxed sm:text-[13px] ${
                    isDark
                      ? "border-white/12 text-ido-cream/90"
                      : "border-ido-ink/10 text-ido-slate"
                  }`}
                >
                  <span
                    className={`mb-1.5 block font-mono text-[10.5px] font-semibold tracking-wider uppercase ${
                      isDark ? "text-ido-bruma" : "text-ido-steel"
                    }`}
                  >
                    Transcripción literal del video
                  </span>
                  “{TESTIMONIAL_MILICIC.transcript}”
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
