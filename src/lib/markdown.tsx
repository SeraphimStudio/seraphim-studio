import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, index) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[#f4f4f5]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={index}
          className="border border-[#1e2230] bg-[#0c0e17] px-1.5 py-0.5 font-mono text-xs text-[#38bdf8]"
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
          className="text-[#f55fff] underline underline-offset-4 hover:text-[#f4f4f5]"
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
          className="overflow-x-auto border border-[#1e2230] bg-[#0c0e17] p-4 font-mono text-xs leading-relaxed text-[#cbd5e1]"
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
          className="mt-8 font-pixel text-sm uppercase tracking-wider text-[#f4f4f5] sm:text-base"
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
          className="mt-6 font-pixel text-xs uppercase tracking-wider text-[#f55fff] sm:text-sm"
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
        <ul key={blocks.length} className="list-disc space-y-1.5 pl-5 text-sm text-[#cbd5e1]">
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
      <p key={blocks.length} className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
        {renderInline(paraLines.join(" "))}
      </p>,
    );
  }

  return <div className="space-y-4">{blocks}</div>;
}
