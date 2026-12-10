import React from "react";

export function About() {
  return (
    <section id="about" className="relative w-full border-b border-[#1e2230] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between border-b border-[#1e2230] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-[#f55fff]">01 //</span>
            <h2 className="font-pixel text-xs uppercase tracking-wider text-[#f4f4f5] sm:text-sm">
              About the Studio
            </h2>
          </div>
          <span className="font-mono text-xs text-[#64748b]">ORIGIN &amp; FOCUS</span>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Main Statement */}
          <div className="md:col-span-7">
            <blockquote className="border-l-2 border-[#f55fff] bg-[#10121a]/60 backdrop-blur-sm p-4 text-base font-normal leading-relaxed text-[#f4f4f5] sm:text-lg sm:leading-8">
              &ldquo;A small creative space for making things that matter to me. From
              game mechanics and interactive worlds to experiments in code and
              design, Seraphim Studio is where ideas take their first steps
              toward becoming something real.&rdquo;
            </blockquote>

            <p className="mt-6 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              Seraphim Studio is an independent solo studio focused on tight game
              mechanics, atmospheric pixel art, and interactive worlds. With two
              playable browser games released on itch.io &mdash; Below the Blue
              and Break Out &mdash; game development stands as the core craft,
              supported by web tools and technical experiments behind each release.
            </p>
          </div>

          {/* Core Pursuits & Focus Badges */}
          <div className="md:col-span-5">
            <div className="rounded border border-[#1e2230] bg-[#10121a]/85 backdrop-blur-md p-5">
              <div className="mb-4 font-pixel text-xs uppercase tracking-wider text-[#f55fff]">
                Studio Core Focus
              </div>

              <ul className="space-y-3 font-mono text-xs">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-[#f55fff]" aria-hidden="true" />
                  <div>
                    <span className="text-[#f4f4f5] font-semibold">Game Development:</span>
                    <p className="text-[#94a3b8]">Original mechanics, atmosphere, pixel art, and interactive worlds.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-[#314ee2]" aria-hidden="true" />
                  <div>
                    <span className="text-[#f4f4f5] font-semibold">Creative Assets:</span>
                    <p className="text-[#94a3b8]">Sprites, palettes, toolsets, and modular design components.</p>
                  </div>
                </li>

                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 bg-[#94a3b8]" aria-hidden="true" />
                  <div>
                    <span className="text-[#f4f4f5] font-semibold">Technical Experiments:</span>
                    <p className="text-[#94a3b8]">Creative code, prototypes, shaders, and web technology.</p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 border-t border-[#1e2230] pt-4 font-mono text-[11px] text-[#94a3b8]">
                FOCUS: SOLO INDIE CRAFT // BUILT FOR THE BROWSER
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
