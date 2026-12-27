"use client";

import React, { useEffect, useRef } from "react";

export function ScrollLighting() {
  const purpleLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = purpleLayerRef.current;
    if (!layer) return;

    // Use native CSS scroll-driven animation when supported
    if (
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }

    let rafId = 0;

    const updateOpacity = () => {
      rafId = 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      layer.style.opacity = progress.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOpacity);
      }
    };

    updateOpacity();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top / Deep Blue Base Layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#04063A",
          backgroundImage:
            "radial-gradient(ellipse 85% 65% at 50% 18%, rgba(48, 80, 232, 0.22) 0%, transparent 72%)",
        }}
      />

      {/* Bottom / Purple Cross-fade Layer */}
      <div
        ref={purpleLayerRef}
        className="scroll-lighting-purple absolute inset-0 will-change-[opacity]"
        style={{
          opacity: 0,
          backgroundColor: "#24084A",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 82%, rgba(153, 85, 240, 0.24) 0%, rgba(240, 96, 255, 0.1) 44%, transparent 76%)",
        }}
      />
    </div>
  );
}
