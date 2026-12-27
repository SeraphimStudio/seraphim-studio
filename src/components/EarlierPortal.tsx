"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { ReleasedGame } from "@/data/games";
import { ExternalArrow, ItchIcon } from "./Icons";
import { ScreenshotGallery } from "./ScreenshotGallery";

interface EarlierPortalProps {
  game: ReleasedGame;
}

const BUBBLES = [
  { left: "18%", bottom: "10%", size: 10, delay: "0s", duration: "6.5s" },
  { left: "34%", bottom: "18%", size: 7, delay: "1.4s", duration: "7.8s" },
  { left: "58%", bottom: "8%", size: 12, delay: "2.6s", duration: "6.9s" },
  { left: "74%", bottom: "22%", size: 8, delay: "0.8s", duration: "8.2s" },
  { left: "44%", bottom: "14%", size: 6, delay: "3.7s", duration: "7.2s" },
];

export function EarlierPortal({ game }: EarlierPortalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isBreakOut = game.slug === "break-out";
  const isBelowBlue = game.slug === "below-the-blue";
  const clipId = `sanctum-portal-clip-${game.slug}`;
  const strokeId = `sanctum-portal-stroke-${game.slug}`;

  return (
    <div className="flex flex-col items-center">
      {/* Tall Pointed Arched Portal */}
      <div className="group relative aspect-[4/5] w-full max-w-[360px]">
        {/* Inline objectBoundingBox clipPath for pointed sanctum arch */}
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.02,1 L 0.02,0.34 Q 0.02,0.1 0.5,0.015 Q 0.98,0.1 0.98,0.34 L 0.98,1 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Soft outer aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-t-full opacity-45 blur-2xl transition-opacity duration-500 group-hover:opacity-75"
          style={{
            background: isBreakOut
              ? "radial-gradient(circle at 50% 45%, rgba(240, 96, 255, 0.28), transparent 72%)"
              : "radial-gradient(circle at 50% 45%, rgba(48, 80, 232, 0.36), transparent 72%)",
          }}
        />

        {/* Clipped Portal Chamber */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            clipPath: `url(#${clipId})`,
            backgroundColor: isBreakOut ? "#222034" : "#04063A",
          }}
        >
          {/* Cover Art (uncropped / unstretched faces & titles) */}
          {isBreakOut ? (
            <div className="flex h-full w-full items-center justify-center bg-[#222034] px-3 pt-10 pb-16">
              <Image
                src={game.coverSrc}
                alt={game.coverAlt}
                width={game.coverWidth}
                height={game.coverHeight}
                loading="lazy"
                sizes="(max-width: 768px) 90vw, 360px"
                className="h-auto w-full object-contain"
              />
            </div>
          ) : (
            <Image
              src={game.coverSrc}
              alt={game.coverAlt}
              width={game.coverWidth}
              height={game.coverHeight}
              loading="lazy"
              sizes="(max-width: 768px) 90vw, 360px"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
          )}

          {/* Drifting Underwater Bubbles (Below the Blue only) */}
          {isBelowBlue && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {BUBBLES.map((b, i) => (
                <span
                  key={i}
                  className="animate-bubble-drift absolute rounded-full border border-[#38B6FF]/60 bg-[#38B6FF]/20"
                  style={{
                    left: b.left,
                    bottom: b.bottom,
                    width: `${b.size}px`,
                    height: `${b.size}px`,
                    animationDelay: b.delay,
                    animationDuration: b.duration,
                  }}
                />
              ))}
            </div>
          )}

          {/* Resting Base Scrim & Title */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent px-5 pt-16 pb-5 text-center transition-opacity duration-300 ${
              isOpen
                ? "opacity-0"
                : "opacity-100 group-hover:opacity-0 group-focus-within:opacity-0"
            }`}
          >
            <h4 className="font-heading text-xl font-bold text-foreground">
              {game.title}
            </h4>
            {game.jam && (
              <p className="mt-0.5 text-xs text-text-muted">{game.jam}</p>
            )}
            <p className="mt-2 text-xs tracking-wider uppercase text-magenta">
              Tap or hover for details
            </p>
          </div>

          {/* Interactive Toggle Layer (tap on mobile / keyboard toggle) */}
          <button
            type="button"
            aria-expanded={isOpen}
            aria-label={`${isOpen ? "Hide" : "Show"} ${game.title} details and play link`}
            onClick={() => setIsOpen((prev) => !prev)}
            className="absolute inset-0 z-10 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-magenta"
          />

          {/* Revealed Details & Gold Play Button */}
          <div
            className={`absolute inset-0 z-20 flex flex-col justify-end bg-background/90 px-6 pt-14 pb-6 text-center backdrop-blur-md transition-opacity duration-300 ${
              isOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
            }`}
          >
            <div className="flex flex-col items-center">
              {game.jam && (
                <span className="text-xs font-medium tracking-wider uppercase text-magenta">
                  {game.jam}
                </span>
              )}
              <h4 className="mt-1 font-heading text-2xl font-bold text-foreground">
                {game.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                {game.pitch}
              </p>

              <p className="mt-3 text-xs text-foreground/90">
                {game.platformNote}
              </p>
              {game.controls && (
                <p className="mt-1.5 text-xs leading-relaxed text-text-subtle">
                  {game.controls}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-background transition-all hover:bg-gold/90 hover:shadow-[0_0_20px_rgba(239,192,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Play ${game.title} on itch.io (opens in new tab)`}
                >
                  <ItchIcon className="h-4 w-4" />
                  <span>Play on itch.io</span>
                  <ExternalArrow className="h-3.5 w-3.5" />
                </a>

                {isOpen && (
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-surface px-4 text-xs text-text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Pointed Arch Glow Outline */}
        <svg
          viewBox="0 0 400 500"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        >
          <defs>
            <linearGradient id={strokeId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor={isBreakOut ? "#F060FF" : "#38B6FF"}
                stopOpacity="0.85"
              />
              <stop
                offset="60%"
                stopColor={isBreakOut ? "#9955F0" : "#3050E8"}
                stopOpacity="0.5"
              />
              <stop offset="100%" stopColor="#3050E8" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M 8 498 L 8 170 Q 8 50 200 8 Q 392 50 392 170 L 392 498"
            stroke={`url(#${strokeId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Break Out Screenshot Strip (opens in shared Lightbox) */}
      {game.screenshots.length > 0 && (
        <div className="mt-5 w-full max-w-[360px]">
          <ScreenshotGallery
            title={game.title}
            screenshots={game.screenshots}
            variant="compact"
          />
        </div>
      )}
    </div>
  );
}
