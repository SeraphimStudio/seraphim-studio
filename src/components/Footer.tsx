import React from "react";
import Image from "next/image";
import { GitHubIcon, ItchIcon } from "./PixelArt";

import { STUDIO_SECONDARY_TAGLINE, STUDIO_TAGLINE } from "@/data/games";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full bg-[#08090f]/95 border-t border-[#1e2230] py-12 text-[#94a3b8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Brand & Closing tagline */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded bg-[#10121a] p-0.5 border border-[#1e2230]">
                <Image
                  src="/SERAPHIM.png"
                  alt="Seraphim Studio Logo"
                  width={20}
                  height={20}
                  className="h-full w-full object-contain pixel-art"
                />
              </div>
              <span className="font-pixel text-xs tracking-wider text-[#f4f4f5]">
                SERAPHIM STUDIO
              </span>
            </div>
            <p className="font-mono text-xs text-[#cbd5e1]">
              {STUDIO_TAGLINE}
            </p>
            <p className="font-mono text-[11px] text-[#94a3b8]">
              {STUDIO_SECONDARY_TAGLINE}
            </p>
          </div>

          {/* Social / External Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/rajeshmohanty007-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
              aria-label="GitHub Profile"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <span className="text-[#1e2230]" aria-hidden="true">|</span>

            <a
              href="https://seraphimstudio.itch.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
              aria-label="Itch.io Hub"
            >
              <ItchIcon className="w-3.5 h-3.5" />
              <span>Itch.io</span>
            </a>

            <span className="text-[#1e2230]" aria-hidden="true">|</span>

            <a
              href="#top"
              className="font-mono text-xs text-[#94a3b8] transition-colors hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Copyright & Technical Subtext */}
        <div className="mt-8 border-t border-[#1e2230] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-[#94a3b8]">
          <div>
            &copy; {currentYear} Seraphim Studio. All rights reserved.
          </div>
          <div>
            Built with ambition and passion. // By Rajesh Mohanty.
          </div>
        </div>
      </div>
    </footer>
  );
}
