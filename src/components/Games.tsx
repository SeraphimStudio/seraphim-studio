import React from "react";
import { RELEASED_GAMES } from "@/data/games";
import { getGameAssetAvailability } from "@/lib/game-assets";
import { GameCard } from "./GameCard";
import { CreativeAssetsArt, ExperimentsArt } from "./PixelArt";

interface NextUpTrack {
  number: string;
  title: string;
  description: string;
  status: "Concept" | "Planned";
  statusClasses: string;
  art: React.ReactNode;
}

const nextUpTracks: NextUpTrack[] = [
  {
    number: "01",
    title: "Creative Assets",
    description:
      "Visual resources, pixel-art palettes, and modular tools for fellow game creators.",
    status: "Concept",
    statusClasses: "text-[#38bdf8] border-[#314ee2]/60 bg-[#314ee2]/20",
    art: <CreativeAssetsArt className="h-20 w-28 shrink-0" />,
  },
  {
    number: "02",
    title: "Experiments",
    description:
      "Small technical experiments, prototypes, and ideas worth pursuing alongside releases.",
    status: "Planned",
    statusClasses: "text-[#c4b5fd] border-[#a78bfa]/40 bg-[#a78bfa]/15",
    art: <ExperimentsArt className="h-20 w-28 shrink-0" />,
  },
];

export function Games() {
  return (
    <section
      id="games"
      className="relative w-full border-b border-[#1e2230] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between border-b border-[#1e2230] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-[#f55fff]">02 //</span>
            <h2 className="font-pixel text-xs uppercase tracking-wider text-[#f4f4f5] sm:text-sm">
              Games
            </h2>
          </div>
          <span className="font-mono text-xs text-[#64748b]">
            PLAYABLE ON ITCH.IO
          </span>
        </div>

        {/* Released Games Subsection */}
        <div>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-pixel text-sm text-[#f4f4f5] sm:text-base">
                Released Games
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#cbd5e1]">
                Two playable browser games built in Phaser 3 and released free
                on itch.io.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {RELEASED_GAMES.map((game) => (
              <GameCard
                key={game.slug}
                game={game}
                availability={getGameAssetAvailability(game.slug)}
              />
            ))}
          </div>
        </div>

        {/* Compact Secondary Block: Next Up / In Development */}
        <div className="mt-12 border-t border-[#1e2230] pt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-pixel text-xs uppercase tracking-wider text-[#cbd5e1]">
              Next Up / In Development
            </h3>
            <span className="font-mono text-[11px] text-[#64748b]">
              SECONDARY TRACKS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {nextUpTracks.map((track) => (
              <article
                key={track.number}
                className="flex flex-col overflow-hidden rounded border border-[#1e2230] bg-[#10121a]/80 backdrop-blur-md sm:flex-row"
              >
                <div className="flex items-center justify-center border-b border-[#1e2230] bg-[#090b14] sm:border-r sm:border-b-0">
                  {track.art}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-pixel text-xs font-semibold text-[#f4f4f5]">
                      {track.title}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] tracking-wider ${track.statusClasses}`}
                    >
                      <span
                        className="h-1.5 w-1.5 bg-current"
                        aria-hidden="true"
                      />
                      <span>{track.status}</span>
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#94a3b8]">
                    {track.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
