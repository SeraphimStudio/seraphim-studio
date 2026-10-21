import React from "react";
import { GamesWorldsArt, CreativeAssetsArt, ExperimentsArt } from "./PixelArt";

interface TeaserItem {
  number: string;
  title: string;
  description: string;
  status: string;
  statusColor: string;
  art: React.ReactNode;
}

const teasers: TeaserItem[] = [
  {
    number: "01",
    title: "Games & Worlds",
    description: "Original game concepts, mechanics, and interactive experiences.",
    status: "IN DEVELOPMENT",
    statusColor: "text-[#f55fff] border-[#f55fff]/40 bg-[#f55fff]/15",
    art: <GamesWorldsArt className="w-full h-32" />,
  },
  {
    number: "02",
    title: "Creative Assets",
    description: "Visual resources and tools for fellow game creators.",
    status: "EXPLORING",
    statusColor: "text-[#38bdf8] border-[#314ee2]/60 bg-[#314ee2]/20",
    art: <CreativeAssetsArt className="w-full h-32" />,
  },
  {
    number: "03",
    title: "Experiments",
    description: "Small technical experiments, prototypes, and ideas worth pursuing.",
    status: "ONGOING",
    statusColor: "text-[#a78bfa] border-[#a78bfa]/40 bg-[#a78bfa]/15",
    art: <ExperimentsArt className="w-full h-32" />,
  },
];

export function InDevelopment() {
  return (
    <section id="in-development" className="relative w-full border-b border-[#1e2230] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between border-b border-[#1e2230] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-[#f55fff]">02 //</span>
            <h2 className="font-pixel text-xs uppercase tracking-wider text-[#f4f4f5] sm:text-sm">
              In Development
            </h2>
          </div>
          <span className="font-mono text-xs text-[#64748b]">ROADMAP &amp; EXPLORATION</span>
        </div>

        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
          Early-stage directions currently taking shape at Seraphim Studio.
          These represent exploratory categories and creative pipelines rather than
          released works.
        </p>

        {/* 3 Teaser Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {teasers.map((teaser) => (
            <article
              key={teaser.number}
              className="group flex flex-col justify-between overflow-hidden rounded border border-[#1e2230] bg-[#10121a]/85 backdrop-blur-md transition-all hover:border-[#f55fff]/60 hover:shadow-[0_0_20px_rgba(245,95,255,0.12)]"
            >
              {/* Header inside card */}
              <div className="border-b border-[#1e2230] bg-[#0c0e17]/90 px-4 py-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-xs text-[#f55fff]">
                    {teaser.number}
                  </span>
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-none border px-2 py-0.5 font-mono text-[10px] tracking-wider ${teaser.statusColor}`}
                  >
                    <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
                    <span>{teaser.status}</span>
                  </div>
                </div>
              </div>

              {/* Artwork preview */}
              <div className="border-b border-[#1e2230] bg-[#090b14]">
                {teaser.art}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-pixel text-xs font-semibold text-[#f4f4f5] leading-relaxed sm:text-sm">
                    {teaser.number} &mdash; {teaser.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#94a3b8] sm:text-sm">
                    {teaser.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1e2230] pt-3 font-mono text-[10px] text-[#64748b]">
                  PHASE: PROTOTYPING &amp; CONCEPTING
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
