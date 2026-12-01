"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Play,
  Quote,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { TESTIMONIAL_MILICIC } from "@/data/site-content";
import {
  Reveal,
  ScrollParallax,
  SpotlightSurface,
} from "./MotionPrimitives";

export function TestimonialVideoSection({
  tone = "dark",
  id = "testimonio",
  showAutomationLink = false,
}: {
  tone?: "dark" | "light";
  id?: string;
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
      className={`overflow-x-clip border-b py-16 sm:py-20 ${
        isDark
          ? "border-white/10 bg-ido-ink bg-dot-grid-dark text-white"
          : "border-ido-line bg-ido-cream text-ido-ink"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SpotlightSurface
          variant={isDark ? "dark" : "light"}
          className={`rounded-[4px] border p-6 sm:p-8 lg:p-10 ${
            isDark
              ? "border-ido-bruma/25 bg-[#12313D]/65"
              : "border-ido-line bg-white"
          }`}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Compact 9:16 Studio Vertical Video Column */}
            <Reveal
              direction="left"
              delay={0.05}
              className="flex flex-col items-center lg:col-span-4 lg:items-start"
            >
              <ScrollParallax
                offset={12}
                className="w-full max-w-[268px] sm:max-w-[282px]"
              >
                <div
                  className={`relative aspect-[9/16] w-full overflow-hidden rounded-[3px] border shadow-ido-md ${
                    isDark
                      ? "border-ido-bruma/35 bg-[#081920]"
                      : "border-ido-line-strong bg-ido-ink"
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
                      className="group absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0D2630]/92 via-[#0D2630]/18 to-[#0D2630]/40 p-3.5 text-left transition-colors hover:bg-[#0D2630]/30 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ido-bruma"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/25 bg-[#0D2630]/85 px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-wider text-white">
                          <Volume2
                            className="h-3 w-3 text-ido-terracota-claro"
                            aria-hidden="true"
                          />
                          <span>{TESTIMONIAL_MILICIC.durationLabel} · AUDIO</span>
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center">
                        <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/45 bg-ido-terracota text-ido-ink shadow-ido-md transition-transform duration-200 group-hover:scale-105">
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
                      </div>

                      <div className="rounded-[2px] border border-white/15 bg-[#0D2630]/85 px-3 py-2">
                        <strong className="block text-xs font-semibold text-white">
                          {hasEnded
                            ? "Volver a ver testimonio"
                            : "Reproducir testimonio"}
                        </strong>
                        <span className="block text-[11px] text-ido-bruma">
                          {TESTIMONIAL_MILICIC.author}
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              </ScrollParallax>
            </Reveal>

            {/* Editorial Quote, Context & SSR Transcript Column */}
            <Reveal
              direction="right"
              delay={0.12}
              className="space-y-5 lg:col-span-8"
            >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] uppercase ${
                      isDark
                        ? "text-ido-terracota-claro"
                        : "text-ido-terracota-text"
                    }`}
                  >
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Testimonio Verificado · Caso Real</span>
                  </div>

                  <span
                    className={`font-mono text-xs font-medium ${
                      isDark ? "text-ido-bruma" : "text-ido-slate"
                    }`}
                  >
                    Video {TESTIMONIAL_MILICIC.durationLabel} con subtítulos
                  </span>
                </div>

                <h2 id={`${id}-heading`} className="sr-only">
                  {TESTIMONIAL_MILICIC.author} — {TESTIMONIAL_MILICIC.subject}
                </h2>

                <blockquote className="relative">
                  <Quote
                    className={`mb-2 h-6 w-6 ${
                      isDark ? "text-ido-terracota-claro" : "text-ido-steel"
                    }`}
                    aria-hidden="true"
                  />
                  <p
                    className={`text-xl leading-snug font-semibold tracking-[-0.02em] sm:text-2xl lg:text-[1.65rem] ${
                      isDark ? "text-white" : "text-ido-ink"
                    }`}
                  >
                    “{TESTIMONIAL_MILICIC.pullQuote}”
                  </p>
                </blockquote>

                <p
                  className={`text-sm leading-relaxed sm:text-base ${
                    isDark ? "text-ido-cream/85" : "text-ido-slate"
                  }`}
                >
                  {TESTIMONIAL_MILICIC.context}
                </p>

                {/* Attribution + Highlights */}
                <div
                  className={`flex flex-col justify-between gap-4 rounded-[3px] border p-4 sm:flex-row sm:items-center ${
                    isDark
                      ? "border-white/12 bg-black/25"
                      : "border-ido-line bg-ido-cream/65"
                  }`}
                >
                  <div>
                    <div
                      className={`text-base font-semibold ${
                        isDark ? "text-white" : "text-ido-ink"
                      }`}
                    >
                      {TESTIMONIAL_MILICIC.author}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isDark
                          ? "text-ido-terracota-claro"
                          : "text-ido-terracota-text"
                      }`}
                    >
                      {TESTIMONIAL_MILICIC.role} · Caso Lic. Jorgelina Vernuccio
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {TESTIMONIAL_MILICIC.highlights.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-[2px] border px-2 py-0.5 font-mono text-[11px] font-medium ${
                          isDark
                            ? "border-ido-bruma/30 bg-ido-steel/50 text-ido-bruma"
                            : "border-ido-line-strong bg-white text-ido-steel"
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Accessible SSR Transcript Accordion + Optional Navigation */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      aria-expanded={transcriptOpen}
                      aria-controls={transcriptPanelId}
                      onClick={() => setTranscriptOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-2 rounded-[3px] border px-4 py-2 text-xs font-semibold transition-colors ${
                        isDark
                          ? "border-white/20 bg-white/8 text-ido-bruma hover:border-white/40 hover:text-white"
                          : "border-ido-line-strong bg-white text-ido-steel hover:border-ido-steel hover:bg-ido-mist/60"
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
                        className={`inline-flex items-center gap-1.5 rounded-[3px] px-4 py-2 text-xs font-semibold transition-colors ${
                          isDark
                            ? "bg-ido-bruma text-ido-ink hover:bg-white"
                            : "bg-ido-steel text-white hover:bg-ido-steel-hover"
                        }`}
                      >
                        <span>Ver cómo calibramos bots en IDO Tech</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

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
                      className={`rounded-[3px] border p-4 text-xs leading-relaxed sm:text-[13px] ${
                        isDark
                          ? "border-white/12 bg-[#081920] text-ido-cream/90"
                          : "border-ido-line bg-ido-cream/60 text-ido-slate"
                      }`}
                    >
                      <span
                        className={`mb-1 block font-mono text-[10.5px] font-semibold tracking-wider uppercase ${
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
          </SpotlightSurface>
      </div>
    </section>
  );
}
