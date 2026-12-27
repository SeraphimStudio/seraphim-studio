import React, { useId } from "react";

interface CrescentTransitionProps {
  flip?: boolean;
  accent?: "violet" | "magenta" | "blue";
}

const ACCENT_MAP = {
  violet: "rgba(153, 85, 240, 0.36)",
  magenta: "rgba(240, 96, 255, 0.32)",
  blue: "rgba(48, 80, 232, 0.38)",
};

export function CrescentTransition({
  flip = false,
  accent = "violet",
}: CrescentTransitionProps) {
  const gradId = useId();
  const glowColor = ACCENT_MAP[accent];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto my-2 flex h-20 w-full max-w-5xl items-center justify-center overflow-hidden px-4 sm:h-28"
    >
      {/* Faint mist pool */}
      <div
        className="absolute left-1/2 top-1/2 h-24 w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 72%)`,
          opacity: 0.45,
        }}
      />

      {/* Emblem-inspired crescent arc */}
      <svg
        viewBox="0 0 800 90"
        fill="none"
        preserveAspectRatio="none"
        className={`relative h-14 w-full max-w-3xl opacity-75 sm:h-20 ${
          flip ? "rotate-180" : ""
        }`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3050E8" stopOpacity="0" />
            <stop offset="28%" stopColor="#9955F0" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#F060FF" stopOpacity="0.7" />
            <stop offset="72%" stopColor="#9955F0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3050E8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 40 22 Q 400 84 760 22"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 140 34 Q 400 72 660 34"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <circle cx="400" cy="53" r="2.5" fill="#F060FF" fillOpacity="0.75" />
      </svg>
    </div>
  );
}
