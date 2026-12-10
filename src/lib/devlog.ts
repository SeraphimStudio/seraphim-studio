import fs from "node:fs";
import path from "node:path";

export interface DevlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
}

export interface DevlogPost extends DevlogPostMeta {
  content: string;
}

const DEVLOG_DIR = path.join(process.cwd(), "src", "content", "devlog");

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseTags(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("[") || !trimmed.endsWith("]")) {
    return trimmed ? [unquote(trimmed)] : [];
  }
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) return [];
  return inner.split(",").map((item) => unquote(item)).filter(Boolean);
}

function parseFrontmatter(raw: string, slug: string): DevlogPost {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return {
      slug,
      title: slug,
      date: "",
      summary: "",
      tags: [],
      draft: true,
      content: raw,
    };
  }

  const [, frontmatterBlock, body] = match;
  const fields: Record<string, string> = {};

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    const val = line.slice(colonIndex + 1).trim();
    if (key) {
      fields[key] = val;
    }
  }

  return {
    slug,
    title: fields.title ? unquote(fields.title) : slug,
    date: fields.date ? unquote(fields.date) : "",
    summary: fields.summary ? unquote(fields.summary) : "",
    tags: fields.tags ? parseTags(fields.tags) : [],
    draft: fields.draft ? fields.draft.toLowerCase() !== "false" : false,
    content: body.trim(),
  };
}

export function getPublishedDevlogPosts(): DevlogPostMeta[] {
  if (!fs.existsSync(DEVLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(DEVLOG_DIR)
    .filter((file) => file.endsWith(".md"));

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(DEVLOG_DIR, file), "utf8");
      const { content: _content, ...meta } = parseFrontmatter(raw, slug);
      void _content;
      return meta;
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPublishedDevlogPost(slug: string): DevlogPost | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return null;
  }

  const filePath = path.join(DEVLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const post = parseFrontmatter(raw, slug);
  return post.draft ? null : post;
}
