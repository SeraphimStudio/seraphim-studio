"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import type { GameScreenshot } from "@/data/games";

interface LightboxProps {
  title: string;
  images: GameScreenshot[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  title,
  images,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  // Manage focus entry/restoration and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus to close button on open
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation and focus trapping
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && images.length > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
        return;
      }

      if (event.key === "ArrowRight" && images.length > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % images.length);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const current = images[activeIndex];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot gallery`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 p-4 backdrop-blur-md sm:p-6"
    >
      <div className="flex w-full max-w-5xl flex-col gap-4">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm font-medium text-text-muted">
            <span className="font-heading text-foreground">{title}</span>
            {images.length > 1 && (
              <span className="ml-3 text-text-subtle">
                {activeIndex + 1} / {images.length}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close screenshot lightbox"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-border bg-surface px-3.5 text-sm font-medium text-foreground transition-colors hover:border-magenta hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
          >
            Close
          </button>
        </div>

        {/* Main Image + Prev/Next Controls */}
        <div className="relative flex items-center justify-center gap-2 sm:gap-4">
          {images.length > 1 && (
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex - 1 + images.length) % images.length)
              }
              aria-label="Previous screenshot"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded border border-border bg-surface text-lg text-foreground transition-colors hover:border-magenta hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              ‹
            </button>
          )}

          <div className="flex max-h-[74vh] flex-1 items-center justify-center overflow-hidden rounded border border-border bg-background">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(max-width: 768px) 84vw, 880px"
              priority
              className="max-h-[74vh] h-auto w-auto max-w-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
              aria-label="Next screenshot"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded border border-border bg-surface text-lg text-foreground transition-colors hover:border-magenta hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              ›
            </button>
          )}
        </div>

        {/* Caption */}
        <p className="mx-auto max-w-3xl text-center text-sm text-text-muted">
          {current.alt}
        </p>
      </div>
    </div>
  );
}
