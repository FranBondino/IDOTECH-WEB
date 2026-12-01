import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ServiceKey } from "@/data/site-content";
import { Reveal } from "./MotionPrimitives";

export function CtaBanner({
  kicker = "Siguiente paso basado en evidencia",
  title,
  description,
  primaryLabel,
  service,
  whatsappHref = "https://wa.me/5493415596906",
  whatsappLabel = "Hablar por WhatsApp",
}: {
  kicker?: string;
  title: string;
  description: string;
  primaryLabel: string;
  service: ServiceKey;
  whatsappHref?: string;
  whatsappLabel?: string;
}) {
  return (
    <section className="overflow-x-clip border-t border-white/10 bg-ido-ink py-14 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal y={30} scale={0.985}>
          <div className="flex flex-col justify-between gap-8 rounded-[4px] border border-ido-bruma/25 bg-ido-steel/40 p-7 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-claro uppercase">
              <span
                className="h-1.5 w-1.5 bg-ido-terracota"
                aria-hidden="true"
              />
              <span>{kicker}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ido-cream/90 sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/contacto?servicio=${service}`}
              data-service={service}
              className="inline-flex items-center gap-2 rounded-[3px] bg-white px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-ido-mist"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[3px] border border-ido-bruma/40 bg-black/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/40"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{whatsappLabel}</span>
            </a>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
