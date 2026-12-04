import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");
  return [
    {
      url: "https://idotech.ar/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://idotech.ar/servicios",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://idotech.ar/servicios/seo-geo",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://idotech.ar/servicios/automatizacion-whatsapp-ia",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://idotech.ar/demo-whatsapp",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://idotech.ar/servicios/desarrollo-software",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://idotech.ar/servicios/ingles-esp-equipos",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://idotech.ar/formacion-it-ia",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://idotech.ar/nosotros",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://idotech.ar/contacto",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
