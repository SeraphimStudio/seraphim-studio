import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GitHubIcon } from "./PixelArt";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1e2230] bg-[#090a0f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
        {/* Brand Wordmark & Official SERAPHIM.png Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-decoration-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
          aria-label="Seraphim Studio Home"
        >
          <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded bg-[#10121a] p-0.5 border border-[#1e2230] group-hover:border-[#f55fff] transition-colors">
            <Image
              src="/SERAPHIM.png"
              alt="Seraphim Studio Logo"
              width={28}
              height={28}
              className="h-full w-full object-contain pixel-art transition-transform group-hover:scale-110"
              priority
            />
          </div>
          <span className="font-pixel text-xs tracking-wider text-[#f4f4f5] group-hover:text-[#f55fff] transition-colors sm:text-sm">
            SERAPHIM STUDIO
          </span>
        </Link>

        {/* Minimal Navigation & External GitHub */}
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Main Navigation" className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/#about"
              className="py-1 text-xs font-mono text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              About
            </Link>
            <Link
              href="/#games"
              className="py-1 text-xs font-mono text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              Games
            </Link>
            <Link
              href="/devlog"
              className="py-1 text-xs font-mono text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              Devlog
            </Link>
            <Link
              href="/#contact"
              className="py-1 text-xs font-mono text-[#94a3b8] transition-colors hover:text-[#f55fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            >
              Contact
            </Link>
          </nav>

          <div className="h-3 w-[1px] bg-[#1e2230]" aria-hidden="true" />

          {/* GitHub Profile */}
          <a
            href="https://github.com/rajeshmohanty007-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded border border-[#1e2230] bg-[#10121a]/90 px-2.5 py-1 text-xs font-mono text-[#94a3b8] transition-all hover:border-[#314ee2] hover:bg-[#314ee2]/15 hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
            aria-label="GitHub Profile (opens in new tab)"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
