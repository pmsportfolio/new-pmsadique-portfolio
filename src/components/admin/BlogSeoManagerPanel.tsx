"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Eye,
  FileText,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { CmsBlogPost, CmsState } from "@/lib/cms-store";
import { ArticleContentEditor } from "./ArticleContentEditor";
import {
  adminInputClass,
  adminLabelClass,
  saveCmsPatch,
  slugifyText,
  uploadAdminImage,
} from "./admin-helpers";

interface BlogSeoManagerPanelProps {
  posts: CmsBlogPost[];
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const BLOG_CATEGORIES: CmsBlogPost["category"][] = [
  "SEO",
  "Digital Marketing",
  "Web Development",
  "Design",
];

function createBlankPost(): CmsBlogPost {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: `post-${Date.now()}`,
    slug: "",
    title: "",
    seoTitle: "",
    seoDescription: "",
    category: "SEO",
    datePublished: today,
    readTime: "5 min read",
    summary: "",
    sections: [],
    isDraftPlaceholder: false,
    status: "draft",
    focusKeyword: "",
    coverImage: "",
    coverImageAlt: "",
    contentMarkdown: "## Introduction\n\nWrite your article insights here.",
  };
}

function sectionsToMarkdown(post: CmsBlogPost): string {
  if (post.contentMarkdown && post.contentMarkdown.trim()) {
    return post.contentMarkdown;
  }
  return post.sections
    .map((sec) => `## ${sec.heading}\n\n${sec.body}`)
    .join("\n\n");
}

export function BlogSeoManagerPanel({
  posts,
  onStateSaved,
  onNotify,
}: BlogSeoManagerPanelProps) {
  const [editorMode, setEditorMode] = useState<"create" | "edit" | null>(null);
  const [draft, setDraft] = useState<CmsBlogPost | null>(null);
  const [slugLocked, setSlugLocked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  function openCreate() {
    setEditorMode("create");
    setSlugLocked(false);
    setDraft(createBlankPost());
  }

  function openEdit(post: CmsBlogPost) {
    setEditorMode("edit");
    setSlugLocked(true);
    setDraft({
      ...post,
      contentMarkdown: sectionsToMarkdown(post),
    });
  }

  async function persistPosts(nextPosts: CmsBlogPost[], message: string) {
    setSaving(true);
    try {
      const updated = await saveCmsPatch({ blogPosts: nextPosts });
      onStateSaved(updated);
      onNotify("success", message);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to save blog posts.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSavePost(e: React.FormEvent) {
    e.preventDefault();
    if (!draft || !editorMode) return;

    const title = draft.title.trim();
    const slug = slugifyText(draft.slug || title);
    if (!title || !slug) {
      onNotify("error", "Post title and valid URL slug are required.");
      return;
    }

    const duplicateSlug = posts.some(
      (p) => p.slug === slug && p.id !== draft.id,
    );
    if (duplicateSlug) {
      onNotify("error", `Slug "/blog/${slug}" already exists.`);
      return;
    }

    const prepared: CmsBlogPost = {
      ...draft,
      slug,
      title,
      seoTitle: draft.seoTitle.trim() || `${title} | Muhammed Sadique`,
      seoDescription: draft.seoDescription.trim() || draft.summary.trim(),
      focusKeyword: draft.focusKeyword.trim(),
      coverImage: draft.coverImage.trim(),
      coverImageAlt: draft.coverImageAlt.trim() || title,
      summary: draft.summary.trim(),
      contentMarkdown: draft.contentMarkdown.trim(),
      isDraftPlaceholder: draft.status === "draft",
    };

    const nextPosts =
      editorMode === "create"
        ? [prepared, ...posts]
        : posts.map((p) => (p.id === prepared.id ? prepared : p));

    await persistPosts(
      nextPosts,
      editorMode === "create"
        ? `Created "${prepared.title}" (${prepared.status}).`
        : `Updated "${prepared.title}".`,
    );
    setEditorMode(null);
    setDraft(null);
  }

  async function handleToggleStatus(post: CmsBlogPost) {
    const nextStatus = post.status === "published" ? "draft" : "published";
    const nextPosts = posts.map((p) =>
      p.id === post.id
        ? {
            ...p,
            status: nextStatus as "published" | "draft",
            isDraftPlaceholder: nextStatus === "draft",
          }
        : p,
    );
    await persistPosts(
      nextPosts,
      `"${post.title}" marked as ${nextStatus}.`,
    );
  }

  async function handleDelete(post: CmsBlogPost) {
    const nextPosts = posts.filter((p) => p.id !== post.id);
    await persistPosts(nextPosts, `Deleted blog post "${post.title}".`);
  }

  async function handleCoverUpload(file: File | undefined) {
    if (!file || !draft) return;
    setUploading(true);
    try {
      const url = await uploadAdminImage(file);
      setDraft((prev) => (prev ? { ...prev, coverImage: url } : prev));
      onNotify("success", "Cover image uploaded.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  const seoTitleLen = draft?.seoTitle.length ?? 0;
  const seoDescLen = draft?.seoDescription.length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1017] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Blog & SEO Manager</h2>
          <p className="mt-1 text-xs text-[#949ba5]">
            Published articles appear automatically on{" "}
            <code className="text-[#38bdf8]">/blog</code> and{" "}
            <code className="text-[#38bdf8]">/sitemap.xml</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#1a88ff]"
        >
          <Plus className="h-4 w-4" />
          New Article
        </button>
      </div>

      {editorMode && draft && (
        <form
          onSubmit={handleSavePost}
          className="rounded-2xl border border-[#38bdf8]/35 bg-[#0b1017] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
        >
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-base font-bold text-white">
              {editorMode === "create"
                ? "Create New Blog Article"
                : `Edit Article: ${draft.title}`}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditorMode(null);
                setDraft(null);
              }}
              aria-label="Close blog editor"
              className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="blog-title" className={adminLabelClass}>
                Article Headline (H1) *
              </label>
              <input
                id="blog-title"
                type="text"
                required
                value={draft.title}
                onChange={(e) => {
                  const nextTitle = e.target.value;
                  setDraft({
                    ...draft,
                    title: nextTitle,
                    slug: slugLocked ? draft.slug : slugifyText(nextTitle),
                  });
                }}
                placeholder="e.g., Local SEO Checklist for Kerala Businesses"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-slug" className={adminLabelClass}>
                URL Slug *
              </label>
              <input
                id="blog-slug"
                type="text"
                required
                value={draft.slug}
                onChange={(e) => {
                  setSlugLocked(true);
                  setDraft({ ...draft, slug: slugifyText(e.target.value) });
                }}
                placeholder="local-seo-checklist-kerala"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-category" className={adminLabelClass}>
                Category
              </label>
              <select
                id="blog-category"
                value={draft.category}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    category: e.target.value as CmsBlogPost["category"],
                  })
                }
                className={adminInputClass}
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="blog-status" className={adminLabelClass}>
                  Status
                </label>
                <select
                  id="blog-status"
                  value={draft.status}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      status: e.target.value as "published" | "draft",
                    })
                  }
                  className={adminInputClass}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label htmlFor="blog-date" className={adminLabelClass}>
                  Date
                </label>
                <input
                  id="blog-date"
                  type="date"
                  value={draft.datePublished}
                  onChange={(e) =>
                    setDraft({ ...draft, datePublished: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>
              <div>
                <label htmlFor="blog-readtime" className={adminLabelClass}>
                  Read Time
                </label>
                <input
                  id="blog-readtime"
                  type="text"
                  value={draft.readTime}
                  onChange={(e) =>
                    setDraft({ ...draft, readTime: e.target.value })
                  }
                  placeholder="5 min read"
                  className={adminInputClass}
                />
              </div>
            </div>

            {/* SEO Fields */}
            <div>
              <label htmlFor="blog-keyword" className={adminLabelClass}>
                Focus Keyword
              </label>
              <input
                id="blog-keyword"
                type="text"
                value={draft.focusKeyword}
                onChange={(e) =>
                  setDraft({ ...draft, focusKeyword: e.target.value })
                }
                placeholder="e.g., SEO expert in Malappuram"
                className={adminInputClass}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="blog-seo-title"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#949ba5]"
                >
                  SEO Meta Title
                </label>
                <span
                  className={`text-[11px] ${
                    seoTitleLen >= 45 && seoTitleLen <= 65
                      ? "text-emerald-400"
                      : "text-amber-400"
                  }`}
                >
                  {seoTitleLen}/60 chars
                </span>
              </div>
              <input
                id="blog-seo-title"
                type="text"
                value={draft.seoTitle}
                onChange={(e) =>
                  setDraft({ ...draft, seoTitle: e.target.value })
                }
                placeholder="50-60 character search title"
                className={adminInputClass}
              />
            </div>

            <div className="md:col-span-2">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="blog-seo-desc"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#949ba5]"
                >
                  SEO Meta Description
                </label>
                <span
                  className={`text-[11px] ${
                    seoDescLen >= 130 && seoDescLen <= 165
                      ? "text-emerald-400"
                      : "text-amber-400"
                  }`}
                >
                  {seoDescLen}/160 chars
                </span>
              </div>
              <textarea
                id="blog-seo-desc"
                rows={2}
                value={draft.seoDescription}
                onChange={(e) =>
                  setDraft({ ...draft, seoDescription: e.target.value })
                }
                placeholder="140-160 character meta description with target keyword"
                className={adminInputClass}
              />
            </div>

            {/* Cover Image + Alt Text */}
            <div>
              <label htmlFor="blog-cover" className={adminLabelClass}>
                Cover Image URL / Upload
              </label>
              <div className="flex gap-2">
                <input
                  id="blog-cover"
                  type="text"
                  value={draft.coverImage}
                  onChange={(e) =>
                    setDraft({ ...draft, coverImage: e.target.value })
                  }
                  placeholder="/uploads/... or https://..."
                  className={adminInputClass}
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-3 py-2 text-xs font-semibold text-[#38bdf8] hover:bg-[#007bff]/25">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) =>
                      void handleCoverUpload(e.target.files?.[0])
                    }
                  />
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="blog-cover-alt" className={adminLabelClass}>
                Cover Image Alt Text
              </label>
              <input
                id="blog-cover-alt"
                type="text"
                value={draft.coverImageAlt}
                onChange={(e) =>
                  setDraft({ ...draft, coverImageAlt: e.target.value })
                }
                placeholder="Descriptive alt text for article featured image"
                className={adminInputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="blog-summary" className={adminLabelClass}>
                Excerpt / Summary
              </label>
              <textarea
                id="blog-summary"
                rows={2}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                placeholder="Short summary displayed on the /blog listing cards."
                className={adminInputClass}
              />
            </div>

            <div className="md:col-span-2">
              <ArticleContentEditor
                id="blog-markdown"
                value={draft.contentMarkdown}
                onChange={(nextMarkdown) =>
                  setDraft({ ...draft, contentMarkdown: nextMarkdown })
                }
              />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setEditorMode(null);
                setDraft(null);
              }}
              className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-[#949ba5] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1a88ff] disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Article"}
            </button>
          </div>
        </form>
      )}

      {/* Articles table / cards */}
      <div className="space-y-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b1017] p-5 md:flex-row md:items-center"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    post.status === "published"
                      ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {post.status === "published" ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <FileText className="h-3 w-3" />
                  )}
                  {post.status === "published" ? "Published" : "Draft"}
                </span>
                <span className="rounded-full border border-white/10 bg-[#05070a] px-2.5 py-0.5 text-[11px] text-[#38bdf8]">
                  {post.category}
                </span>
                <span className="text-[11px] text-[#949ba5]">
                  {post.datePublished} · {post.readTime}
                </span>
              </div>

              <h3 className="truncate text-base font-bold text-white">
                {post.title}
              </h3>
              <p className="truncate text-xs text-[#949ba5]">
                Slug: <code className="text-zinc-300">/blog/{post.slug}</code>
                {post.focusKeyword ? ` · Focus: ${post.focusKeyword}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {post.status === "published" && (
                <a
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#949ba5] hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </a>
              )}
              <button
                type="button"
                disabled={saving}
                onClick={() => handleToggleStatus(post)}
                className="rounded-lg border border-[#38bdf8]/25 bg-[#007bff]/10 px-3 py-1.5 text-xs font-medium text-[#38bdf8] hover:bg-[#007bff]/20"
              >
                {post.status === "published" ? "Set Draft" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => openEdit(post)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-white hover:border-[#38bdf8]/40"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleDelete(post)}
                aria-label={`Delete ${post.title}`}
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
