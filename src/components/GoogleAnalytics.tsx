"use client";

import { useEffect } from "react";
import Script from "next/script";
import {
  AI_REFERRER_HOSTS,
  GA_MEASUREMENT_ID,
  trackEvent,
} from "@/lib/analytics";

const AI_SESSION_KEY = "ido_ai_ref_sent";

export function GoogleAnalytics() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (document.referrer && !window.sessionStorage.getItem(AI_SESSION_KEY)) {
        const refHost = new URL(document.referrer).hostname.toLowerCase();
        const matchedHost = AI_REFERRER_HOSTS.find(
          (host) => refHost === host || refHost.endsWith(`.${host}`)
        );
        if (matchedHost) {
          trackEvent("ai_assistant_visit", {
            ai_source: matchedHost,
            landing_path: window.location.pathname,
          });
          window.sessionStorage.setItem(AI_SESSION_KEY, "1");
        }
      }
    } catch {
      // Ignore malformed referrer or restricted storage access
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (!href) return;

      const location = window.location.pathname;

      if (href.includes("wa.me/")) {
        trackEvent("whatsapp_click", {
          link_location: location,
          link_text: (link.textContent || "").trim().slice(0, 60),
        });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", {
          link_location: location,
        });
      } else if (href.includes("instagram.com/ido_tech")) {
        trackEvent("instagram_click", {
          link_location: location,
        });
      } else if (
        href === "/demo-whatsapp" ||
        href.endsWith("/demo-whatsapp")
      ) {
        trackEvent("demo_whatsapp_open", {
          link_location: location,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        id="ga4-gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
