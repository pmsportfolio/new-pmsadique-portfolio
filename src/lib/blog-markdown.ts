export type InlineToken =
  | { type: "text"; value: string }
  | { type: "bold"; children: InlineToken[] }
  | { type: "italic"; children: InlineToken[] }
  | { type: "code"; value: string }
  | {
      type: "link";
      href: string;
      openInNewTab: boolean;
      children: InlineToken[];
    };

export type MarkdownBlock =
  | { type: "h2"; key: string; tokens: InlineToken[] }
  | { type: "h3"; key: string; tokens: InlineToken[] }
  | { type: "ul"; key: string; items: InlineToken[][] }
  | { type: "ol"; key: string; items: InlineToken[][] }
  | { type: "p"; key: string; tokens: InlineToken[] };

/**
 * Validates and sanitizes href values from Markdown or HTML links.
 * Blocks javascript:, data:, vbscript:, and protocol-relative // bypasses.
 */
export function sanitizeBlogHref(rawHref: string): string | null {
  const trimmed = rawHref.trim();
  if (!trimmed) return null;

  // Reject control chars or dangerous schemes
  const normalizedForCheck = trimmed.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  if (
    normalizedForCheck.startsWith("javascript:") ||
    normalizedForCheck.startsWith("data:") ||
    normalizedForCheck.startsWith("vbscript:") ||
    normalizedForCheck.startsWith("//")
  ) {
    return null;
  }

  // Allow safe internal routes & anchor fragments
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) {
    return trimmed;
  }

  // Allow explicit http(s), mailto, tel URLs
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:"
    ) {
      return trimmed;
    }
    return null;
  } catch {
    return null;
  }
}

export function isExternalHttpUrl(href: string): boolean {
  return /^https?:\/\//i.test(href.trim());
}

/**
 * Parses safe inline tokens supporting:
 * - Markdown links: [text](url) with optional {:target="_blank"} or {:target="_self"}
 * - Safe HTML anchors: <a href="url" target="_blank">text</a>
 * - Bold (**text**), Italic (*text*), Inline code (`code`)
 * Any unclosed or unsafe markup degrades cleanly to escaped plain text.
 */
export function parseInlineTokens(input: string, depth = 0): InlineToken[] {
  if (!input) return [];
  if (depth > 4) return [{ type: "text", value: input }];

  const tokens: InlineToken[] = [];
  let i = 0;
  let plainBuffer = "";

  const flushPlain = () => {
    if (plainBuffer) {
      tokens.push({ type: "text", value: plainBuffer });
      plainBuffer = "";
    }
  };

  while (i < input.length) {
    // 1. Markdown link: [label](url){:target="_blank"}
    if (input[i] === "[") {
      const mdMatch = matchMarkdownLink(input, i);
      if (mdMatch) {
        const safeHref = sanitizeBlogHref(mdMatch.href);
        if (safeHref) {
          flushPlain();
          const openInNewTab =
            mdMatch.targetOverride === "_blank"
              ? true
              : mdMatch.targetOverride === "_self"
                ? false
                : isExternalHttpUrl(safeHref);
          tokens.push({
            type: "link",
            href: safeHref,
            openInNewTab,
            children: parseInlineTokens(mdMatch.label, depth + 1),
          });
        } else {
          plainBuffer += mdMatch.label;
        }
        i = mdMatch.endIndex;
        continue;
      }
    }

    // 2. HTML <a> tag: <a href="..." ...>label</a>
    if (
      input[i] === "<" &&
      /^<a\s+/i.test(input.slice(i, i + 8))
    ) {
      const htmlMatch = matchHtmlAnchor(input, i);
      if (htmlMatch) {
        const safeHref = sanitizeBlogHref(htmlMatch.href);
        if (safeHref) {
          flushPlain();
          const openInNewTab =
            htmlMatch.target === "_blank"
              ? true
              : htmlMatch.target === "_self"
                ? false
                : isExternalHttpUrl(safeHref);
          tokens.push({
            type: "link",
            href: safeHref,
            openInNewTab,
            children: parseInlineTokens(htmlMatch.label, depth + 1),
          });
        } else {
          plainBuffer += htmlMatch.label;
        }
        i = htmlMatch.endIndex;
        continue;
      }
    }

    // 3. Inline code: `code`
    if (input[i] === "`") {
      const endTick = input.indexOf("`", i + 1);
      if (endTick > i + 1) {
        flushPlain();
        tokens.push({ type: "code", value: input.slice(i + 1, endTick) });
        i = endTick + 1;
        continue;
      }
    }

    // 4. Bold: **text**
    if (input[i] === "*" && input[i + 1] === "*") {
      const endBold = input.indexOf("**", i + 2);
      if (endBold > i + 2) {
        flushPlain();
        tokens.push({
          type: "bold",
          children: parseInlineTokens(input.slice(i + 2, endBold), depth + 1),
        });
        i = endBold + 2;
        continue;
      }
    }

    // 5. Italic: *text* (only when single *)
    if (input[i] === "*" && input[i + 1] !== "*") {
      const endItalic = findClosingSingleAsterisk(input, i + 1);
      if (endItalic > i + 1) {
        flushPlain();
        tokens.push({
          type: "italic",
          children: parseInlineTokens(input.slice(i + 1, endItalic), depth + 1),
        });
        i = endItalic + 1;
        continue;
      }
    }

    plainBuffer += input[i];
    i += 1;
  }

  flushPlain();
  return tokens;
}

function findClosingSingleAsterisk(input: string, from: number): number {
  let idx = from;
  while (idx < input.length) {
    if (input[idx] === "*") {
      if (input[idx + 1] === "*") {
        idx += 2;
        continue;
      }
      return idx;
    }
    idx += 1;
  }
  return -1;
}

function matchMarkdownLink(
  input: string,
  startIndex: number,
): {
  label: string;
  href: string;
  targetOverride: "_blank" | "_self" | null;
  endIndex: number;
} | null {
  if (input[startIndex] !== "[") return null;

  const closeBracket = input.indexOf("]", startIndex + 1);
  if (closeBracket === -1 || input[closeBracket + 1] !== "(") return null;

  const label = input.slice(startIndex + 1, closeBracket);
  if (!label || label.includes("\n")) return null;

  // Support balanced parentheses inside URLs (e.g., Wikipedia links)
  let parenDepth = 1;
  let cursor = closeBracket + 2;
  while (cursor < input.length && parenDepth > 0) {
    if (input[cursor] === "(") parenDepth += 1;
    else if (input[cursor] === ")") parenDepth -= 1;
    if (parenDepth === 0) break;
    cursor += 1;
  }
  if (parenDepth !== 0) return null;

  const href = input.slice(closeBracket + 2, cursor).trim();
  if (!href || href.includes("\n")) return null;

  let endIndex = cursor + 1;
  let targetOverride: "_blank" | "_self" | null = null;

  const tail = input.slice(endIndex);
  const attrMatch = tail.match(/^\{\s*:?target=["'](_blank|_self)["']\s*\}/i);
  if (attrMatch) {
    targetOverride = attrMatch[1].toLowerCase() as "_blank" | "_self";
    endIndex += attrMatch[0].length;
  }

  return { label, href, targetOverride, endIndex };
}

function matchHtmlAnchor(
  input: string,
  startIndex: number,
): {
  label: string;
  href: string;
  target: "_blank" | "_self" | null;
  endIndex: number;
} | null {
  const slice = input.slice(startIndex);
  const match = slice.match(
    /^<a\b([^>]*)>([\s\S]*?)<\/a>/i,
  );
  if (!match) return null;

  const attrs = match[1];
  const label = match[2];
  const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const href = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? "").trim();
  if (!href) return null;

  const targetMatch = attrs.match(/\btarget\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const rawTarget = (
    targetMatch?.[1] ??
    targetMatch?.[2] ??
    targetMatch?.[3] ??
    ""
  ).toLowerCase();
  const target =
    rawTarget === "_blank" ? "_blank" : rawTarget === "_self" ? "_self" : null;

  return {
    label,
    href,
    target,
    endIndex: startIndex + match[0].length,
  };
}

/**
 * Parses full article Markdown into headings, bullet/ordered lists, and paragraphs
 * with inline rich-text links and formatting.
 */
export function parseBlogMarkdownBlocks(markdown: string): MarkdownBlock[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let i = 0;
  let blockIdx = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push({
        type: "h3",
        key: `b-${blockIdx++}`,
        tokens: parseInlineTokens(trimmed.replace(/^###\s+/, "").trim()),
      });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({
        type: "h2",
        key: `b-${blockIdx++}`,
        tokens: parseInlineTokens(trimmed.replace(/^##\s+/, "").trim()),
      });
      i += 1;
      continue;
    }

    // Bullet list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: InlineToken[][] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(
          parseInlineTokens(lines[i].trim().replace(/^[-*]\s+/, "").trim()),
        );
        i += 1;
      }
      blocks.push({ type: "ul", key: `b-${blockIdx++}`, items });
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: InlineToken[][] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(
          parseInlineTokens(lines[i].trim().replace(/^\d+\.\s+/, "").trim()),
        );
        i += 1;
      }
      blocks.push({ type: "ol", key: `b-${blockIdx++}`, items });
      continue;
    }

    // Paragraph lines until blank line, heading, or list
    const paraLines: string[] = [];
    while (i < lines.length) {
      const candidate = lines[i].trim();
      if (
        !candidate ||
        candidate.startsWith("## ") ||
        candidate.startsWith("### ") ||
        /^[-*]\s+/.test(candidate) ||
        /^\d+\.\s+/.test(candidate)
      ) {
        break;
      }
      paraLines.push(candidate);
      i += 1;
    }

    blocks.push({
      type: "p",
      key: `b-${blockIdx++}`,
      tokens: parseInlineTokens(paraLines.join(" ")),
    });
  }

  return blocks;
}

/**
 * Normalizes a pasted string into a linkable URL or internal route if appropriate.
 */
export function isDirectLinkableUrl(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  if (/^https?:\/\/\S+$/i.test(trimmed)) return true;
  if (/^\/[a-zA-Z0-9\-._~/#?&=%+]*$/.test(trimmed) && !trimmed.startsWith("//")) {
    return true;
  }
  return false;
}
