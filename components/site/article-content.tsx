"use client";

import { toast } from "sonner";

interface ContentBlock {
  type: "html" | "code";
  content: string;
  lang?: string;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseContentBlocks(html: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  const regex =
    /<pre[^>]*>\s*<code(?:\s+class="language-([^"]+)")?[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    if (match.index > lastIndex) {
      const before = html.slice(lastIndex, match.index).trim();
      if (before) blocks.push({ type: "html", content: before });
    }
    blocks.push({
      type: "code",
      lang: match[1] || "ts",
      content: decodeHtmlEntities(match[2].trim()),
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < html.length) {
    const tail = html.slice(lastIndex).trim();
    if (tail) blocks.push({ type: "html", content: tail });
  }

  return blocks;
}

export function ArticleContent({ html }: { html: string }) {
  const blocks = parseContentBlocks(html);

  function copyCode(code: string) {
    navigator.clipboard.writeText(code);
    toast.success("Code snippet copied");
  }

  return (
    <div className="space-y-5 pt-5 border-t border-border">
      {blocks.map((block, idx) => {
        if (block.type === "code") {
          const filename =
            block.lang === "sql"
              ? "migration.sql"
              : block.lang === "bash" || block.lang === "sh"
              ? "terminal.sh"
              : "production.ts";

          return (
            <div
              key={idx}
              className="rounded-2xl bg-[var(--theme-dark-bg)] text-[var(--theme-dark-fg)] p-4 font-mono text-[11.5px] overflow-x-auto border border-[var(--theme-dark-border)] shadow-lg"
            >
              <div className="flex items-center justify-between text-[10px] text-zinc-500 pb-2.5 mb-2.5 border-b border-[var(--theme-dark-border)]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500/75" />
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                  <span className="w-2 h-2 rounded-full bg-primary/" />
                  <span className="ml-1.5 text-[var(--theme-dark-fg)]/60">{filename}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode(block.content)}
                  className="text-[var(--theme-dark-accent)] hover:opacity-80 font-medium transition"
                >
                  Copy
                </button>
              </div>
              <pre className="leading-relaxed text-[var(--theme-dark-accent)] whitespace-pre">
                {block.content}
              </pre>
            </div>
          );
        }

        return (
          <div
            key={idx}
            className="prose prose-sm sm:prose-base prose-stone dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-foreground/85 prose-p:leading-relaxed prose-a:text-primary prose-code:font-mono prose-code:text-xs"
            dangerouslySetInnerHTML={{ __html: block.content }}
          />
        );
      })}
    </div>
  );
}
