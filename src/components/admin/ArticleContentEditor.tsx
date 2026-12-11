"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Check,
  Eye,
  Heading2,
  Heading3,
  Link2,
  List,
  PencilLine,
  Unlink,
  X,
} from "lucide-react";
import {
  isDirectLinkableUrl,
  isExternalHttpUrl,
  sanitizeBlogHref,
} from "@/lib/blog-markdown";
import { RichBlogContent } from "@/components/RichBlogContent";
import { adminInputClass, adminLabelClass } from "./admin-helpers";

interface ArticleContentEditorProps {
  id?: string;
  value: string;
  onChange: (nextValue: string) => void;
}

interface LinkPopoverState {
  rangeStart: number;
  rangeEnd: number;
  linkText: string;
  url: string;
  openInNewTab: boolean;
  newTabTouched: boolean;
  isEditingExisting: boolean;
  error: string | null;
}

interface DetectedExistingLink {
  start: number;
  end: number;
  label: string;
  url: string;
  openInNewTab: boolean;
}

function findExistingLinkAtRange(
  text: string,
  selStart: number,
  selEnd: number,
): DetectedExistingLink | null {
  // 1. Check Markdown links: [label](url) with optional {:target="..."}
  const mdRegex =
    /\[([^\]]+)\]\(([^)\n]+)\)(?:\{\s*:?target=["'](_blank|_self)["']\s*\})?/gi;
  let match: RegExpExecArray | null;
  while ((match = mdRegex.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    const overlaps =
      selStart === selEnd
        ? selStart >= start && selStart <= end
        : Math.max(selStart, start) < Math.min(selEnd, end);

    if (overlaps) {
      const targetAttr = match[3]?.toLowerCase();
      const url = match[2].trim();
      return {
        start,
        end,
        label: match[1],
        url,
        openInNewTab:
          targetAttr === "_blank"
            ? true
            : targetAttr === "_self"
              ? false
              : isExternalHttpUrl(url),
      };
    }
  }

  // 2. Check HTML anchors: <a href="..." ...>label</a>
  const htmlRegex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  while ((match = htmlRegex.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    const overlaps =
      selStart === selEnd
        ? selStart >= start && selStart <= end
        : Math.max(selStart, start) < Math.min(selEnd, end);

    if (overlaps) {
      const attrs = match[1];
      const hrefMatch = attrs.match(
        /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i,
      );
      const url = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? "").trim();
      if (!url) continue;
      const targetMatch = attrs.match(
        /\btarget\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i,
      );
      const rawTarget = (
        targetMatch?.[1] ??
        targetMatch?.[2] ??
        targetMatch?.[3] ??
        ""
      ).toLowerCase();
      return {
        start,
        end,
        label: match[2],
        url,
        openInNewTab:
          rawTarget === "_blank"
            ? true
            : rawTarget === "_self"
              ? false
              : isExternalHttpUrl(url),
      };
    }
  }

  return null;
}

const QUICK_INTERNAL_ROUTES = [
  { label: "/services", path: "/services" },
  { label: "/contact", path: "/contact" },
  { label: "/blog", path: "/blog" },
  { label: "/#works", path: "/#works" },
];

export function ArticleContentEditor({
  id = "blog-markdown",
  value,
  onChange,
}: ArticleContentEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const urlInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [linkPopover, setLinkPopover] = useState<LinkPopoverState | null>(null);

  useEffect(() => {
    if (linkPopover) {
      urlInputRef.current?.focus();
    }
  }, [linkPopover]);

  function applySelectionEdit(
    nextText: string,
    cursorStart: number,
    cursorEnd: number = cursorStart,
  ) {
    onChange(nextText);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  }

  function openLinkModal() {
    if (mode === "preview") setMode("write");

    const el = textareaRef.current;
    const selStart = el?.selectionStart ?? value.length;
    const selEnd = el?.selectionEnd ?? value.length;

    const existing = findExistingLinkAtRange(value, selStart, selEnd);
    if (existing) {
      setLinkPopover({
        rangeStart: existing.start,
        rangeEnd: existing.end,
        linkText: existing.label,
        url: existing.url,
        openInNewTab: existing.openInNewTab,
        newTabTouched: true,
        isEditingExisting: true,
        error: null,
      });
      return;
    }

    const selectedText = value.slice(selStart, selEnd);
    setLinkPopover({
      rangeStart: selStart,
      rangeEnd: selEnd,
      linkText: selectedText,
      url: "",
      openInNewTab: false,
      newTabTouched: false,
      isEditingExisting: false,
      error: null,
    });
  }

  function confirmLinkInsert() {
    if (!linkPopover) return;

    const rawUrl = linkPopover.url.trim();
    const safeHref = sanitizeBlogHref(rawUrl);
    if (!safeHref) {
      setLinkPopover({
        ...linkPopover,
        error:
          "Enter a valid URL (https://..., mailto:...) or internal path (/services, /contact).",
      });
      return;
    }

    const cleanLabel = linkPopover.linkText.trim() || safeHref;
    const external = isExternalHttpUrl(safeHref);
    let suffix = "";
    if (external && !linkPopover.openInNewTab) {
      suffix = '{:target="_self"}';
    } else if (!external && linkPopover.openInNewTab) {
      suffix = '{:target="_blank"}';
    }

    const markdownLink = `[${cleanLabel}](${safeHref})${suffix}`;
    const nextValue =
      value.slice(0, linkPopover.rangeStart) +
      markdownLink +
      value.slice(linkPopover.rangeEnd);

    const nextCursor = linkPopover.rangeStart + markdownLink.length;
    setLinkPopover(null);
    applySelectionEdit(nextValue, nextCursor);
  }

  function removeExistingLink() {
    if (!linkPopover) return;
    const plain = linkPopover.linkText;
    const nextValue =
      value.slice(0, linkPopover.rangeStart) +
      plain +
      value.slice(linkPopover.rangeEnd);
    const nextCursor = linkPopover.rangeStart + plain.length;
    setLinkPopover(null);
    applySelectionEdit(nextValue, nextCursor);
  }

  function handleBold() {
    const el = textareaRef.current;
    const selStart = el?.selectionStart ?? value.length;
    const selEnd = el?.selectionEnd ?? value.length;
    const selected = value.slice(selStart, selEnd);

    if (!selected) {
      const placeholder = "**bold text**";
      const next =
        value.slice(0, selStart) + placeholder + value.slice(selEnd);
      applySelectionEdit(next, selStart + 2, selStart + 11);
      return;
    }

    if (selected.startsWith("**") && selected.endsWith("**") && selected.length > 4) {
      const unwrapped = selected.slice(2, -2);
      const next = value.slice(0, selStart) + unwrapped + value.slice(selEnd);
      applySelectionEdit(next, selStart, selStart + unwrapped.length);
      return;
    }

    const wrapped = `**${selected}**`;
    const next = value.slice(0, selStart) + wrapped + value.slice(selEnd);
    applySelectionEdit(next, selStart + 2, selStart + 2 + selected.length);
  }

  function handleHeadingPrefix(prefix: "## " | "### " | "- ") {
    const el = textareaRef.current;
    const selStart = el?.selectionStart ?? value.length;
    const selEnd = el?.selectionEnd ?? value.length;

    const lineStart = value.lastIndexOf("\n", selStart - 1) + 1;
    const nextNewline = value.indexOf("\n", selEnd);
    const lineEnd = nextNewline === -1 ? value.length : nextNewline;

    const segment = value.slice(lineStart, lineEnd);
    const lines = segment.split("\n");
    const allHavePrefix = lines.every((line) => line.startsWith(prefix));

    const updatedLines = lines.map((line) => {
      if (allHavePrefix) {
        return line.slice(prefix.length);
      }
      const stripped = line.replace(/^(#{2,3}\s+|[-*]\s+)/, "");
      return `${prefix}${stripped}`;
    });

    const replacement = updatedLines.join("\n");
    const nextValue =
      value.slice(0, lineStart) + replacement + value.slice(lineEnd);
    applySelectionEdit(nextValue, lineStart, lineStart + replacement.length);
  }

  function handleTextareaKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    const isMod = e.ctrlKey || e.metaKey;
    if (isMod && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openLinkModal();
      return;
    }
    if (isMod && e.key.toLowerCase() === "b") {
      e.preventDefault();
      handleBold();
    }
  }

  function handleTextareaPaste(e: React.ClipboardEvent<HTMLTextAreaElement>) {
    const el = textareaRef.current;
    if (!el) return;
    const selStart = el.selectionStart;
    const selEnd = el.selectionEnd;
    if (selStart === selEnd) return;

    const pasted = e.clipboardData.getData("text").trim();
    if (!isDirectLinkableUrl(pasted)) return;

    const selectedText = value.slice(selStart, selEnd);
    if (!selectedText.trim() || selectedText.includes("\n")) return;

    e.preventDefault();
    const wrapped = `[${selectedText}](${pasted})`;
    const nextValue =
      value.slice(0, selStart) + wrapped + value.slice(selEnd);
    applySelectionEdit(nextValue, selStart + wrapped.length);
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className={`${adminLabelClass} mb-0`}>
          Article Content (Rich Markdown &amp; Links)
        </label>
        <span className="text-[11px] text-[#949ba5]">
          Tip: Select a word and press{" "}
          <kbd className="rounded border border-white/15 bg-[#05070a] px-1.5 py-0.5 font-mono text-[10px] text-[#38bdf8]">
            Ctrl+K
          </kbd>{" "}
          or paste a URL directly over highlighted text
        </span>
      </div>

      {/* Formatting Toolbar */}
      <div className="relative rounded-xl border border-white/10 bg-[#05070a]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#080c12] px-3 py-2 rounded-t-xl">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={openLinkModal}
              title="Add or Edit Link (Ctrl+K)"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#007bff]/15 px-2.5 py-1.5 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#007bff]/25"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>Add Link</span>
              <span className="hidden text-[10px] text-[#38bdf8]/75 sm:inline">
                Ctrl+K
              </span>
            </button>

            <span className="mx-1 h-4 w-px bg-white/10" aria-hidden="true" />

            <button
              type="button"
              onClick={() => {
                if (mode === "preview") setMode("write");
                handleBold();
              }}
              title="Bold (**text**)"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1017] px-2.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#38bdf8]/40 hover:text-white"
            >
              <Bold className="h-3.5 w-3.5" />
              <span>Bold</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (mode === "preview") setMode("write");
                handleHeadingPrefix("## ");
              }}
              title="Heading 2 (##)"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1017] px-2.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#38bdf8]/40 hover:text-white"
            >
              <Heading2 className="h-3.5 w-3.5" />
              <span>H2</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (mode === "preview") setMode("write");
                handleHeadingPrefix("### ");
              }}
              title="Heading 3 (###)"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1017] px-2.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#38bdf8]/40 hover:text-white"
            >
              <Heading3 className="h-3.5 w-3.5" />
              <span>H3</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (mode === "preview") setMode("write");
                handleHeadingPrefix("- ");
              }}
              title="Bullet List (- )"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1017] px-2.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#38bdf8]/40 hover:text-white"
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>

          <div className="inline-flex rounded-lg border border-white/10 bg-[#0b1017] p-0.5">
            <button
              type="button"
              onClick={() => setMode("write")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                mode === "write"
                  ? "bg-[#007bff] text-white"
                  : "text-[#949ba5] hover:text-white"
              }`}
            >
              <PencilLine className="h-3 w-3" />
              Write
            </button>
            <button
              type="button"
              onClick={() => {
                setLinkPopover(null);
                setMode("preview");
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                mode === "preview"
                  ? "bg-[#007bff] text-white"
                  : "text-[#949ba5] hover:text-white"
              }`}
            >
              <Eye className="h-3 w-3" />
              Preview
            </button>
          </div>
        </div>

        {/* Inline Add/Edit Link Popover */}
        {linkPopover && (
          <div
            role="dialog"
            aria-label={
              linkPopover.isEditingExisting ? "Edit Link" : "Insert Link"
            }
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                setLinkPopover(null);
                textareaRef.current?.focus();
              } else if (e.key === "Enter") {
                e.preventDefault();
                confirmLinkInsert();
              }
            }}
            className="border-b border-[#38bdf8]/30 bg-[#0b1017] p-4 shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
                <Link2 className="h-3.5 w-3.5" />
                {linkPopover.isEditingExisting
                  ? "Edit Hyperlink"
                  : "Insert Hyperlink"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setLinkPopover(null);
                  textareaRef.current?.focus();
                }}
                aria-label="Close link popover"
                className="rounded-md p-1 text-[#949ba5] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {linkPopover.error && (
              <p className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {linkPopover.error}
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="link-popover-text"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#949ba5]"
                >
                  Anchor Text
                </label>
                <input
                  id="link-popover-text"
                  type="text"
                  value={linkPopover.linkText}
                  onChange={(e) =>
                    setLinkPopover({
                      ...linkPopover,
                      linkText: e.target.value,
                    })
                  }
                  placeholder="Word or phrase to link"
                  className={adminInputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="link-popover-url"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#949ba5]"
                >
                  Destination URL or Internal Path
                </label>
                <input
                  ref={urlInputRef}
                  id="link-popover-url"
                  type="text"
                  value={linkPopover.url}
                  onChange={(e) => {
                    const nextUrl = e.target.value;
                    setLinkPopover({
                      ...linkPopover,
                      url: nextUrl,
                      openInNewTab: linkPopover.newTabTouched
                        ? linkPopover.openInNewTab
                        : isExternalHttpUrl(nextUrl),
                      error: null,
                    });
                  }}
                  placeholder="/services or https://example.com"
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={linkPopover.openInNewTab}
                    onChange={(e) =>
                      setLinkPopover({
                        ...linkPopover,
                        openInNewTab: e.target.checked,
                        newTabTouched: true,
                      })
                    }
                    className="h-4 w-4 rounded border-white/20 bg-[#05070a] accent-[#007bff]"
                  />
                  <span>Open in new tab</span>
                </label>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-[#949ba5]">Quick:</span>
                  {QUICK_INTERNAL_ROUTES.map((route) => (
                    <button
                      key={route.path}
                      type="button"
                      onClick={() =>
                        setLinkPopover({
                          ...linkPopover,
                          url: route.path,
                          openInNewTab: linkPopover.newTabTouched
                            ? linkPopover.openInNewTab
                            : false,
                          error: null,
                        })
                      }
                      className="rounded-md border border-white/10 bg-[#05070a] px-2 py-0.5 font-mono text-[11px] text-[#38bdf8] hover:border-[#38bdf8]/40"
                    >
                      {route.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {linkPopover.isEditingExisting && (
                  <button
                    type="button"
                    onClick={removeExistingLink}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/20"
                  >
                    <Unlink className="h-3.5 w-3.5" />
                    Remove Link
                  </button>
                )}
                <button
                  type="button"
                  onClick={confirmLinkInsert}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#007bff] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1a88ff]"
                >
                  <Check className="h-3.5 w-3.5" />
                  {linkPopover.isEditingExisting ? "Update Link" : "Apply Link"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Editor / Live Preview */}
        {mode === "write" ? (
          <textarea
            ref={textareaRef}
            id={id}
            rows={12}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleTextareaKeyDown}
            onPaste={handleTextareaPaste}
            placeholder={
              "## Section Heading\n\nWrite your article insights here. Highlight any word and click Add Link (or Ctrl+K) to hyperlink it."
            }
            className="w-full resize-y rounded-b-xl bg-[#05070a] px-4 py-3.5 font-mono text-xs leading-relaxed text-white placeholder:text-zinc-600 focus:outline-none"
          />
        ) : (
          <div className="min-h-[260px] rounded-b-xl bg-[#000000] px-5 pb-6 pt-1">
            {value.trim() ? (
              <RichBlogContent markdown={value} />
            ) : (
              <p className="py-12 text-center text-xs text-[#949ba5]">
                Nothing to preview yet. Switch to Write to add content.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
