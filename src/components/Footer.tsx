import React from "react";
import Image from "next/image";
import { GitHubIcon, ItchIcon } from "./Icons";
import { STUDIO_TAGLINE } from "@/data/games";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full bg-transparent py-12 text-text-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          {/* Brand & Closing tagline */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-center gap-2.5 sm:justify-start">
              <Image
                src="/seraphim-emblem.png"
                alt="Seraphim Studio Emblem"
                width={28}
                height={27}
                loading="lazy"
                className="h-6 w-auto object-contain"
              />
              <span className="font-heading text-xs font-semibold tracking-wider text-foreground">
                SERAPHIM STUDIO
              </span>
            </div>
            <p className="text-sm text-text-muted">{STUDIO_TAGLINE}</p>
          </div>

          {/* Social / External Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/rajeshmohanty007-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
              aria-label="GitHub Profile"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://seraphimstudio.itch.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
              aria-label="Itch.io Hub"
            >
              <ItchIcon className="h-3.5 w-3.5" />
              <span>Itch.io</span>
            </a>

            <a
              href="#top"
              className="flex min-h-[44px] items-center text-sm text-text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              Back to Top ↑
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-text-subtle sm:flex-row">
          <div>
            &copy; {currentYear} Seraphim Studio. All rights reserved.
          </div>
          <div>By Rajesh Mohanty.</div>
        </div>
      </div>
    </footer>
  );
}
