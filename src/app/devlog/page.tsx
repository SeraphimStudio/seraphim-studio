import type { Metadata } from "next";
import Link from "next/link";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getPublishedDevlogPosts } from "@/lib/devlog";
import { STUDIO_ITCH_URL } from "@/data/games";
import { ExternalArrow } from "@/components/PixelArt";

export const metadata: Metadata = {
  title: "Devlog",
  description:
    "Development notes and technical breakdowns from Seraphim Studio.",
  alternates: {
    canonical: "https://seraphimstudio.in/devlog",
  },
};

export default function DevlogPage() {
  const posts = getPublishedDevlogPosts();

  return (
    <div id="top" className="relative flex min-h-screen flex-col text-[#f4f4f5]">
      <Background />

      <div className="relative z-10 flex flex-1 flex-col">
        <Header />

        <main className="flex-1 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8 flex items-center justify-between border-b border-[#1e2230] pb-3">
              <div className="flex items-center gap-2">
                <span className="font-pixel text-xs text-[#f55fff]">01 //</span>
                <h1 className="font-pixel text-sm uppercase tracking-wider text-[#f4f4f5] sm:text-base">
                  Studio Devlog
                </h1>
              </div>
              <span className="font-mono text-xs text-[#94a3b8]">
                NOTES &amp; LOGS
              </span>
            </div>

            <p className="mb-10 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              Behind-the-scenes notes on game mechanics, Phaser 3 tooling, and
              design decisions at Seraphim Studio.
            </p>

            {posts.length === 0 ? (
              <div className="rounded border border-[#1e2230] bg-[#10121a]/90 p-6 backdrop-blur-md sm:p-8">
                <div className="font-mono text-xs text-[#f55fff]">
                  STATUS: DRAFTING FIRST ENTRY
                </div>
                <h2 className="mt-2 font-pixel text-sm text-[#f4f4f5] sm:text-base">
                  No published devlog entries yet.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  Technical write-ups are currently in draft. In the meantime,
                  both released games are playable free on itch.io.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/#games"
                    className="inline-flex items-center gap-2 border border-[#f55fff] bg-[#f55fff]/15 px-4 py-2 font-pixel text-xs text-[#f4f4f5] transition-colors hover:bg-[#f55fff]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
                  >
                    <span>View Released Games</span>
                  </Link>
                  <a
                    href={STUDIO_ITCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#1e2230] bg-[#0c0e17] px-4 py-2 font-mono text-xs text-[#cbd5e1] transition-colors hover:border-[#314ee2] hover:text-[#f4f4f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
                  >
                    <span>Visit itch.io</span>
                    <ExternalArrow className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <ul className="space-y-4">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/devlog/${post.slug}`}
                      className="block rounded border border-[#1e2230] bg-[#10121a]/90 p-5 backdrop-blur-md transition-all hover:border-[#f55fff]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#94a3b8]">
                        <time dateTime={post.date}>{post.date}</time>
                        {post.tags.length > 0 && (
                          <span>{post.tags.join(" · ")}</span>
                        )}
                      </div>
                      <h2 className="mt-2 font-pixel text-sm text-[#f4f4f5] sm:text-base">
                        {post.title}
                      </h2>
                      {post.summary && (
                        <p className="mt-2 text-sm text-[#cbd5e1]">
                          {post.summary}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
