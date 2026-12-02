"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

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
