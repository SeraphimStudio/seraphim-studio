import React from "react";
import Link from "next/link";
import Image from "next/image";
import { GitHubIcon } from "./Icons";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/45 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        {/* Brand Wordmark & Official SERAPHIM.png Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 text-decoration-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:gap-2.5"
          aria-label="Seraphim Studio Home"
        >
          <div className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded bg-surface p-0.5 border border-border group-hover:border-magenta transition-colors sm:h-8 sm:w-8">
            <Image
              src="/SERAPHIM.png"
              alt="Seraphim Studio Logo"
              width={28}
              height={28}
              className="h-full w-full object-contain transition-transform group-hover:scale-110"
              priority
            />
          </div>
          <span className="whitespace-nowrap font-heading text-[11px] font-semibold tracking-normal text-foreground group-hover:text-magenta transition-colors sm:text-sm sm:tracking-wider">
            SERAPHIM STUDIO
          </span>
        </Link>

        {/* Minimal Navigation & External GitHub */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <nav aria-label="Main Navigation" className="flex items-center gap-2.5 sm:gap-5">
            <Link
              href="/#about"
              className="whitespace-nowrap py-1 text-xs text-text-muted transition-colors hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:text-sm"
            >
              About
            </Link>
            <Link
              href="/#games"
              className="whitespace-nowrap py-1 text-xs text-text-muted transition-colors hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:text-sm"
            >
              Games
            </Link>
            <Link
              href="/#contact"
              className="whitespace-nowrap py-1 text-xs text-text-muted transition-colors hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:text-sm"
            >
              Contact
            </Link>
          </nav>

          <div className="h-3 w-[1px] bg-border" aria-hidden="true" />

          {/* GitHub Profile */}
          <a
            href="https://github.com/rajeshmohanty007-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 rounded border border-border bg-surface px-2 py-1 text-xs text-text-muted transition-all hover:border-blue hover:bg-blue/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta sm:px-2.5 sm:text-sm"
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
