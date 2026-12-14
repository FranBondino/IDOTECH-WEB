import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14");
  return [
    {
      url: "https://www.idotech.com.ar",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.idotech.com.ar/servicios",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.idotech.com.ar/servicios/seo-geo",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.idotech.com.ar/demo-whatsapp",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/servicios/desarrollo-software",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/servicios/ingles-esp-equipos",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/formacion-it-ia",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.idotech.com.ar/casos",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.idotech.com.ar/casos/dos-soles",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/casos/impoacuatiq",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/guias/posicionamiento-geo-ia-rosario-argentina",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/guias/automatizacion-whatsapp-ia-empresas-argentina",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.idotech.com.ar/nosotros",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.idotech.com.ar/contacto",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
