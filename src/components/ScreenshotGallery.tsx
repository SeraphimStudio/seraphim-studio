"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { GameScreenshot } from "@/data/games";
import { Lightbox } from "./Lightbox";

interface ScreenshotGalleryProps {
  title: string;
  screenshots: GameScreenshot[];
  variant: "featured" | "compact";
}

export function ScreenshotGallery({
  title,
  screenshots,
  variant,
}: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (screenshots.length === 0) {
    return null;
  }

  const active = screenshots[selectedIndex] ?? screenshots[0];

  return (
    <div>
      {variant === "featured" ? (
        <div className="space-y-3">
          {/* Large Active Screenshot */}
          <button
            type="button"
            onClick={() => setLightboxIndex(selectedIndex)}
            aria-label={`Open ${title} screenshot ${selectedIndex + 1} of ${screenshots.length} in lightbox`}
            className="group relative block w-full cursor-pointer overflow-hidden rounded border border-border bg-background text-left transition-colors hover:border-magenta/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
          >
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 1120px"
              className="h-auto w-full object-contain"
            />
            <span className="pointer-events-none absolute right-3 bottom-3 rounded border border-border bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm transition-colors group-hover:border-magenta group-hover:text-magenta">
              View full screen
            </span>
          </button>

          {/* Thumbnails */}
          {screenshots.length > 1 && (
            <div
              className="flex flex-wrap gap-3"
              role="group"
              aria-label={`${title} screenshot thumbnails`}
            >
              {screenshots.map((shot, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`Show ${title} screenshot ${idx + 1} of ${screenshots.length}`}
                    onClick={() => setSelectedIndex(idx)}
                    className={`min-h-[44px] cursor-pointer overflow-hidden rounded border bg-background p-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta ${
                      isActive
                        ? "border-magenta shadow-[0_0_12px_rgba(240,96,255,0.28)]"
                        : "border-border opacity-75 hover:border-violet hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      sizes="160px"
                      className="h-14 w-auto object-contain sm:h-20"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div
          className="grid grid-cols-3 gap-2.5"
          role="group"
          aria-label={`${title} screenshots`}
        >
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${title} screenshot ${idx + 1} of ${screenshots.length} in lightbox`}
              className="group relative flex aspect-video min-h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-surface/40 p-0.5 transition-all hover:bg-violet/20 hover:shadow-[0_0_16px_rgba(240,96,255,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                sizes="(max-width: 768px) 30vw, 170px"
                className="h-full w-full rounded object-contain transition-transform duration-200 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      )}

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
