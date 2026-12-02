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
    <section className="overflow-x-clip border-b border-white/12 bg-ido-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal y={20}>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-claro uppercase">
                {kicker}
              </div>
              <h2 className="mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ido-bruma/85 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <Link
                href={`/contacto?servicio=${service}`}
                data-service={service}
                className="inline-flex items-center gap-2 rounded-lg bg-ido-cream px-5 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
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
