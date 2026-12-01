"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const IntroContext = createContext<boolean>(true);

export function IntroProvider({
  value,
  children,
}: {
  value: boolean;
  children: React.ReactNode;
}) {
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntroReady(): boolean {
  return useContext(IntroContext);
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y,
  direction = "up",
  distance = 32,
  scale = 0.985,
  duration = 0.64,
  amount = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  scale?: number;
  duration?: number;
  amount?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    direction === "none"
      ? {}
      : y !== undefined
        ? { y }
        : direction === "up"
          ? { y: distance }
          : direction === "down"
            ? { y: -distance }
            : direction === "left"
              ? { x: -distance }
              : { x: distance };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount, margin: "0px 0px -24px 0px" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
  stagger = 0.08,
  delay = 0,
  amount = 0.08,
  role,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
  role?: string;
  "aria-label"?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} role={role} aria-label={ariaLabel}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount, margin: "0px 0px -20px 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 26,
  scale = 0.98,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, scale },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.56, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRule({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`h-px w-full bg-ido-line ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left bg-ido-line ${className}`}
      aria-hidden="true"
    />
  );
}

export function ScrollParallax({
  children,
  className = "",
  offset = 18,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function SpotlightSurface({
  children,
  className = "",
  variant = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "dark" | "light";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight-surface ${
        variant === "light" ? "spotlight-surface--light" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedNumber({
  value,
  formatter,
  className = "",
}: {
  value: number;
  formatter: (val: number) => string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }

    const from = prevRef.current;
    prevRef.current = value;
    const controls = animate(from, value, {
      duration: 0.42,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(latest),
    });

    return () => controls.stop();
  }, [value, reduced]);

  return <span className={className}>{formatter(display)}</span>;
}
