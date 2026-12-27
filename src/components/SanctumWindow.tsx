"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import type { GameScreenshot } from "@/data/games";
import { Lightbox } from "./Lightbox";

interface SanctumWindowProps {
  title: string;
  screenshots: GameScreenshot[];
}

const SLIDE_INTERVAL_MS = 4000;
const SLIDE_TRANSITION_MS = 750;

export function SanctumWindow({ title, screenshots }: SanctumWindowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const archClipId = useId();
  const archStrokeId = useId();
  const count = screenshots.length;

  // Build looped track: [last, ...shots, first, second] so prev & next peeks always exist
  const trackItems =
    count >= 2
      ? [
          screenshots[count - 1],
          ...screenshots,
          screenshots[0],
          screenshots[1 % count],
        ]
      : screenshots;

  const [pos, setPos] = useState(count >= 2 ? 1 : 0);
  const [instant, setInstant] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isAutoPaused =
    count < 2 ||
    prefersReducedMotion ||
    isUserPaused ||
    isHovered ||
    isFocused ||
    !isInView ||
    lightboxIndex !== null;

  const goNext = useCallback(() => {
    if (count < 2) return;
    if (prefersReducedMotion) {
      setInstant(true);
      setPos((prev) => (prev >= count ? 1 : prev + 1));
      return;
    }
    setInstant(false);
    setPos((prev) => (prev >= count + 1 ? count + 1 : prev + 1));
  }, [count, prefersReducedMotion]);

  const goPrev = useCallback(() => {
    if (count < 2) return;
    if (prefersReducedMotion) {
      setInstant(true);
      setPos((prev) => (prev <= 1 ? count : prev - 1));
      return;
    }
    setInstant(false);
    setPos((prev) => (prev <= 0 ? 0 : prev - 1));
  }, [count, prefersReducedMotion]);

  useEffect(() => {
    if (isAutoPaused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        goNext();
      }
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPaused, goNext]);

  // Snap seamlessly back onto real index range [1..count] after clone transition ends
  const handleTrackTransitionEnd = () => {
    if (count < 2) return;
    if (pos === count + 1) {
      setInstant(true);
      setPos(1);
    } else if (pos === 0) {
      setInstant(true);
      setPos(count);
    }
  };

  // Re-enable transitions on the frame after an instant snap
  useEffect(() => {
    if (!instant) return;
    const id = requestAnimationFrame(() => {
      setInstant(false);
    });
    return () => cancelAnimationFrame(id);
  }, [instant]);

  if (count === 0) return null;

  const logicalIndex =
    count >= 2 ? (((pos - 1) % count) + count) % count : 0;
  const activeShot = screenshots[logicalIndex];
  const totalSlots = trackItems.length;

  // Viewport height is 11.5:16 while each slide is 9:16 => peek = 0.1389 of slide height top & bottom
  const translateTrackPct =
    count >= 2 ? -((pos - 0.1389) * (100 / totalSlots)) : 0;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      className="relative mx-auto w-full max-w-4xl"
    >
      {/* Crowned Sanctum Rune Ornament */}
      <div className="pointer-events-none relative z-20 -mb-5 flex justify-center sm:-mb-8">
        <Image
          src="/art/sanctum-rune.webp"
          alt=""
          width={560}
          height={185}
          loading="lazy"
          sizes="(max-width: 640px) 240px, 340px"
          className="h-auto w-56 select-none opacity-85 sm:w-80"
        />
      </div>

      {/* Pointed Sanctum Arch Frame shaped around the landscape sliding window */}
      <div className="relative">
        {/* Inline clipPath matching the inner pointed arch */}
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id={archClipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.032,1 L 0.032,0.311 Q 0.032,0.114 0.5,0.039 Q 0.968,0.114 0.968,0.311 L 0.968,1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Pointed Arch SVG Outline & Faint Ambient Glow */}
        <svg
          viewBox="0 0 1000 720"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
          <defs>
            <linearGradient id={archStrokeId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F060FF" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#9955F0" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#3050E8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M 18 712 L 18 220 Q 18 66 500 12 Q 982 66 982 220 L 982 712"
            stroke={`url(#${archStrokeId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 32 706 L 32 224 Q 32 82 500 28 Q 968 82 968 224 L 968 706"
            stroke={`url(#${archStrokeId})`}
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>

        {/* Soft mist backdrop behind arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-6 bottom-0 rounded-t-[48%] bg-gradient-to-b from-violet/10 via-blue/5 to-transparent blur-2xl"
        />

        {/* Clipped Sliding Window Container (keeps all gliding/peeking shots strictly inside the arch) */}
        <div
          className="relative z-10 overflow-hidden pt-[20%]"
          style={{ clipPath: `url(#${archClipId})` }}
        >
          <div className="mx-auto w-[92%] overflow-hidden">
          <div
            className={`relative w-full overflow-hidden ${
              count >= 2 ? "aspect-[16/11.5]" : "aspect-video"
            }`}
            style={
              count >= 2
                ? {
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                  }
                : undefined
            }
          >
            {/* Track */}
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className="w-full will-change-transform"
              style={{
                transform: `translate3d(0, ${translateTrackPct}%, 0)`,
                transition: instant
                  ? "none"
                  : `transform ${SLIDE_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              {trackItems.map((shot, slotIdx) => {
                const isCentered = count >= 2 ? slotIdx === pos : slotIdx === 0;
                return (
                  <div
                    key={`${shot.src}-${slotIdx}`}
                    className="relative aspect-video w-full"
                    style={{
                      opacity: isCentered ? 1 : 0.22,
                      transition: instant
                        ? "none"
                        : `opacity ${SLIDE_TRANSITION_MS}ms ease`,
                    }}
                  >
                    <button
                      type="button"
                      tabIndex={isCentered ? 0 : -1}
                      aria-hidden={!isCentered}
                      onClick={() => setLightboxIndex(logicalIndex)}
                      aria-label={`Open ${title} screenshot ${logicalIndex + 1} of ${count} in lightbox`}
                      className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        sizes="(max-width: 1024px) 92vw, 820px"
                        className="h-full w-full object-contain"
                      />
                      {isCentered && (
                        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          Open lightbox
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Caption & Window Controls */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 px-2 sm:flex-row">
        <p className="text-center text-sm text-text-muted sm:text-left">
          {activeShot.caption ?? activeShot.alt}
        </p>

        {count >= 2 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-surface/60 text-base text-foreground transition-colors hover:bg-violet/25 hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              aria-pressed={isUserPaused}
              aria-label={
                isUserPaused
                  ? "Play automatic screenshot glide"
                  : "Pause automatic screenshot glide"
              }
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-surface/60 px-4 text-xs font-medium tracking-wider uppercase text-text-muted transition-colors hover:bg-violet/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              {prefersReducedMotion
                ? "Static"
                : isUserPaused
                  ? "Play"
                  : "Pause"}
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-surface/60 text-base text-foreground transition-colors hover:bg-violet/25 hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              ›
            </button>
          </div>
        )}
      </div>

      <Lightbox
        title={title}
        images={screenshots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
