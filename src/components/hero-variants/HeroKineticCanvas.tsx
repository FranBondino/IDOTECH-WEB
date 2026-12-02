"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate } from "animejs";
import { ArrowRight, Pause, Play } from "lucide-react";

const WAVE_COUNT = 11;
const FOCAL_INDICES = new Set([3, 5, 7]);

export function HeroKineticCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const pointerRef = useRef({ active: false, nx: 0.5, ny: 0.5 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const shouldAnimate = playing && !reducedMotion;

    const sim = {
      phase: 0,
      pulse: 0,
      focus: 0,
    };

    let width = 560;
    let height = 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const draw = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      const gateX = width * 0.44;
      const centerY = height * 0.5;
      const bandSpan = Math.min(height * 0.54, 240);

      // Vertical architectural calibration hairline behind the bracket
      ctx.strokeStyle = "rgba(13, 38, 48, 0.08)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(gateX, height * 0.1);
      ctx.lineTo(gateX, height * 0.9);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw 11 continuous kinetic threads: noisy left -> calibrated harmonic right
      const steps = 92;
      for (let i = 0; i < WAVE_COUNT; i++) {
        const norm = (i / (WAVE_COUNT - 1)) * 2 - 1; // -1 to +1
        const isFocal = FOCAL_INDICES.has(i);
        const startY = centerY + norm * (bandSpan * 0.62);
        const targetY = centerY + norm * (bandSpan * 0.36);

        ctx.beginPath();
        let beadX = 0;
        let beadY = 0;
        const beadT = 0.52 + ((sim.pulse + i * 0.19) % 1) * 0.44;
        let beadCaptured = false;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = t * width * 0.96 + width * 0.02;

          let y: number;
          if (t < 0.44) {
            // Left: scattered incoming demand waves converging toward the [ bracket
            const localT = t / 0.44;
            const envelope = Math.sin(localT * Math.PI * 0.85);
            const rawNoise =
              Math.sin(t * 14 + sim.phase * 1.15 + i * 0.95) * 18 +
              Math.cos(t * 23 - sim.phase * 0.8 + i * 1.7) * 9;
            const hoverDamp =
              pointerRef.current.active && sim.focus > 0.01
                ? 1 - 0.32 * sim.focus
                : 1;
            const driftY =
              startY * (1 - localT * 0.48) + targetY * (localT * 0.48);
            y = driftY + rawNoise * envelope * hoverDamp;
          } else {
            // Right: coherent calibrated harmonic output
            const outT = (t - 0.44) / 0.56;
            const easeIn = Math.min(1, outT * 2.4);
            const harmonicAmp =
              (isFocal ? 15 : 8) * easeIn * (1 - outT * 0.18);
            const harmonic = Math.sin(
              outT * Math.PI * 3.4 - sim.phase * 1.8 + i * 0.14
            );
            const pointerPull = pointerRef.current.active
              ? (pointerRef.current.ny - 0.5) * 14 * sim.focus * easeIn
              : 0;
            y = targetY + harmonic * harmonicAmp + pointerPull;
          }

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          if (isFocal && !beadCaptured && t >= beadT) {
            beadX = x;
            beadY = y;
            beadCaptured = true;
          }
        }

        if (isFocal) {
          ctx.strokeStyle =
            i === 5
              ? "rgba(224, 109, 83, 0.88)"
              : "rgba(224, 109, 83, 0.48)";
          ctx.lineWidth = i === 5 ? 2 : 1.45;
        } else {
          const alpha = 0.12 + (1 - Math.abs(norm)) * 0.2;
          ctx.strokeStyle = `rgba(27, 67, 83, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 1.1;
        }
        ctx.stroke();

        if (isFocal && beadCaptured) {
          ctx.beginPath();
          ctx.arc(beadX, beadY, i === 5 ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = "#E06D53";
          ctx.fill();
        }
      }

      // Structural IDO Tech Left Bracket [ at threshold
      const bTop = centerY - bandSpan * 0.46;
      const bBot = centerY + bandSpan * 0.46;
      const bRight = gateX + 18;
      const bLeft = gateX - 6;
      const radius = 8;

      ctx.strokeStyle = "#1B4353";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(bRight, bTop);
      ctx.lineTo(bLeft + radius, bTop);
      ctx.quadraticCurveTo(bLeft, bTop, bLeft, bTop + radius);
      ctx.lineTo(bLeft, bBot - radius);
      ctx.quadraticCurveTo(bLeft, bBot, bLeft + radius, bBot);
      ctx.lineTo(bRight, bBot);
      ctx.stroke();

      // Subtle architectural crosshairs at gate ends
      ctx.strokeStyle = "rgba(13, 38, 48, 0.24)";
      ctx.lineWidth = 1;
      [bTop - 22, bBot + 22].forEach((cy) => {
        ctx.beginPath();
        ctx.moveTo(gateX - 5, cy);
        ctx.lineTo(gateX + 5, cy);
        ctx.moveTo(gateX, cy - 5);
        ctx.lineTo(gateX, cy + 5);
        ctx.stroke();
      });
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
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
    ro.observe(container);

    let phaseAnim: ReturnType<typeof animate> | null = null;
    let pulseAnim: ReturnType<typeof animate> | null = null;
    let hoverAnim: ReturnType<typeof animate> | null = null;

    if (shouldAnimate) {
      phaseAnim = animate(sim, {
        phase: Math.PI * 2,
        duration: 5400,
        loop: true,
        ease: "linear",
        onUpdate: draw,
      });
      pulseAnim = animate(sim, {
        pulse: 1,
        duration: 3800,
        loop: true,
        ease: "linear",
      });
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!shouldAnimate) return;
      const rect = container.getBoundingClientRect();
      pointerRef.current.active = true;
      pointerRef.current.nx = Math.min(
        1,
        Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width))
      );
      pointerRef.current.ny = Math.min(
        1,
        Math.max(0, (e.clientY - rect.top) / Math.max(1, rect.height))
      );
      hoverAnim?.pause();
      hoverAnim = animate(sim, {
        focus: 1,
        duration: 420,
        ease: "outQuad",
        onUpdate: draw,
      });
    };

    const onPointerLeave = () => {
      if (!shouldAnimate) return;
      pointerRef.current.active = false;
      hoverAnim?.pause();
      hoverAnim = animate(sim, {
        focus: 0,
        duration: 520,
        ease: "outQuad",
        onUpdate: draw,
      });
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      phaseAnim?.revert();
      pulseAnim?.revert();
      hoverAnim?.revert();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [playing]);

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

          <div className="lg:col-span-6">
            <div
              ref={containerRef}
              className="relative aspect-[16/10] w-full overflow-hidden border border-ido-ink/12 bg-[#F2EFE8] sm:aspect-[4/3] lg:aspect-[5/4.2]"
            >
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Escultura cinética IDO Tech: señales dispersas ingresan por el corchete arquitectónico y se ordenan en ondas armónicas"
                className="block h-full w-full"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ido-ink/10 pt-3 font-mono text-[10.5px] tracking-[0.14em] text-ido-slate uppercase">
              <span>Señal dispersa → Calibración → Conversión</span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-pressed={playing}
                aria-label={
                  playing ? "Pausar animación" : "Activar animación"
                }
                className="inline-flex items-center gap-1.5 font-medium text-ido-steel transition-colors hover:text-ido-ink"
              >
                {playing ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Play className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{playing ? "Pausar" : "Activar"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
