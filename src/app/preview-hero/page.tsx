import type { Metadata } from "next";
import React from "react";
import { HeroPreviewSwitcher } from "@/components/hero-variants/HeroPreviewSwitcher";

export const metadata: Metadata = {
  title: "Comparativa de Hero (3 Opciones) | IDO Tech",
  description:
    "Laboratorio interno de comparación responsive para elegir la pieza protagonista del Hero de IDO Tech.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewHeroPage() {
  return <HeroPreviewSwitcher />;
}
