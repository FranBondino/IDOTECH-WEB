import React from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Layers } from "lucide-react";
import {
  FAQ_ITEMS,
  FORMACION_SIMULATORS,
  JSON_LD_GRAPH,
} from "@/data/site-content";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveShowcaseBand } from "@/components/InteractiveShowcaseBand";
import { ServicesBentoSection } from "@/components/ServicesBentoSection";
import { AboutTeamSection } from "@/components/AboutTeamSection";
import { TestimonialVideoSection } from "@/components/TestimonialVideoSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import {
  Reveal,
  ScrollParallax,
  SpotlightSurface,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_GRAPH) }}
      />

      <HeroSection />
      <InteractiveShowcaseBand />
      <ServicesBentoSection />

      {/* Spotlight resumido de Vertical Formación IT & IA */}
      <section
        id="formacion"
        className="relative overflow-x-clip bg-ido-ink py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpotlightSurface className="grid items-center gap-8 rounded-[4px] border border-white/15 bg-[#12313D]/65 p-6 lg:grid-cols-12 lg:p-8">
            <Reveal direction="left" className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-bruma uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>03 / Vertical Dedicada · Rentabilidad con IA</span>
              </div>

              <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
                IDO Tech · Formación IT &amp; IA para equipos y PMs
              </h2>

              <p className="text-base leading-relaxed text-ido-bruma/90">
                Capacitación B2B <em>in-company</em> y mentorías 1-a-1 /
                cohortes apoyadas en <strong>simuladores propios en vivo</strong>{" "}
                para que producto y operaciones decidan arquitectura, costos y
                despliegue con evidencia.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {FORMACION_SIMULATORS.map((sim) => (
                  <span
                    key={sim}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-ido-bruma/30 bg-black/25 px-2.5 py-1 font-mono text-[11px] font-medium text-ido-bruma"
                  >
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    {sim}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/formacion-it-ia"
                  className="inline-flex items-center gap-2 rounded-[3px] bg-ido-bruma px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
                >
                  <span>Abrir simulador FinOps y programas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contacto?servicio=formacion"
                  data-service="formacion"
                  className="inline-flex items-center rounded-[3px] border border-white/25 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Consultar programa
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[3px] border border-white/15 bg-[#081920]">
                <ScrollParallax offset={14}>
                  <img
                    src="/images/visual-3d-dark.jpg"
                    alt="Visualización modular de arquitectura e IA para IDO Tech Formación IT & IA"
                    className="aspect-[16/10] w-full scale-[1.06] object-cover"
                  />
                </ScrollParallax>
              </div>
            </Reveal>
          </SpotlightSurface>
        </div>
      </section>

      <AboutTeamSection showDirectoryLink />

      <TestimonialVideoSection tone="dark" id="testimonio" showAutomationLink />

      <FaqList
        items={FAQ_ITEMS}
        kicker="05 / Preguntas Frecuentes"
        heading="Alcances y criterio de trabajo"
      />

      <CtaBanner
        title="Empecemos por la evidencia real de tu ecosistema"
        description="Hablá directamente con los socios fundadores desde Rosario, Santa Fe hacia Argentina, LATAM y cuentas ES/EN. Diagnóstico inicial en 3–5 días."
        primaryLabel="Solicitar diagnóstico (3–5 días)"
        service="diagnostico"
      />
    </>
  );
}
