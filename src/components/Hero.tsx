import React from "react";
import { HeroPixelScene, GitHubIcon } from "./PixelArt";

export function Hero() {
  return (
    <section className="relative w-full border-b border-[#1e2230] pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Status indicator badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded border border-[#1e2230] bg-[#10121a]/90 backdrop-blur-sm px-3 py-1 font-mono text-[11px] tracking-wider text-[#94a3b8]">
          <span className="h-2 w-2 rounded-none bg-[#f55fff]" aria-hidden="true" />
          <span>INDEPENDENT GAME STUDIO</span>
          <span className="text-[#64748b]" aria-hidden="true">|</span>
          <span className="text-[#314ee2] font-semibold">SERAPHIM</span>
        </div>

        {/* Hero Headline & Intro */}
        <div className="mb-8 max-w-3xl">
          <h1 className="font-pixel text-2xl font-bold tracking-tight text-[#f4f4f5] sm:text-4xl lg:text-5xl leading-tight">
            From nothing, to Something.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-lg sm:leading-8">
            Seraphim Studio is an independent creative space for building games,
            exploring ideas, and bringing imaginative experiences to life.
          </p>
          <p className="mt-2 text-sm font-mono text-[#94a3b8]">
            Small beginnings. Worlds yet to be built.
          </p>

          {/* Action Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#in-development"
              className="inline-flex items-center gap-2 border border-[#f55fff] bg-[#f55fff]/15 px-4 py-2.5 font-pixel text-xs text-[#f4f4f5] transition-all hover:bg-[#f55fff]/30 hover:shadow-[0_0_15px_rgba(245,95,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              <span>Explore In Development</span>
              <span aria-hidden="true">↓</span>
            </a>

            <a
              href="https://github.com/rajeshmohanty007-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#1e2230] bg-[#10121a]/90 px-4 py-2.5 font-mono text-xs text-[#94a3b8] transition-all hover:border-[#314ee2] hover:bg-[#314ee2]/20 hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#314ee2]"
              aria-label="Studio GitHub Profile (opens in new tab)"
            >
              <GitHubIcon className="w-3.5 h-3.5 text-[#314ee2]" />
              <span>GitHub Profile</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Pixel Art Visual Composition */}
        <div className="mt-6">
          <HeroPixelScene />
        </div>
      </div>
    </section>
  );
}
