import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchAgents = [
    "*",
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Claude-Web",
    "Google-Extended",
    "Applebot-Extended",
  ];

  return {
    rules: aiAndSearchAgents.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: "https://www.idotech.com.ar/sitemap.xml",
  };
}
