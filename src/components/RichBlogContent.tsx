import Link from "next/link";
import { Fragment } from "react";
import {
  parseBlogMarkdownBlocks,
  parseInlineTokens,
  type InlineToken,
  type MarkdownBlock,
} from "@/lib/blog-markdown";

const LINK_CLASSES =
  "font-medium text-[#38bdf8] underline decoration-[#38bdf8]/75 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-[#38bdf8]";

function renderInlineTokens(tokens: InlineToken[], keyPrefix: string) {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;

    if (token.type === "text") {
      return <Fragment key={key}>{token.value}</Fragment>;
    }

    if (token.type === "code") {
      return (
        <code
          key={key}
          className="rounded-md border border-white/10 bg-[#0b1017] px-1.5 py-0.5 font-mono text-[0.85em] text-[#38bdf8]"
        >
          {token.value}
        </code>
      );
    }

    if (token.type === "bold") {
      return (
        <strong key={key} className="font-semibold text-white">
          {renderInlineTokens(token.children, key)}
        </strong>
      );
    }

    if (token.type === "italic") {
      return (
        <em key={key} className="italic text-zinc-200">
          {renderInlineTokens(token.children, key)}
        </em>
      );
    }

    // Link token
    if (token.openInNewTab) {
      return (
        <a
          key={key}
          href={token.href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASSES}
        >
          {renderInlineTokens(token.children, key)}
        </a>
      );
    }

    if (token.href.startsWith("/") || token.href.startsWith("#")) {
      return (
        <Link key={key} href={token.href} className={LINK_CLASSES}>
          {renderInlineTokens(token.children, key)}
        </Link>
      );
    }

    return (
      <a key={key} href={token.href} className={LINK_CLASSES}>
        {renderInlineTokens(token.children, key)}
      </a>
    );
  });
}

export function RichInlineText({
  text,
  keyPrefix = "inline",
}: {
  text: string;
  keyPrefix?: string;
}) {
  return <>{renderInlineTokens(parseInlineTokens(text), keyPrefix)}</>;
}

export function RichBlogContent({
  markdown,
  fallbackSections,
}: {
  markdown?: string;
  fallbackSections?: { heading: string; body: string }[];
}) {
  const blocks: MarkdownBlock[] = markdown?.trim()
    ? parseBlogMarkdownBlocks(markdown)
    : (fallbackSections ?? []).flatMap((sec, i) => [
        {
          type: "h2" as const,
          key: `h-${i}`,
          tokens: parseInlineTokens(sec.heading),
        },
        {
          type: "p" as const,
          key: `p-${i}`,
          tokens: parseInlineTokens(sec.body),
        },
      ]);

  return (
    <div className="mt-10 space-y-6">
      {blocks.map((block) => {
        if (block.type === "h2") {
          return (
            <h2
              key={block.key}
              className="pt-2 font-display text-xl font-bold text-white sm:text-2xl"
            >
              {renderInlineTokens(block.tokens, block.key)}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={block.key}
              className="pt-1 font-display text-lg font-bold text-white"
            >
              {renderInlineTokens(block.tokens, block.key)}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={block.key}
              className="list-disc space-y-2 pl-6 text-base leading-relaxed text-[#949ba5] marker:text-[#38bdf8] sm:leading-8"
            >
              {block.items.map((itemTokens, idx) => (
                <li key={`${block.key}-li-${idx}`}>
                  {renderInlineTokens(itemTokens, `${block.key}-li-${idx}`)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol
              key={block.key}
              className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-[#949ba5] marker:font-mono marker:text-[#38bdf8] sm:leading-8"
            >
              {block.items.map((itemTokens, idx) => (
                <li key={`${block.key}-li-${idx}`}>
                  {renderInlineTokens(itemTokens, `${block.key}-li-${idx}`)}
                </li>
              ))}
            </ol>
          );
        }

        return (
          <p
            key={block.key}
            className="text-base leading-relaxed text-[#949ba5] sm:leading-8"
          >
            {renderInlineTokens(block.tokens, block.key)}
          </p>
        );
      })}
    </div>
  );
}
