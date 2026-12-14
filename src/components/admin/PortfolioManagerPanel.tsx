"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { BoardFilter, BoardWorkItem, PortfolioBoard } from "@/data/portfolio";
import type { CmsState } from "@/lib/cms-store";
import {
  adminInputClass,
  adminLabelClass,
  saveCmsPatch,
  splitCommaList,
  uploadAdminImage,
} from "./admin-helpers";

interface PortfolioManagerPanelProps {
  boards: PortfolioBoard[];
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

interface WorkEditorState {
  mode: "create" | "edit";
  boardId: BoardFilter;
  originalBoardId?: BoardFilter;
  item: BoardWorkItem;
  deliverablesText: string;
  toolsText: string;
}

function createBlankWork(): BoardWorkItem {
  return {
    id: `work-${Date.now()}`,
    title: "",
    subtitle: "",
    description: "",
    image: "/images/boards/social-01.svg",
    imageAlt: "",
    deliverables: [],
    tools: [],
    isPlaceholder: false,
  };
}

export function PortfolioManagerPanel({
  boards,
  onStateSaved,
  onNotify,
}: PortfolioManagerPanelProps) {
  const [activeBoard, setActiveBoard] = useState<"ALL" | BoardFilter>("ALL");
  const [editor, setEditor] = useState<WorkEditorState | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const visibleBoards =
    activeBoard === "ALL"
      ? boards
      : boards.filter((board) => board.id === activeBoard);

  function openCreate(defaultBoard?: BoardFilter) {
    const targetBoard = defaultBoard ?? boards[0]?.id ?? "Social Media Creatives";
    setEditor({
      mode: "create",
      boardId: targetBoard,
      item: createBlankWork(),
      deliverablesText: "",
      toolsText: "",
    });
  }

  function openEdit(boardId: BoardFilter, item: BoardWorkItem) {
    setEditor({
      mode: "edit",
      boardId,
      originalBoardId: boardId,
      item: { ...item },
      deliverablesText: item.deliverables.join(", "),
      toolsText: item.tools.join(", "),
    });
  }

  async function persistBoards(nextBoards: PortfolioBoard[], message: string) {
    setSaving(true);
    try {
      const updated = await saveCmsPatch({ boards: nextBoards });
      onStateSaved(updated);
      onNotify("success", message);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to update works.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveEditor(e: React.FormEvent) {
    e.preventDefault();
    if (!editor) return;

    const title = editor.item.title.trim();
    const image = editor.item.image.trim();
    const imageAlt = editor.item.imageAlt.trim();

    if (!title || !image || !imageAlt) {
      onNotify(
        "error",
        "Project title, image URL/upload, and SEO alt text are required.",
      );
      return;
    }

    const preparedItem: BoardWorkItem = {
      ...editor.item,
      title,
      subtitle: editor.item.subtitle.trim() || editor.boardId,
      description: editor.item.description.trim(),
      image,
      imageAlt,
      deliverables: splitCommaList(editor.deliverablesText),
      tools: splitCommaList(editor.toolsText),
    };

    let nextBoards = boards.map((board) => ({
      ...board,
      items: [...board.items],
    }));

    if (editor.mode === "create") {
      nextBoards = nextBoards.map((board) =>
        board.id === editor.boardId
          ? { ...board, items: [preparedItem, ...board.items] }
          : board,
      );
    } else if (editor.originalBoardId === editor.boardId) {
      nextBoards = nextBoards.map((board) =>
        board.id === editor.boardId
          ? {
              ...board,
              items: board.items.map((existing) =>
                existing.id === preparedItem.id ? preparedItem : existing,
              ),
            }
          : board,
      );
    } else {
      nextBoards = nextBoards.map((board) => {
        if (board.id === editor.originalBoardId) {
          return {
            ...board,
            items: board.items.filter((x) => x.id !== preparedItem.id),
          };
        }
        if (board.id === editor.boardId) {
          return { ...board, items: [preparedItem, ...board.items] };
        }
        return board;
      });
    }

    await persistBoards(
      nextBoards,
      editor.mode === "create"
        ? `Added "${preparedItem.title}" to ${editor.boardId}.`
        : `Updated "${preparedItem.title}".`,
    );
    setEditor(null);
  }

  async function handleDelete(boardId: BoardFilter, item: BoardWorkItem) {
    const nextBoards = boards.map((board) =>
      board.id === boardId
        ? { ...board, items: board.items.filter((x) => x.id !== item.id) }
        : board,
    );
    await persistBoards(nextBoards, `Removed "${item.title}".`);
  }

  async function handleReorder(
    boardId: BoardFilter,
    index: number,
    direction: -1 | 1,
  ) {
    const targetBoard = boards.find((b) => b.id === boardId);
    if (!targetBoard) return;
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= targetBoard.items.length) return;

    const nextItems = [...targetBoard.items];
    const [moved] = nextItems.splice(index, 1);
    nextItems.splice(swapIndex, 0, moved);

    const nextBoards = boards.map((board) =>
      board.id === boardId ? { ...board, items: nextItems } : board,
    );
    await persistBoards(nextBoards, `Reordered items in ${boardId}.`);
  }

  async function handleImageUpload(file: File | undefined) {
    if (!file || !editor) return;
    setUploading(true);
    try {
      const url = await uploadAdminImage(file);
      setEditor((prev) =>
        prev ? { ...prev, item: { ...prev.item, image: url } } : prev,
      );
      onNotify("success", "Image uploaded successfully.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Upload failed.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1017] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">
            Portfolio Works Manager
          </h2>
          <p className="mt-1 text-xs text-[#949ba5]">
            Add, edit, reorder, or remove showcase works with custom SEO image
            alt attributes.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            openCreate(activeBoard === "ALL" ? undefined : activeBoard)
          }
          className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1a88ff]"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveBoard("ALL")}
          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
            activeBoard === "ALL"
              ? "bg-[#007bff] text-white"
              : "border border-white/10 bg-[#0b1017] text-[#949ba5] hover:text-white"
          }`}
        >
          All Categories ({boards.reduce((acc, b) => acc + b.items.length, 0)})
        </button>
        {boards.map((board) => (
          <button
            key={board.id}
            type="button"
            onClick={() => setActiveBoard(board.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeBoard === board.id
                ? "bg-[#007bff] text-white"
                : "border border-white/10 bg-[#0b1017] text-[#949ba5] hover:text-white"
            }`}
          >
            {board.id} ({board.items.length})
          </button>
        ))}
      </div>

      {/* Inline Editor Modal / Drawer Card */}
      {editor && (
        <form
          onSubmit={handleSaveEditor}
          className="rounded-2xl border border-[#38bdf8]/35 bg-[#0b1017] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
        >
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-base font-bold text-white">
              {editor.mode === "create"
                ? "Add New Portfolio Project"
                : `Edit Project: ${editor.item.title}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditor(null)}
              aria-label="Close project editor"
              className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="work-title" className={adminLabelClass}>
                Project Title *
              </label>
              <input
                id="work-title"
                type="text"
                required
                value={editor.item.title}
                onChange={(e) =>
                  setEditor({
                    ...editor,
                    item: { ...editor.item, title: e.target.value },
                  })
                }
                placeholder="e.g., Malappuram D2C Campaign"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="work-category" className={adminLabelClass}>
                Category Board *
              </label>
              <select
                id="work-category"
                value={editor.boardId}
                onChange={(e) =>
                  setEditor({
                    ...editor,
                    boardId: e.target.value as BoardFilter,
                  })
                }
                className={adminInputClass}
              >
                {boards.map((board) => (
                  <option key={board.id} value={board.id}>
                    {board.id}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="work-subtitle" className={adminLabelClass}>
                Subtitle / Tag
              </label>
              <input
                id="work-subtitle"
                type="text"
                value={editor.item.subtitle}
                onChange={(e) =>
                  setEditor({
                    ...editor,
                    item: { ...editor.item, subtitle: e.target.value },
                  })
                }
                placeholder="e.g., Performance Creative"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="work-alt" className={adminLabelClass}>
                SEO Image Alt Text *
              </label>
              <input
                id="work-alt"
                type="text"
                required
                value={editor.item.imageAlt}
                onChange={(e) =>
                  setEditor({
                    ...editor,
                    item: { ...editor.item, imageAlt: e.target.value },
                  })
                }
                placeholder="Descriptive keyword-rich alt text for Google Images"
                className={adminInputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="work-image-url" className={adminLabelClass}>
                Image URL or Upload Artwork *
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="work-image-url"
                  type="text"
                  required
                  value={editor.item.image}
                  onChange={(e) =>
                    setEditor({
                      ...editor,
                      item: { ...editor.item, image: e.target.value },
                    })
                  }
                  placeholder="/images/... or https://..."
                  className={adminInputClass}
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-4 py-2.5 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#007bff]/25">
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) =>
                      void handleImageUpload(e.target.files?.[0])
                    }
                  />
                </label>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#949ba5]">Presets:</span>
                {[
                  { label: "Social", path: "/images/boards/social-01.svg" },
                  { label: "Branding", path: "/images/boards/branding-01.svg" },
                  { label: "Web UI", path: "/images/boards/web-01.svg" },
                  { label: "SEO & Ads", path: "/images/boards/seo-01.svg" },
                ].map((preset) => (
                  <button
                    key={preset.path}
                    type="button"
                    onClick={() =>
                      setEditor({
                        ...editor,
                        item: { ...editor.item, image: preset.path },
                      })
                    }
                    className="rounded-md border border-white/10 bg-[#05070a] px-2 py-0.5 font-mono text-[11px] text-[#38bdf8] hover:border-[#38bdf8]/40"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              {editor.item.image && (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#05070a] p-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={editor.item.image}
                    alt={editor.item.imageAlt || "Preview"}
                    className="h-16 w-20 rounded-lg object-cover"
                  />
                  <span className="truncate text-xs text-[#949ba5]">
                    {editor.item.image}
                  </span>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="work-description" className={adminLabelClass}>
                Description
              </label>
              <textarea
                id="work-description"
                rows={3}
                value={editor.item.description}
                onChange={(e) =>
                  setEditor({
                    ...editor,
                    item: { ...editor.item, description: e.target.value },
                  })
                }
                placeholder="Concise summary of challenge, execution, and outcome."
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="work-deliverables" className={adminLabelClass}>
                Deliverables (comma separated)
              </label>
              <input
                id="work-deliverables"
                type="text"
                value={editor.deliverablesText}
                onChange={(e) =>
                  setEditor({ ...editor, deliverablesText: e.target.value })
                }
                placeholder="Social Campaign, Carousel Set, Ad Visuals"
                className={adminInputClass}
              />
            </div>

            <div>
              <label htmlFor="work-tools" className={adminLabelClass}>
                Tools Used (comma separated)
              </label>
              <input
                id="work-tools"
                type="text"
                value={editor.toolsText}
                onChange={(e) =>
                  setEditor({ ...editor, toolsText: e.target.value })
                }
                placeholder="Photoshop, Illustrator, Meta Ads"
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setEditor(null)}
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
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      {/* Boards list */}
      <div className="space-y-6">
        {visibleBoards.map((board) => (
          <div
            key={board.id}
            className="rounded-2xl border border-white/10 bg-[#0b1017] p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                  {board.titleWhite}{" "}
                  <span className="text-[#38bdf8]">{board.titleAccent}</span>
                </h3>
                <span className="rounded-full border border-white/10 bg-[#05070a] px-2.5 py-0.5 text-[11px] text-[#949ba5]">
                  {board.items.length} items
                </span>
              </div>
              <button
                type="button"
                onClick={() => openCreate(board.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#38bdf8] hover:border-[#38bdf8]/40"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                Add Here
              </button>
            </div>

            {board.items.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/10 py-8 text-center text-xs text-[#949ba5]">
                No items in this category yet.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {board.items.map((item, idx) => (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#05070a]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-[#38bdf8] backdrop-blur">
                        #{idx + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#38bdf8]">
                        {item.subtitle}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs text-[#949ba5]">
                        {item.description}
                      </p>
                      <p className="mt-2 truncate text-[11px] text-zinc-500">
                        Alt: {item.imageAlt || "Missing alt text"}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0 || saving}
                            onClick={() => handleReorder(board.id, idx, -1)}
                            aria-label={`Move ${item.title} up`}
                            className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={
                              idx === board.items.length - 1 || saving
                            }
                            onClick={() => handleReorder(board.id, idx, 1)}
                            aria-label={`Move ${item.title} down`}
                            className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(board.id, item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-medium text-white hover:border-[#38bdf8]/40"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleDelete(board.id, item)}
                            aria-label={`Delete ${item.title}`}
                            className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20 disabled:opacity-40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
