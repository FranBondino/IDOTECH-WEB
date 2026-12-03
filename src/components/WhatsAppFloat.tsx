"use client";

import React, { useEffect, useState } from "react";
import { COMPANY_CONTACT } from "@/data/site-content";

export function WhatsAppFloat() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("embed") === "1") {
      setHidden(true);
    }
  }, []);

  if (hidden) return null;

  return (
    <a
      href={COMPANY_CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a IDO Tech por WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-white/25 bg-[#1F8A4C] px-3.5 text-white shadow-ido-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16733D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ido-ink sm:right-6 sm:bottom-6 sm:px-4"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={21}
        height={21}
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 3C8.82 3 3 8.82 3 16c0 2.54.73 4.91 1.99 6.92L3.5 28.5l5.76-1.46A12.92 12.92 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M21.85 18.92c-.31-.16-1.84-.91-2.12-1.01-.28-.1-.49-.16-.7.16-.21.31-.8 1.01-.98 1.22-.18.21-.36.23-.67.08-.31-.16-1.31-.48-2.49-1.54-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53l-.6-.01c-.21 0-.54.08-.83.39-.28.31-1.09 1.06-1.09 2.59s1.11 3 1.27 3.21c.16.21 2.19 3.35 5.31 4.69.74.32 1.32.51 1.77.65.74.24 1.42.2 1.95.12.6-.09 1.84-.75 2.1-1.48.26-.73.26-1.35.18-1.48-.08-.13-.29-.21-.6-.36z"
          fill="currentColor"
        />
      </svg>
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
