import React from "react";
import Image from "next/image";
import { RELEASED_GAMES } from "@/data/games";
import { ExternalArrow } from "./Icons";
import { SanctumWindow } from "./SanctumWindow";
import { SpriteAnimator } from "./SpriteAnimator";
import { EarlierPortal } from "./EarlierPortal";
import { CrescentTransition } from "./CrescentTransition";

const BEAM_ORBS = [
  { src: "/elements/fire.webp", alt: "Fire orb", color: "rgba(255, 122, 69, 0.38)" },
  { src: "/elements/water.webp", alt: "Water orb", color: "rgba(56, 182, 255, 0.38)" },
  { src: "/elements/wind.webp", alt: "Wind orb", color: "rgba(159, 240, 208, 0.35)" },
  { src: "/elements/earth.webp", alt: "Earth orb", color: "rgba(201, 154, 91, 0.38)" },
];

export function Games() {
  const [featuredGame, ...earlierGames] = RELEASED_GAMES;

  return (
    <section
      id="games"
      className="relative w-full overflow-x-clip pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      {/* Subtle section mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-28 h-[520px] w-[92%] max-w-5xl -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(153, 85, 240, 0.14) 0%, rgba(48, 80, 232, 0.08) 48%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Featured OrbBinder Section with Flanking Animated Sprites */}
        {featuredGame && (
          <div className="relative">
            {/* Desktop Flanking Characters (never cover text or buttons) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block"
            >
              {/* Hero Idle on Left Edge */}
              <div className="absolute -left-2 top-16 z-0 xl:left-2">
                <div
                  className="absolute inset-4 rounded-full blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255, 122, 69, 0.22), transparent 70%)",
                  }}
                />
                <SpriteAnimator
                  src="/games/orb-binder/hero_menu_idle.png"
                  alt=""
                  frames={8}
                  rows={1}
                  fps={7}
                  className="h-44 w-44 xl:h-52 xl:w-52"
                />
              </div>

              {/* Gale Hydra Idle on Right Edge */}
              <div className="absolute -right-2 top-20 z-0 xl:right-2">
                <div
                  className="absolute inset-4 rounded-full blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(159, 240, 208, 0.2), transparent 70%)",
                  }}
                />
                <SpriteAnimator
                  src="/games/orb-binder/bosses/galehydra_wind.png"
                  alt=""
                  frames={8}
                  rows={6}
                  fps={7}
                  className="h-40 w-40 xl:h-48 xl:w-48"
                />
              </div>
            </div>

            {/* Mobile / Tablet Compact Character Pairing (above content, zero overlap) */}
            <div className="mb-4 flex items-end justify-center gap-8 lg:hidden">
              <SpriteAnimator
                src="/games/orb-binder/hero_menu_idle.png"
                alt="OrbBinder armored hero holding an elemental flame"
                frames={8}
                rows={1}
                fps={7}
                className="h-24 w-24 sm:h-32 sm:w-32"
              />
              <SpriteAnimator
                src="/games/orb-binder/bosses/galehydra_wind.png"
                alt="Gale Hydra three-headed wind boss"
                frames={8}
                rows={6}
                fps={7}
                className="h-24 w-24 sm:h-32 sm:w-32"
              />
            </div>

            {/* Centered OrbBinder Header & Arched Cover */}
            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center lg:px-10">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-magenta">
                Latest release
              </span>

              <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-wide text-foreground sm:text-5xl">
                {featuredGame.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
                {featuredGame.pitch}
              </p>

              {/* Arched Cover Portrait */}
              <div className="relative mt-7 w-full max-w-[280px] sm:max-w-[320px]">
                <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
                  <defs>
                    <clipPath
                      id="orbbinder-cover-arch"
                      clipPathUnits="objectBoundingBox"
                    >
                      <path d="M 0.02,1 L 0.02,0.38 Q 0.02,0.1 0.5,0.015 Q 0.98,0.1 0.98,0.38 L 0.98,1 Z" />
                    </clipPath>
                  </defs>
                </svg>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-t-full opacity-55 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(153, 85, 240, 0.32), transparent 72%)",
                  }}
                />

                <div
                  className="relative overflow-hidden bg-background/70"
                  style={{ clipPath: "url(#orbbinder-cover-arch)" }}
                >
                  <Image
                    src={featuredGame.coverSrc}
                    alt={featuredGame.coverAlt}
                    width={featuredGame.coverWidth}
                    height={featuredGame.coverHeight}
                    loading="lazy"
                    sizes="(max-width: 640px) 280px, 320px"
                    className="h-auto w-full object-contain"
                  />
                </div>

                <svg
                  viewBox="0 0 320 260"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M 6 258 L 6 98 Q 6 26 160 4 Q 314 26 314 98 L 314 258"
                    stroke="rgba(153, 85, 240, 0.65)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="mt-4 text-xs tracking-wider uppercase text-text-subtle">
                {featuredGame.platformNote}
              </p>

              <div className="mt-5">
                <a
                  href={featuredGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-6 py-3 text-base font-semibold text-background transition-all hover:bg-gold/90 hover:shadow-[0_0_24px_rgba(239,192,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={`Play ${featuredGame.title} (opens in new tab)`}
                >
                  <span>Play {featuredGame.title}</span>
                  <ExternalArrow className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Sliding Sanctum Window Showcase */}
            {featuredGame.screenshots.length > 0 && (
              <div className="mt-14 sm:mt-16">
                <SanctumWindow
                  title={featuredGame.title}
                  screenshots={featuredGame.screenshots}
                />
              </div>
            )}

            {/* Three Staggered, Illustrated OrbBinder Moments */}
            <div className="relative mx-auto mt-16 max-w-4xl space-y-14 sm:mt-24 sm:space-y-20">
              {/* Faint floating crystal shards accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 top-1/3 hidden opacity-35 sm:block"
              >
                <Image
                  src="/art/arcane-shards.webp"
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  sizes="144px"
                  className="h-36 w-36 object-contain"
                />
              </div>

              {/* Moment 1: Craft a Beam */}
              <div className="flex flex-col items-center gap-5 text-center md:mr-auto md:max-w-xl md:flex-row md:items-center md:text-left">
                <div className="flex shrink-0 items-center justify-center -space-x-2">
                  {BEAM_ORBS.map((orb, idx) => (
                    <div
                      key={orb.alt}
                      className="relative flex h-14 w-14 items-center justify-center rounded-full sm:h-16 sm:w-16"
                      style={{
                        transform: `translateY(${idx % 2 === 0 ? -4 : 4}px)`,
                        background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
                      }}
                    >
                      <Image
                        src={orb.src}
                        alt={orb.alt}
                        width={64}
                        height={64}
                        loading="lazy"
                        sizes="64px"
                        className="h-11 w-11 object-contain sm:h-12 sm:w-12"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    Craft Your Beam
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-text-muted">
                    {featuredGame.highlights?.[0]}
                  </p>
                </div>
              </div>

              {/* Moment 2: Face Elemental Bosses */}
              <div className="flex flex-col items-center gap-5 text-center md:ml-auto md:max-w-xl md:flex-row-reverse md:items-center md:text-right">
                <div className="relative flex shrink-0 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(56, 182, 255, 0.28), transparent 72%)",
                    }}
                  />
                  <SpriteAnimator
                    src="/games/orb-binder/bosses/tidecolossus_water.png"
                    alt="Tide Colossus elemental water boss"
                    frames={8}
                    rows={6}
                    fps={7}
                    className="h-32 w-32 sm:h-36 sm:w-36"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    Face Elemental Bosses
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-text-muted">
                    {featuredGame.highlights?.[1]}
                  </p>
                </div>
              </div>

              {/* Moment 3: Survive Endless Mode */}
              <div className="flex flex-col items-center gap-5 text-center md:mr-auto md:max-w-xl md:flex-row md:items-center md:text-left">
                <div className="relative flex shrink-0 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(240, 96, 255, 0.28), transparent 72%)",
                    }}
                  />
                  <Image
                    src="/art/endless-vortex.webp"
                    alt="Glowing Endless Mode celestial vortex emblem"
                    width={256}
                    height={256}
                    loading="lazy"
                    sizes="144px"
                    className="relative h-28 w-28 object-contain sm:h-36 sm:w-36"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    Survive Endless Mode
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-text-muted">
                    {featuredGame.highlights?.[2]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Crescent transition into Earlier games */}
        <div className="mt-14 sm:mt-20">
          <CrescentTransition accent="blue" />
        </div>

        {/* Earlier Games: Two Tall Arched Portals */}
        {earlierGames.length > 0 && (
          <div className="mt-6">
            <div className="mb-10 text-center">
              <h2 className="font-heading text-2xl font-semibold tracking-wide text-foreground sm:text-3xl">
                Earlier games
              </h2>
            </div>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
              {earlierGames.map((game) => (
                <EarlierPortal key={game.slug} game={game} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
