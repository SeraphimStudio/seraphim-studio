import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={index}
          className="border border-border bg-surface px-1.5 py-0.5 text-xs text-violet"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a
          key={index}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-magenta underline underline-offset-4 hover:text-foreground"
        >
          {label}
        </a>
      );
    }
    return token;
  });
}

export function MarkdownContent({ source }: { source: string }) {
  const cleaned = source.replace(/<!--[\s\S]*?-->/g, "").trim();
  if (!cleaned) return null;

  const blocks: React.ReactNode[] = [];
  const lines = cleaned.split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={blocks.length}
          className="overflow-x-auto border border-border bg-surface p-4 text-xs leading-relaxed text-text-muted"
        >
          <code>{codeLines.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={blocks.length}
          className="mt-8 font-heading text-base font-semibold uppercase tracking-wider text-foreground sm:text-lg"
        >
          {renderInline(line.slice(3))}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={blocks.length}
          className="mt-6 font-heading text-sm font-semibold uppercase tracking-wider text-magenta sm:text-base"
        >
          {renderInline(line.slice(4))}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={blocks.length} className="list-disc space-y-1.5 pl-5 text-base text-text-muted">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("## ") &&
      !lines[i].startsWith("### ") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("```")
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={blocks.length} className="text-base leading-relaxed text-text-muted">
        {renderInline(paraLines.join(" "))}
      </p>,
    );
  }

  return <div className="space-y-4">{blocks}</div>;
}
