import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getPublishedDevlogPosts } from "@/lib/devlog";
import { STUDIO_ITCH_URL } from "@/data/games";
import { ExternalArrow } from "@/components/Icons";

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
    <div id="top" className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div className="relative z-10 flex flex-1 flex-col">
        <Header />

        <main className="flex-1 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="mb-8 border-b border-border pb-3">
              <h1 className="font-heading text-lg font-semibold uppercase tracking-wider text-foreground sm:text-xl">
                Studio Devlog
              </h1>
            </div>

            <p className="mb-10 text-base leading-relaxed text-text-muted">
              Behind-the-scenes notes on game mechanics, Phaser 3 tooling, and
              design decisions at Seraphim Studio.
            </p>

            {posts.length === 0 ? (
              <div className="rounded border border-border bg-surface p-6 backdrop-blur-md sm:p-8">
                <h2 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                  No published devlog entries yet.
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-text-muted">
                  Technical write-ups are currently in draft. In the meantime,
                  both released games are playable free on itch.io.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/#games"
                    className="inline-flex items-center gap-2 rounded border border-magenta bg-magenta/15 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-magenta/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
                  >
                    <span>View Released Games</span>
                  </Link>
                  <a
                    href={STUDIO_ITCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-background/50 px-4 py-2 text-sm text-text-muted transition-colors hover:border-blue hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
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
                      className="block rounded border border-border bg-surface p-5 backdrop-blur-md transition-all hover:border-magenta/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                        <time dateTime={post.date}>{post.date}</time>
                        {post.tags.length > 0 && (
                          <span>{post.tags.join(" · ")}</span>
                        )}
                      </div>
                      <h2 className="mt-2 font-heading text-base font-semibold text-foreground sm:text-lg">
                        {post.title}
                      </h2>
                      {post.summary && (
                        <p className="mt-2 text-sm text-text-muted">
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
