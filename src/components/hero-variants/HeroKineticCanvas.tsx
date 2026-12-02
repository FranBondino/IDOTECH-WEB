"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createTimer, stagger } from "animejs";
import { ArrowRight, Pause, Play } from "lucide-react";

const V2_BRACKET =
  "M22.5 17H46.22A27 27 0 0 0 31.39 27.5H26.5Q24 27.5 24 30V56Q24 58.5 26.5 58.5H31.39A27 27 0 0 0 46.22 69H22.5A9 9 0 0 1 13.5 60V26A9 9 0 0 1 22.5 17Z";

const V2_BUBBLE_SHELL =
  "M70.89 55.64A21.5 21.5 0 1 0 61.55 62.93L73.4 68.7Q74.7 69.3 74.1 67.9Z";

const PHASES = [
  {
    id: "01",
    tabLabel: "01 Detección",
    caption:
      "Google Search, ChatGPT y Gemini sin migrar tu plataforma vigente.",
    // Normalized anchor ratios relative to canvas dimensions
    anchor: { ax: 0.14, ay: 0.22, cx: 0.26, cy: 0.12 },
  },
  {
    id: "02",
    tabLabel: "02 Calibración",
    caption:
      "Whisper + lingüística aplicada sosteniendo tu criterio comercial 24/7.",
    anchor: { ax: 0.87, ay: 0.2, cx: 0.72, cy: 0.11 },
  },
  {
    id: "03",
    tabLabel: "03 Conversión",
    caption:
      "Consultas calificadas directo a Google Calendar y CRM (+20% Zellart).",
    anchor: { ax: 0.16, ay: 0.8, cx: 0.3, cy: 0.9 },
  },
] as const;

interface OrbitalNode {
  band: number;
  baseTheta: number;
  lat: number;
  speed: number;
  radiusNorm: number;
  size: number;
  warm: boolean;
}

// Deterministic 54-node orbital field distributed across 3 spherical bands
const ORBITAL_NODES: OrbitalNode[] = Array.from({ length: 54 }, (_, i) => {
  const band = i % 3;
  const countInBand = 18;
  const idx = Math.floor(i / 3);
  const golden = ((i * 1.6180339887) % 1) * 2 - 1;
  return {
    band,
    baseTheta: (idx / countInBand) * Math.PI * 2 + band * 0.68,
    lat: golden * (band === 0 ? 0.32 : band === 1 ? 0.56 : 0.78),
    speed: band === 0 ? 1 : band === 1 ? 0.76 : 0.54,
    radiusNorm: band === 0 ? 0.62 : band === 1 ? 0.8 : 0.96,
    size: i % 5 === 0 ? 2.4 : i % 2 === 0 ? 1.75 : 1.25,
    warm: i % 7 === 0 || i % 11 === 0,
  };
});

export function HeroKineticCanvas() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coreSvgRef = useRef<SVGSVGElement>(null);
  const [playing, setPlaying] = useState(true);
  const [activePhase, setActivePhase] = useState(0);

  const activePhaseRef = useRef(0);
  const triggerCaptureRef = useRef<
    ((phaseIndex: number, manual?: boolean) => void) | null
  >(null);

  useEffect(() => {
    activePhaseRef.current = activePhase;
  }, [activePhase]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const shouldAnimate = playing && !reducedMotion;

    const sim = {
      orbitAngle: 0,
      capture: shouldAnimate ? 0 : 0.64,
      ripple: shouldAnimate ? 1 : 0.38,
      rippleAlpha: shouldAnimate ? 0 : 0.24,
      tiltX: 0,
      tiltY: 0,
    };

    let width = 540;
    let height = 310;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const draw = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const orbitR = Math.min(width * 0.41, height * 0.43, 185);
      const maxRippleR = Math.max(width, height) * 0.58;

      // 1. Subtle deep atmospheric glow behind V2 Pro medallion
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        8,
        cx,
        cy,
        orbitR * 1.15
      );
      glow.addColorStop(0, "rgba(224, 109, 83, 0.2)");
      glow.addColorStop(0.45, "rgba(27, 67, 83, 0.18)");
      glow.addColorStop(1, "rgba(13, 38, 48, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Three delicate tilted 3D orbital rings
      const tiltAngle = -0.24 + sim.tiltY * 0.1;
      const ringRadii = [0.62, 0.8, 0.96];
      ringRadii.forEach((rn, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltAngle + idx * 0.08);
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          orbitR * rn,
          orbitR * rn * (0.42 + sim.tiltX * 0.06),
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          idx === 1
            ? "rgba(250, 211, 200, 0.11)"
            : "rgba(191, 212, 210, 0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // 3. Expanding concentric acoustic resonance ripple from core impact
      const currentRippleR = 44 + sim.ripple * maxRippleR;
      if (sim.rippleAlpha > 0.008) {
        ctx.beginPath();
        ctx.arc(cx, cy, currentRippleR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(250, 211, 200, ${sim.rippleAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        if (currentRippleR > 68) {
          ctx.beginPath();
          ctx.arc(cx, cy, currentRippleR * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(191, 212, 210, ${(sim.rippleAlpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 4. Project and depth-sort the 54 3D orbital opportunity nodes
      const cosTilt = Math.cos(tiltAngle);
      const sinTilt = Math.sin(tiltAngle);
      const focal = 420;

      const projected = ORBITAL_NODES.map((node) => {
        const theta = node.baseTheta + sim.orbitAngle * node.speed;
        const r = orbitR * node.radiusNorm;
        const x0 = Math.cos(theta) * r;
        const y0 = Math.sin(node.lat) * r * 0.38;
        const z0 = Math.sin(theta) * r;

        // Subtle tilted plane + viewing parallax
        const rx = x0 * cosTilt - y0 * sinTilt;
        const ry = x0 * sinTilt + y0 * cosTilt + z0 * (0.28 + sim.tiltY * 0.12);
        const rz = z0 * 0.92;

        const scale = focal / (focal + rz);
        const px = cx + rx * scale + sim.tiltX * 12 * scale;
        const py = cy + ry * scale;

        const distFromCenter = Math.hypot(px - cx, py - cy);
        const nearRipple =
          sim.rippleAlpha > 0.02
            ? Math.max(0, 1 - Math.abs(distFromCenter - currentRippleR) / 42) *
              sim.rippleAlpha *
              2
            : 0;

        return {
          px,
          py,
          rz,
          scale,
          size: node.size * scale,
          warm: node.warm,
          nearRipple,
        };
      }).sort((a, b) => b.rz - a.rz);

      for (const p of projected) {
        const depthNorm = Math.max(
          0,
          Math.min(1, (orbitR - p.rz) / (orbitR * 2))
        );
        const alpha = Math.min(0.95, 0.16 + depthNorm * 0.62 + p.nearRipple * 0.4);
        const radius = p.size + p.nearRipple * 1.1;

        ctx.beginPath();
        ctx.arc(p.px, p.py, radius, 0, Math.PI * 2);
        if (p.nearRipple > 0.12 || p.warm) {
          ctx.fillStyle = `rgba(250, 211, 200, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(191, 212, 210, ${alpha.toFixed(3)})`;
        }
        ctx.fill();
      }

      // 5. Luminous gravitational capture arc + comet heading into V2 Pro core
      const phase = PHASES[activePhaseRef.current] ?? PHASES[0];
      const ax = width * phase.anchor.ax;
      const ay = height * phase.anchor.ay;
      const ctrlX = width * phase.anchor.cx;
      const ctrlY = height * phase.anchor.cy;

      // Subtle origin beacon node
      ctx.beginPath();
      ctx.arc(ax, ay, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(191, 212, 210, 0.55)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ax, ay, 7.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(191, 212, 210, 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw quadratic Bezier trailing filament up to sim.capture
      const prog = sim.capture;
      if (prog > 0.01 && prog < 0.995) {
        const tailStart = Math.max(0, prog - 0.38);
        const trailSteps = 22;
        const pointAt = (t: number) => {
          const mt = 1 - t;
          return {
            x: mt * mt * ax + 2 * mt * t * ctrlX + t * t * cx,
            y: mt * mt * ay + 2 * mt * t * ctrlY + t * t * cy,
          };
        };

        const pStart = pointAt(tailStart);
        const pHead = pointAt(prog);

        const grad = ctx.createLinearGradient(
          pStart.x,
          pStart.y,
          pHead.x,
          pHead.y
        );
        grad.addColorStop(0, "rgba(191, 212, 210, 0)");
        grad.addColorStop(0.55, "rgba(191, 212, 210, 0.45)");
        grad.addColorStop(1, "rgba(224, 109, 83, 0.95)");

        ctx.beginPath();
        for (let s = 0; s <= trailSteps; s++) {
          const t = tailStart + ((prog - tailStart) * s) / trailSteps;
          const pt = pointAt(t);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.stroke();

        // Glowing comet head + outer halo
        const halo = ctx.createRadialGradient(
          pHead.x,
          pHead.y,
          0,
          pHead.x,
          pHead.y,
          12
        );
        halo.addColorStop(0, "rgba(250, 211, 200, 0.95)");
        halo.addColorStop(0.45, "rgba(224, 109, 83, 0.55)");
        halo.addColorStop(1, "rgba(224, 109, 83, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pHead.x, pHead.y, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pHead.x, pHead.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#FAD3C8";
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    let orbitAnim: ReturnType<typeof animate> | null = null;
    let captureAnim: ReturnType<typeof animate> | null = null;
    let rippleAnim: ReturnType<typeof animate> | null = null;
    let barsAnim: ReturnType<typeof animate> | null = null;
    let tiltAnim: ReturnType<typeof animate> | null = null;
    let cycleTimer: ReturnType<typeof createTimer> | null = null;

    const triggerCapture = (phaseIndex: number, manual = false) => {
      activePhaseRef.current = phaseIndex;
      if (manual) cycleTimer?.restart();
      if (!shouldAnimate) {
        sim.capture = 0.64;
        sim.ripple = 0.38;
        sim.rippleAlpha = 0.24;
        draw();
        return;
      }

      captureAnim?.revert();
      sim.capture = 0;
      captureAnim = animate(sim, {
        capture: [0, 1],
        duration: 1320,
        ease: "inOutCubic",
        onUpdate: draw,
        onComplete: () => {
          rippleAnim?.revert();
          sim.ripple = 0;
          sim.rippleAlpha = 0.5;
          rippleAnim = animate(sim, {
            ripple: [0, 1],
            rippleAlpha: [0.5, 0],
            duration: 1500,
            ease: "outExpo",
          });

          if (coreSvgRef.current) {
            barsAnim?.revert();
            const bars = coreSvgRef.current.querySelectorAll(".ido-core-bar");
            barsAnim = animate(bars, {
              scaleY: [1, 1.38, 0.82, 1],
              duration: 720,
              delay: stagger(75),
              ease: "inOutSine",
            });
          }
        },
      });
    };

    triggerCaptureRef.current = triggerCapture;

    if (shouldAnimate) {
      orbitAnim = animate(sim, {
        orbitAngle: Math.PI * 2,
        duration: 24000,
        loop: true,
        ease: "linear",
        onUpdate: draw,
      });

      triggerCapture(activePhaseRef.current);

      cycleTimer = createTimer({
        duration: 2900,
        loop: true,
        onLoop: () => {
          setActivePhase((prev) => {
            const next = (prev + 1) % PHASES.length;
            triggerCapture(next);
            return next;
          });
        },
      });
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!shouldAnimate) return;
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      tiltAnim?.pause();
      tiltAnim = animate(sim, {
        tiltX: nx,
        tiltY: ny,
        duration: 420,
        ease: "outQuad",
      });
    };

    const onPointerLeave = () => {
      if (!shouldAnimate) return;
      tiltAnim?.pause();
      tiltAnim = animate(sim, {
        tiltX: 0,
        tiltY: 0,
        duration: 600,
        ease: "outQuad",
      });
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      triggerCaptureRef.current = null;
      orbitAnim?.revert();
      captureAnim?.revert();
      rippleAnim?.revert();
      barsAnim?.revert();
      tiltAnim?.revert();
      cycleTimer?.revert();
      ro.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [playing]);

  const currentPhase = PHASES[activePhase] ?? PHASES[0];

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8 lg:pt-16 lg:pb-32">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="font-medium text-ido-terracota-text">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-slate">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ido-ink sm:text-5xl lg:text-[4rem]">
              Sistemas que posicionan.
              <br className="hidden sm:block" />{" "}
              <span className="text-ido-steel">Lenguaje que convierte.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.65] text-ido-slate sm:text-lg">
              Detectamos con evidencia dónde tu organización pierde oportunidades
              en Google, motores de IA y WhatsApp, y las convertimos en ventas
              medibles sin migrar tu plataforma.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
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

          {/* Right Column: Matte #0D2630 Orbital Opportunity Monolith */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-ido-ink/15 bg-ido-ink text-white sm:min-h-[430px] lg:min-h-[468px]">
              {/* Top Monolith Header */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-ido-terracota"
                  />
                  <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-ido-bruma uppercase">
                    INGENIERÍA DE OPORTUNIDADES · IDO TECH
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-pressed={playing}
                  aria-label={
                    playing ? "Pausar animación" : "Activar animación"
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-wider text-ido-bruma/85 uppercase transition-colors hover:text-white"
                >
                  {playing ? (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>{playing ? "Pausar" : "Activar"}</span>
                </button>
              </div>

              {/* Middle 3D Orbital Canvas + Canonical V2 Pro Medallion Core */}
              <div
                ref={stageRef}
                className="relative min-h-[250px] flex-1 sm:min-h-[295px]"
              >
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label="Campo orbital 3D de IDO Tech: oportunidades dispersas capturadas por el núcleo de ingeniería y lingüística"
                  className="absolute inset-0 block h-full w-full"
                />

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/14 bg-[#0D2630]/80 shadow-[0_0_52px_rgba(224,109,83,0.18)] backdrop-blur-sm sm:h-28 sm:w-28">
                    <svg
                      ref={coreSvgRef}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 88 88"
                      width={58}
                      height={58}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d={V2_BRACKET} fill="#F7F5F0" />
                      <path d={V2_BUBBLE_SHELL} fill="#E06D53" />
                      <rect
                        x="43.7"
                        y="36.5"
                        width="4.8"
                        height="13"
                        rx="2.4"
                        fill="#0D2630"
                        className="ido-core-bar"
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      />
                      <rect
                        x="51.1"
                        y="32"
                        width="4.8"
                        height="22"
                        rx="2.4"
                        fill="#0D2630"
                        className="ido-core-bar"
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      />
                      <rect
                        x="58.5"
                        y="35"
                        width="4.8"
                        height="16"
                        rx="2.4"
                        fill="#0D2630"
                        className="ido-core-bar"
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Bottom Interactive Semantic Phase Bar */}
              <div className="relative z-10 border-t border-white/10 bg-[#081A22]/85 px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {PHASES.map((phase, idx) => {
                    const selected = activePhase === idx;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        onClick={() => {
                          setActivePhase(idx);
                          triggerCaptureRef.current?.(idx, true);
                        }}
                        aria-pressed={selected}
                        aria-current={selected ? "step" : undefined}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                          selected
                            ? "bg-ido-cream font-semibold text-ido-ink"
                            : "bg-white/6 text-ido-bruma hover:bg-white/12 hover:text-white"
                        }`}
                      >
                        {phase.tabLabel}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ido-bruma">
                  {currentPhase.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
