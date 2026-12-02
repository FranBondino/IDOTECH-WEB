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
    <section className="overflow-x-clip bg-ido-cream py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal y={24} scale={0.99}>
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-ido-ink p-8 text-white shadow-ido-lg lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                {kicker}
              </div>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ido-cream/90 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/contacto?servicio=${service}`}
                data-service={service}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ido-ink shadow-ido-sm transition-colors hover:bg-ido-mist"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-ido-bruma/40 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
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
