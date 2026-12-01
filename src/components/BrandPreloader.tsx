"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const V2_BRACKET =
  "M22.5 17H46.22A27 27 0 0 0 31.39 27.5H26.5Q24 27.5 24 30V56Q24 58.5 26.5 58.5H31.39A27 27 0 0 0 46.22 69H22.5A9 9 0 0 1 13.5 60V26A9 9 0 0 1 22.5 17Z";

const V2_BUBBLE =
  "M70.89 55.64A21.5 21.5 0 1 0 61.55 62.93L73.4 68.7Q74.7 69.3 74.1 67.9ZM43.7 38.9A2.4 2.4 0 0 1 48.5 38.9V47.1A2.4 2.4 0 0 1 43.7 47.1ZM51.1 34.4A2.4 2.4 0 0 1 55.9 34.4V51.6A2.4 2.4 0 0 1 51.1 51.6ZM58.5 37.4A2.4 2.4 0 0 1 63.3 37.4V48.6A2.4 2.4 0 0 1 58.5 48.6Z";

export function BrandPreloader({ onLiftStart }: { onLiftStart: () => void }) {
  const [visible, setVisible] = useState(true);
  const onLiftStartRef = useRef(onLiftStart);
  onLiftStartRef.current = onLiftStart;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onLiftStartRef.current();
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      onLiftStartRef.current();
      setVisible(false);
    }, 540);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={false}
          exit={{
            y: "-100%",
            transition: { duration: 0.48, ease: [0.76, 0, 0.24, 1] },
          }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ido-ink bg-dot-grid-dark text-white"
        >
          <div className="flex flex-col items-center gap-5 px-6">
            <div className="flex items-center gap-3.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 88 88"
                width={48}
                height={48}
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d={V2_BRACKET}
                  fill="#F7F5F0"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                />
                <motion.path
                  d={V2_BUBBLE}
                  fill="#E06D53"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  style={{ transformOrigin: "53.5px 43px" }}
                  initial={{ scale: 0.84, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                />
              </svg>

              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.34,
                  delay: 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="font-brand text-3xl tracking-[-0.03em] text-white"
              >
                <span className="font-bold">IDO</span>{" "}
                <span className="font-semibold text-ido-bruma">Tech</span>
              </motion.span>
            </div>

            <div className="flex flex-col items-center gap-2.5">
              <div className="h-[2px] w-44 overflow-hidden bg-white/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                  className="h-full w-full origin-left bg-ido-terracota"
                />
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.12 }}
                className="font-mono text-[10.5px] tracking-[0.18em] text-ido-bruma uppercase"
              >
                IDO TECH · SISTEMAS &amp; LENGUAJE
              </motion.span>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 left-0 h-[2px] w-full bg-ido-terracota" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function RouteProgressBar() {
  const pathname = usePathname() || "/";
  const reduced = useReducedMotion();
  const prevPathRef = useRef<string>(pathname);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setCycle((c) => c + 1);
    }
  }, [pathname]);

  if (reduced || cycle === 0) return null;

  return (
    <motion.div
      key={cycle}
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: [0, 0.85, 1], opacity: [1, 1, 0] }}
      transition={{ duration: 0.45, times: [0, 0.7, 1], ease: EDITORIAL_EASE }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[80] h-[2px] origin-left bg-ido-terracota"
      aria-hidden="true"
    />
  );
}
