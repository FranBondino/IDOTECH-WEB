import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  height?: number;
  className?: string;
}

const V2_BRACKET =
  "M22.5 17H46.22A27 27 0 0 0 31.39 27.5H26.5Q24 27.5 24 30V56Q24 58.5 26.5 58.5H31.39A27 27 0 0 0 46.22 69H22.5A9 9 0 0 1 13.5 60V26A9 9 0 0 1 22.5 17Z";

const V2_BUBBLE =
  "M70.89 55.64A21.5 21.5 0 1 0 61.55 62.93L73.4 68.7Q74.7 69.3 74.1 67.9ZM43.7 38.9A2.4 2.4 0 0 1 48.5 38.9V47.1A2.4 2.4 0 0 1 43.7 47.1ZM51.1 34.4A2.4 2.4 0 0 1 55.9 34.4V51.6A2.4 2.4 0 0 1 51.1 51.6ZM58.5 37.4A2.4 2.4 0 0 1 63.3 37.4V48.6A2.4 2.4 0 0 1 58.5 48.6Z";

export function BrandLogo({
  variant = "light",
  height = 38,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const bracketFill = isDark ? "#F7F5F0" : "#1B4353";
  const idoFill = isDark ? "#FFFFFF" : "#0D2630";
  const techFill = isDark ? "#BFD4D2" : "#1B4353";
  const width = Math.round((316 / 88) * height);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 316 88"
      width={width}
      height={height}
      fill="none"
      role="img"
      aria-label="IDO Tech — Rosario, Santa Fe, Argentina"
      className={`group select-none transition-transform duration-300 ease-out hover:scale-[1.02] ${className}`}
    >
      <path d={V2_BRACKET} fill={bracketFill} />
      <path
        d={V2_BUBBLE}
        fill="#E06D53"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <text x="91" y="57" fontSize="42">
        <tspan
          fontWeight="800"
          letterSpacing="-1.2"
          fill={idoFill}
          style={{ fontFamily: "var(--font-brand)" }}
        >
          IDO
        </tspan>
        <tspan
          dx="9"
          fontWeight="600"
          letterSpacing="-0.6"
          fill={techFill}
          style={{ fontFamily: "var(--font-brand)" }}
        >
          Tech
        </tspan>
      </text>
    </svg>
  );
}

export function BrandIsotype({
  variant = "light",
  size = 32,
  className = "",
}: {
  variant?: "light" | "dark";
  size?: number;
  className?: string;
}) {
  const bracketFill = variant === "dark" ? "#F7F5F0" : "#1B4353";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 88 88"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d={V2_BRACKET} fill={bracketFill} />
      <path
        d={V2_BUBBLE}
        fill="#E06D53"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
