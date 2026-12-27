import React from "react";
import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-x-clip py-16 sm:py-24"
    >
      {/* Large Faint Emblem & Mist Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute h-[420px] w-[420px] rounded-full blur-3xl sm:h-[540px] sm:w-[540px]"
          style={{
            background:
              "radial-gradient(circle, rgba(153, 85, 240, 0.16) 0%, rgba(48, 80, 232, 0.08) 50%, transparent 72%)",
          }}
        />
        <Image
          src="/seraphim-emblem.png"
          alt=""
          width={750}
          height={714}
          loading="lazy"
          sizes="(max-width: 640px) 280px, 440px"
          className="relative h-auto w-[280px] select-none object-contain opacity-[0.08] sm:w-[440px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-semibold tracking-wide text-foreground sm:text-3xl">
          About the Studio
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-text-muted sm:text-xl sm:leading-9">
          Seraphim Studio is an indie studio from India. We aim to provide great
          experience to players who love to explore worlds and their stories.
          Our first official game, OrbBinder, is out now. The road ahead leads
          to story-rich action RPGs.
        </p>
      </div>
    </section>
  );
}
