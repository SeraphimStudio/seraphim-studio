import type { MetadataRoute } from "next";
import { getPublishedDevlogPosts } from "@/lib/devlog";

export default function sitemap(): MetadataRoute.Sitemap {
  const devlogPosts = getPublishedDevlogPosts().map((post) => ({
    url: `https://seraphimstudio.in/devlog/${post.slug}`,
    lastModified: post.date || "2026-12-10",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: "https://seraphimstudio.in/",
      lastModified: "2026-12-10",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://seraphimstudio.in/devlog",
      lastModified: "2026-12-10",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...devlogPosts,
  ];
}
