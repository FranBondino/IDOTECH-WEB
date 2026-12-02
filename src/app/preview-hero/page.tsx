import type { Metadata } from "next";
import React from "react";
import { HeroPreviewSwitcher } from "@/components/hero-variants/HeroPreviewSwitcher";

export const metadata: Metadata = {
  title: "Comparativa de Hero (4 Conceptos) | IDO Tech",
  description:
    "Laboratorio interno de comparación responsive con 4 conceptos de alto impacto que fusionan programación y diálogo calibrado.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewHeroPage() {
  return <HeroPreviewSwitcher />;
}
