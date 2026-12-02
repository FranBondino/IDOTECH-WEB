import type { Metadata } from "next";
import React from "react";
import { HeroPreviewSwitcher } from "@/components/hero-variants/HeroPreviewSwitcher";

export const metadata: Metadata = {
  title: "Comparativa Finalista: Opción B vs Opción D | IDO Tech",
  description:
    "Laboratorio interno de comparación responsive entre los finalistas de Stitch + anime.js v5 (Monolito Oscuro vs Lente Rayos-X).",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewHeroPage() {
  return <HeroPreviewSwitcher />;
}
