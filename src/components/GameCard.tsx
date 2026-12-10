"use client";

import React, { useState } from "react";
import type { ReleasedGame } from "@/data/games";
import type { GameAssetAvailability } from "@/lib/game-assets";
import { GameMedia } from "./GameMedia";
import { ExternalArrow, ItchIcon } from "./PixelArt";

interface GameCardProps {
  game: ReleasedGame;
  availability: GameAssetAvailability;
}

export function GameCard({ game, availability }: GameCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const detailsId = `game-details-${game.slug}`;
  const isDesktopOnly = game.slug === "break-out";

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded border border-[#1e2230] bg-[#10121a]/90 backdrop-blur-md transition-all hover:border-[#f55fff]/60 hover:shadow-[0_0_20px_rgba(245,95,255,0.12)]">
      {/* Top terminal bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e2230] bg-[#0c0e17]/95 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-pixel text-xs text-[#f55fff]">
            {game.number}
          </span>
          <span className="inline-flex items-center gap-1.5 border border-[#10b981]/40 bg-[#10b981]/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#6ee7b7]">
            <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
            <span>RELEASED</span>
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#94a3b8]">{game.jam}</span>
      </div>

      {/* Lazy-loaded cover / looping preview */}
      <GameMedia game={game} availability={availability} />

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-pixel text-base font-bold text-[#f4f4f5] sm:text-lg">
              {game.title}
            </h4>
            <span
              className={`font-mono text-[11px] px-2 py-0.5 border ${
                isDesktopOnly
                  ? "border-[#f59e0b]/40 bg-[#f59e0b]/10 text-[#fcd34d]"
                  : "border-[#314ee2]/50 bg-[#314ee2]/15 text-[#93c5fd]"
              }`}
            >
              {isDesktopOnly ? "Desktop only" : "Browser"}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
            {game.pitch}
          </p>

          {/* Tags */}
          <ul
            aria-label={`${game.title} tags`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {game.tags.map((tag) => (
              <li
                key={tag}
                className="border border-[#1e2230] bg-[#0c0e17] px-2 py-0.5 font-mono text-[11px] text-[#94a3b8]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#f55fff] bg-[#f55fff]/15 px-4 py-2 font-pixel text-xs text-[#f4f4f5] transition-all hover:bg-[#f55fff]/30 hover:shadow-[0_0_15px_rgba(245,95,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
              aria-label={`Play ${game.title} on itch.io (opens in new tab)`}
            >
              <ItchIcon className="h-3.5 w-3.5 text-[#fa5c5c]" />
              <span>Play on itch.io</span>
              <ExternalArrow className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-expanded={showDetails}
              aria-controls={detailsId}
              onClick={() => setShowDetails((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-[#1e2230] bg-[#0c0e17] px-3.5 py-2 font-mono text-xs text-[#cbd5e1] transition-colors hover:border-[#314ee2] hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              <span>{showDetails ? "Hide details" : "Details"}</span>
              <span aria-hidden="true">{showDetails ? "−" : "+"}</span>
            </button>
          </div>

          {showDetails && (
            <div
              id={detailsId}
              className="mt-4 space-y-2.5 border-t border-[#1e2230] pt-4 text-xs leading-relaxed text-[#cbd5e1]"
            >
              <p>{game.details}</p>
              <dl className="space-y-1.5 font-mono text-[11px] text-[#94a3b8]">
                <div>
                  <dt className="inline font-semibold text-[#f4f4f5]">
                    Controls:{" "}
                  </dt>
                  <dd className="inline">{game.controls}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#f4f4f5]">
                    Build:{" "}
                  </dt>
                  <dd className="inline">{game.tech}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#f4f4f5]">
                    Platform:{" "}
                  </dt>
                  <dd className="inline">{game.platformNote}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
