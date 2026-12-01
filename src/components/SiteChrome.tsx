"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BrandPreloader, RouteProgressBar } from "./BrandPreloader";
import { EDITORIAL_EASE, IntroProvider } from "./MotionPrimitives";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [introReady, setIntroReady] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const prevPathRef = useRef<string>(pathname);

  useEffect(() => {
    const safetyTimer = window.setTimeout(() => {
      setIntroReady(true);
    }, 900);
    return () => window.clearTimeout(safetyTimer);
  }, []);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setHasNavigated(true);
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider value={introReady}>
        <BrandPreloader onLiftStart={() => setIntroReady(true)} />
        <RouteProgressBar />

        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[3px] focus:bg-ido-steel focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido principal
        </a>

        <Navbar />

        <main id="contenido">
          <motion.div
            key={pathname}
            initial={hasNavigated ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
          >
            {children}
          </motion.div>
        </main>

        <Footer />
      </IntroProvider>
    </MotionConfig>
  );
}
