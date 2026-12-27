"use client";

import React, { useEffect, useRef, useState } from "react";

interface SpriteAnimatorProps {
  src: string;
  alt: string;
  frames: number;
  rows?: number;
  fps?: number;
  className?: string;
}

export function SpriteAnimator({
  src,
  alt,
  frames,
  rows = 1,
  fps = 7,
  className = "",
}: SpriteAnimatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLImageElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    if (prefersReducedMotion || !isInView || frames <= 1) {
      if (prefersReducedMotion) {
        strip.style.transform = "translate3d(0%, 0, 0)";
      }
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let currentFrame = 0;
    const frameDuration = 1000 / fps;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 250);
      lastTime = now;

      if (!document.hidden) {
        elapsed += dt;
        if (elapsed >= frameDuration) {
          const steps = Math.floor(elapsed / frameDuration);
          elapsed -= steps * frameDuration;
          currentFrame = (currentFrame + steps) % frames;
          strip.style.transform = `translate3d(-${(currentFrame * 100) / frames}%, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isInView, frames, fps]);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-square overflow-hidden ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={stripRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="pointer-events-none block max-w-none select-none will-change-transform"
        style={{
          width: `${frames * 100}%`,
          height: `${rows * 100}%`,
          transform: "translate3d(0%, 0, 0)",
        }}
      />
    </div>
  );
}
