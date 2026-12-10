"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ReleasedGame } from "@/data/games";
import type { GameAssetAvailability } from "@/lib/game-assets";

interface GameMediaProps {
  game: ReleasedGame;
  availability: GameAssetAvailability;
}

export function GameMedia({ game, availability }: GameMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [coverError, setCoverError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const hasVideo = (availability.hasWebm || availability.hasMp4) && !videoError;
  const showCoverImage = availability.hasCover && !coverError;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (!hasVideo) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasVideo]);

  const shouldPlayVideo =
    hasVideo && inView && !prefersReducedMotion && !pausedByUser;

  return (
    <div
      ref={containerRef}
      className="relative aspect-video w-full overflow-hidden border-b border-[#1e2230] bg-[#090b14]"
    >
      {showCoverImage ? (
        <Image
          src={game.coverSrc}
          alt={game.coverAlt}
          fill
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          onError={() => setCoverError(true)}
        />
      ) : (
        <div
          role="img"
          aria-label={game.coverAlt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#090b14] p-6 text-center"
        >
          <span className="font-pixel text-sm text-[#f4f4f5] sm:text-base">
            {game.title}
          </span>
          <span className="mt-2 font-mono text-[11px] text-[#94a3b8]">
            {game.tech}
          </span>
        </div>
      )}

      {shouldPlayVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={showCoverImage ? game.coverSrc : undefined}
          onError={() => setVideoError(true)}
          aria-label={`${game.title} looping gameplay preview`}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {availability.hasWebm && (
            <source src={game.webmSrc} type="video/webm" />
          )}
          {availability.hasMp4 && (
            <source src={game.mp4Src} type="video/mp4" />
          )}
        </video>
      )}

      {hasVideo && (
        <div className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-2">
          {prefersReducedMotion ? (
            <span className="border border-[#1e2230] bg-[#090a0f]/90 px-2 py-0.5 font-mono text-[10px] text-[#94a3b8]">
              REDUCED MOTION: STATIC
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setPausedByUser((prev) => !prev)}
              className="border border-[#1e2230] bg-[#090a0f]/90 px-2 py-1 font-mono text-[10px] text-[#cbd5e1] transition-colors hover:border-[#f55fff] hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              {pausedByUser ? "Play preview" : "Pause preview"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
