import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  getPublishedDevlogPost,
  getPublishedDevlogPosts,
} from "@/lib/devlog";
import { MarkdownContent } from "@/lib/markdown";

export function generateStaticParams() {
  const posts = getPublishedDevlogPosts();
  if (posts.length === 0) {
    return [{ slug: "__draft-placeholder__" }];
  }
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedDevlogPost(slug);
  if (!post) {
    return { title: "Devlog" };
  }
  return {
    title: post.title,
    description: post.summary || `${post.title} — Seraphim Studio Devlog`,
    alternates: {
      canonical: `https://seraphimstudio.in/devlog/${post.slug}`,
    },
  };
}

export default async function DevlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedDevlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div className="relative z-10 flex flex-1 flex-col">
        <Header />

        <main className="flex-1 py-16 sm:py-20">
          <article className="mx-auto max-w-3xl px-4 sm:px-6">
            <Link
              href="/devlog"
              className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-magenta"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Devlog</span>
            </Link>

            <header className="mt-6 border-b border-border pb-6">
              {post.date && (
                <time
                  dateTime={post.date}
                  className="text-xs text-magenta"
                >
                  {post.date}
                </time>
              )}
              <h1 className="mt-2 font-heading text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                {post.title}
              </h1>
              {post.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border bg-surface px-2 py-0.5 text-xs text-text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </header>

            <div className="mt-8">
              <MarkdownContent source={post.content} />
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </div>
  );
}
