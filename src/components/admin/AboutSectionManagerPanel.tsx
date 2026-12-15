"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2, Upload } from "lucide-react";
import type {
  AboutKeyValueItem,
  AboutPillarItem,
  AboutSectionConfig,
  CmsState,
} from "@/lib/cms-store";
import {
  adminInputClass,
  adminLabelClass,
  saveCmsPatch,
  uploadAdminImage,
} from "./admin-helpers";

interface AboutSectionManagerPanelProps {
  aboutSection: AboutSectionConfig;
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const PILLAR_ICON_PRESETS = ["✦", "◈", "⬡", "★", "⚡", "◆"];

function moveArrayItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

export function AboutSectionManagerPanel({
  aboutSection,
  onStateSaved,
  onNotify,
}: AboutSectionManagerPanelProps) {
  const [localAbout, setLocalAbout] = useState<AboutSectionConfig>(() => ({
    ...aboutSection,
    metaRows: aboutSection.metaRows.map((row) => ({ ...row })),
    paragraphs: [...aboutSection.paragraphs],
    statusBoxes: aboutSection.statusBoxes.map((box) => ({ ...box })),
    pillars: aboutSection.pillars.map((pillar) => ({ ...pillar })),
  }));
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  async function handlePhotoUpload(file: File | undefined) {
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadAdminImage(file);
      setLocalAbout((prev) => ({ ...prev, photoUrl: url }));
      onNotify("success", "Photo uploaded. Click Save About Section to publish.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Photo upload failed.",
      );
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const cleaned: AboutSectionConfig = {
        ...localAbout,
        photoUrl: localAbout.photoUrl.trim(),
        photoAlt: localAbout.photoAlt.trim(),
        statusBadgeText: localAbout.statusBadgeText.trim(),
        name: localAbout.name.trim(),
        domainTag: localAbout.domainTag.trim(),
        roleSubtitle: localAbout.roleSubtitle.trim(),
        metaRows: localAbout.metaRows
          .map((row) => ({
            ...row,
            label: row.label.trim(),
            value: row.value.trim(),
          }))
          .filter((row) => row.label || row.value),
        eyebrow: localAbout.eyebrow.trim(),
        headline: localAbout.headline.trim(),
        paragraphs: localAbout.paragraphs
          .map((p) => p.trim())
          .filter(Boolean),
        statusBoxes: localAbout.statusBoxes
          .map((box) => ({
            ...box,
            label: box.label.trim(),
            value: box.value.trim(),
          }))
          .filter((box) => box.label || box.value),
        pillars: localAbout.pillars
          .map((pillar) => ({
            ...pillar,
            icon: pillar.icon.trim() || "✦",
            title: pillar.title.trim(),
            description: pillar.description.trim(),
          }))
          .filter((pillar) => pillar.title || pillar.description),
      };

      const updated = await saveCmsPatch({ aboutSection: cleaned });
      setLocalAbout(updated.aboutSection);
      onStateSaved(updated);
      onNotify("success", "About Section saved to Cloud Firestore.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error
          ? error.message
          : "Failed to save About Section.",
      );
    } finally {
      setSaving(false);
    }
  }

  function addMetaRow() {
    const nextRow: AboutKeyValueItem = {
      id: `meta-${Date.now()}`,
      label: "Focus",
      value: "Branding · SEO · Next.js",
    };
    setLocalAbout((prev) => ({
      ...prev,
      metaRows: [...prev.metaRows, nextRow],
    }));
  }

  function addParagraph() {
    setLocalAbout((prev) => ({
      ...prev,
      paragraphs: [...prev.paragraphs, ""],
    }));
  }

  function addStatusBox() {
    const nextBox: AboutKeyValueItem = {
      id: `stat-${Date.now()}`,
      label: "Response",
      value: "Within 24 hours",
    };
    setLocalAbout((prev) => ({
      ...prev,
      statusBoxes: [...prev.statusBoxes, nextBox],
    }));
  }

  function addPillar() {
    const nextPillar: AboutPillarItem = {
      id: `pillar-${Date.now()}`,
      icon: "✦",
      title: "New Core Pillar",
      description: "Describe this creative or strategic pillar.",
    };
    setLocalAbout((prev) => ({
      ...prev,
      pillars: [...prev.pillars, nextPillar],
    }));
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1017] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">About Section CMS</h2>
          <p className="mt-1 text-xs text-[#949ba5]">
            Edit every photo, badge, identity field, bio paragraph, status box,
            and pillar card on your homepage Bento About section. Leave optional
            fields empty or remove rows to hide them cleanly.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#007bff] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1a88ff] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save About Section"}
        </button>
      </div>

      {/* 1. Profile Photo & Status Badge */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1017] p-6 space-y-4">
        <div className="border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
            1. Profile Photo &amp; Live Status Badge
          </h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="about-photo-url" className={adminLabelClass}>
              Profile Photo URL or Upload (210px Studio Frame)
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="about-photo-url"
                type="text"
                value={localAbout.photoUrl}
                onChange={(e) =>
                  setLocalAbout({ ...localAbout, photoUrl: e.target.value })
                }
                placeholder="/images/profile-placeholder.svg or https://..."
                className={adminInputClass}
              />
              <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-4 py-2.5 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#007bff]/25">
                <Upload className="h-4 w-4" />
                {uploadingPhoto ? "Uploading..." : "Upload Photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                  disabled={uploadingPhoto}
                  onChange={(e) => void handlePhotoUpload(e.target.files?.[0])}
                />
              </label>
            </div>
            {localAbout.photoUrl && (
              <div className="mt-3 flex flex-col gap-3 rounded-xl border border-white/10 bg-[#05070a] p-3 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={localAbout.photoUrl}
                  alt={localAbout.photoAlt || "About section portrait preview"}
                  className="h-20 w-28 shrink-0 rounded-lg object-cover object-top"
                />
                <div className="flex-1">
                  <label htmlFor="about-photo-alt" className={adminLabelClass}>
                    Photo SEO Alt Text
                  </label>
                  <input
                    id="about-photo-alt"
                    type="text"
                    value={localAbout.photoAlt}
                    onChange={(e) =>
                      setLocalAbout({ ...localAbout, photoAlt: e.target.value })
                    }
                    placeholder="Muhammed Sadique — Creative Designer, Web Developer & Digital Marketer"
                    className={adminInputClass}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#05070a] px-4 py-3">
            <input
              id="about-show-badge"
              type="checkbox"
              checked={localAbout.showStatusBadge}
              onChange={(e) =>
                setLocalAbout({
                  ...localAbout,
                  showStatusBadge: e.target.checked,
                })
              }
              className="h-4 w-4 rounded border-white/20 bg-[#05070a] accent-[#007bff]"
            />
            <label
              htmlFor="about-show-badge"
              className="cursor-pointer text-xs font-semibold text-white"
            >
              Show Status Badge on Photo
            </label>
          </div>

          <div>
            <label htmlFor="about-badge-text" className={adminLabelClass}>
              Badge Text (leave empty to hide)
            </label>
            <input
              id="about-badge-text"
              type="text"
              value={localAbout.statusBadgeText}
              disabled={!localAbout.showStatusBadge}
              onChange={(e) =>
                setLocalAbout({
                  ...localAbout,
                  statusBadgeText: e.target.value,
                })
              }
              placeholder="Available for Projects"
              className={`${adminInputClass} disabled:opacity-50`}
            />
          </div>
        </div>
      </section>

      {/* 2. Identity & Meta Rows */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1017] p-6 space-y-5">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
            2. Profile Card Identity &amp; Meta Rows
          </h3>
          <button
            type="button"
            onClick={addMetaRow}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Meta Row
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="about-name" className={adminLabelClass}>
              Display Name
            </label>
            <input
              id="about-name"
              type="text"
              value={localAbout.name}
              onChange={(e) =>
                setLocalAbout({ ...localAbout, name: e.target.value })
              }
              placeholder="Muhammed Sadique"
              className={adminInputClass}
            />
          </div>

          <div>
            <label htmlFor="about-domain-tag" className={adminLabelClass}>
              Domain / Tag Pill (empty hides)
            </label>
            <input
              id="about-domain-tag"
              type="text"
              value={localAbout.domainTag}
              onChange={(e) =>
                setLocalAbout({ ...localAbout, domainTag: e.target.value })
              }
              placeholder="pmsadique.in"
              className={adminInputClass}
            />
          </div>

          <div>
            <label htmlFor="about-role-sub" className={adminLabelClass}>
              Role Subtitle (empty hides)
            </label>
            <input
              id="about-role-sub"
              type="text"
              value={localAbout.roleSubtitle}
              onChange={(e) =>
                setLocalAbout({ ...localAbout, roleSubtitle: e.target.value })
              }
              placeholder="Creative Designer, Web Developer & Digital Marketer"
              className={adminInputClass}
            />
          </div>
        </div>

        {localAbout.metaRows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 py-5 text-center text-xs text-[#949ba5]">
            No meta rows configured (the meta footer will stay hidden on the
            profile card).
          </p>
        ) : (
          <div className="space-y-3">
            {localAbout.metaRows.map((row, idx) => (
              <div
                key={row.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#05070a] p-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  aria-label={`Meta row ${idx + 1} label`}
                  value={row.label}
                  onChange={(e) => {
                    const next = [...localAbout.metaRows];
                    next[idx] = { ...row, label: e.target.value };
                    setLocalAbout({ ...localAbout, metaRows: next });
                  }}
                  placeholder="Label (e.g. Studios)"
                  className={`${adminInputClass} sm:w-44`}
                />
                <input
                  type="text"
                  aria-label={`Meta row ${idx + 1} value`}
                  value={row.value}
                  onChange={(e) => {
                    const next = [...localAbout.metaRows];
                    next[idx] = { ...row, value: e.target.value };
                    setLocalAbout({ ...localAbout, metaRows: next });
                  }}
                  placeholder="Value (e.g. gab.ads · RETRO CREATIVE)"
                  className={adminInputClass}
                />
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        metaRows: moveArrayItem(prev.metaRows, idx, -1),
                      }))
                    }
                    aria-label="Move meta row up"
                    className="rounded-lg border border-white/10 p-2 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === localAbout.metaRows.length - 1}
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        metaRows: moveArrayItem(prev.metaRows, idx, 1),
                      }))
                    }
                    aria-label="Move meta row down"
                    className="rounded-lg border border-white/10 p-2 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        metaRows: prev.metaRows.filter((_, i) => i !== idx),
                      }))
                    }
                    aria-label="Delete meta row"
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Editorial Bio */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1017] p-6 space-y-5">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
            3. Editorial Bio (Right Bento Card)
          </h3>
          <button
            type="button"
            onClick={addParagraph}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Paragraph
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="about-eyebrow" className={adminLabelClass}>
              Eyebrow Badge (empty hides)
            </label>
            <input
              id="about-eyebrow"
              type="text"
              value={localAbout.eyebrow}
              onChange={(e) =>
                setLocalAbout({ ...localAbout, eyebrow: e.target.value })
              }
              placeholder="FULL PROFILE · ABOUT"
              className={adminInputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="about-headline" className={adminLabelClass}>
              Main H2 Headline
            </label>
            <input
              id="about-headline"
              type="text"
              value={localAbout.headline}
              onChange={(e) =>
                setLocalAbout({ ...localAbout, headline: e.target.value })
              }
              placeholder="Crafting visual systems, modern web & search growth from Manjeri."
              className={adminInputClass}
            />
          </div>
        </div>

        {localAbout.paragraphs.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 py-5 text-center text-xs text-[#949ba5]">
            No bio paragraphs added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {localAbout.paragraphs.map((paragraph, idx) => (
              <div
                key={`para-${idx}`}
                className="rounded-xl border border-white/10 bg-[#05070a] p-3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#949ba5]">
                    Paragraph #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          paragraphs: moveArrayItem(prev.paragraphs, idx, -1),
                        }))
                      }
                      aria-label={`Move paragraph ${idx + 1} up`}
                      className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === localAbout.paragraphs.length - 1}
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          paragraphs: moveArrayItem(prev.paragraphs, idx, 1),
                        }))
                      }
                      aria-label={`Move paragraph ${idx + 1} down`}
                      className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          paragraphs: prev.paragraphs.filter(
                            (_, i) => i !== idx,
                          ),
                        }))
                      }
                      aria-label={`Delete paragraph ${idx + 1}`}
                      className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={paragraph}
                  onChange={(e) => {
                    const next = [...localAbout.paragraphs];
                    next[idx] = e.target.value;
                    setLocalAbout({ ...localAbout, paragraphs: next });
                  }}
                  placeholder="Write bio paragraph..."
                  className={adminInputClass}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Status Strip Boxes */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1017] p-6 space-y-4">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
              4. Bottom Status Strip
            </h3>
            <p className="mt-0.5 text-xs text-[#949ba5]">
              Shows boxes like Availability &amp; Location. Remove all boxes to
              hide the status strip.
            </p>
          </div>
          <button
            type="button"
            onClick={addStatusBox}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Status Box
          </button>
        </div>

        {localAbout.statusBoxes.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 py-5 text-center text-xs text-[#949ba5]">
            No status boxes configured (the status strip is hidden).
          </p>
        ) : (
          <div className="space-y-3">
            {localAbout.statusBoxes.map((box, idx) => (
              <div
                key={box.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#05070a] p-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  aria-label={`Status box ${idx + 1} label`}
                  value={box.label}
                  onChange={(e) => {
                    const next = [...localAbout.statusBoxes];
                    next[idx] = { ...box, label: e.target.value };
                    setLocalAbout({ ...localAbout, statusBoxes: next });
                  }}
                  placeholder="Label (e.g. Availability)"
                  className={`${adminInputClass} sm:w-44`}
                />
                <input
                  type="text"
                  aria-label={`Status box ${idx + 1} value`}
                  value={box.value}
                  onChange={(e) => {
                    const next = [...localAbout.statusBoxes];
                    next[idx] = { ...box, value: e.target.value };
                    setLocalAbout({ ...localAbout, statusBoxes: next });
                  }}
                  placeholder="Value (e.g. Open for freelance collaborations)"
                  className={adminInputClass}
                />
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        statusBoxes: moveArrayItem(prev.statusBoxes, idx, -1),
                      }))
                    }
                    aria-label="Move status box up"
                    className="rounded-lg border border-white/10 p-2 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === localAbout.statusBoxes.length - 1}
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        statusBoxes: moveArrayItem(prev.statusBoxes, idx, 1),
                      }))
                    }
                    aria-label="Move status box down"
                    className="rounded-lg border border-white/10 p-2 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLocalAbout((prev) => ({
                        ...prev,
                        statusBoxes: prev.statusBoxes.filter(
                          (_, i) => i !== idx,
                        ),
                      }))
                    }
                    aria-label="Delete status box"
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Bottom Pillar Cards */}
      <section className="rounded-2xl border border-white/10 bg-[#0b1017] p-6 space-y-5">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
              5. Bottom Core Pillar Cards
            </h3>
            <p className="mt-0.5 text-xs text-[#949ba5]">
              Add, edit, reorder, or remove the Bento pillar cards below your
              About bio.
            </p>
          </div>
          <button
            type="button"
            onClick={addPillar}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Pillar Card
          </button>
        </div>

        {localAbout.pillars.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 py-6 text-center text-xs text-[#949ba5]">
            No pillar cards added (the bottom Bento row is hidden).
          </p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-3">
            {localAbout.pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="space-y-3 rounded-xl border border-white/10 bg-[#05070a] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#38bdf8]">
                    Pillar #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          pillars: moveArrayItem(prev.pillars, idx, -1),
                        }))
                      }
                      aria-label={`Move ${pillar.title} left/up`}
                      className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === localAbout.pillars.length - 1}
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          pillars: moveArrayItem(prev.pillars, idx, 1),
                        }))
                      }
                      aria-label={`Move ${pillar.title} right/down`}
                      className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLocalAbout((prev) => ({
                          ...prev,
                          pillars: prev.pillars.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label={`Delete ${pillar.title}`}
                      className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={adminLabelClass}>Icon</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={pillar.icon}
                      onChange={(e) => {
                        const next = [...localAbout.pillars];
                        next[idx] = { ...pillar, icon: e.target.value };
                        setLocalAbout({ ...localAbout, pillars: next });
                      }}
                      className={`${adminInputClass} text-center`}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className={adminLabelClass}>Presets</label>
                    <div className="flex flex-wrap gap-1">
                      {PILLAR_ICON_PRESETS.map((sym) => (
                        <button
                          key={sym}
                          type="button"
                          onClick={() => {
                            const next = [...localAbout.pillars];
                            next[idx] = { ...pillar, icon: sym };
                            setLocalAbout({ ...localAbout, pillars: next });
                          }}
                          className={`rounded-lg border px-2 py-1.5 text-xs ${
                            pillar.icon === sym
                              ? "border-[#007bff] bg-[#007bff]/20 text-[#38bdf8]"
                              : "border-white/10 bg-[#0b1017] text-[#949ba5] hover:text-white"
                          }`}
                        >
                          {sym}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className={adminLabelClass}>Card Title</label>
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) => {
                      const next = [...localAbout.pillars];
                      next[idx] = { ...pillar, title: e.target.value };
                      setLocalAbout({ ...localAbout, pillars: next });
                    }}
                    className={adminInputClass}
                  />
                </div>

                <div>
                  <label className={adminLabelClass}>Description</label>
                  <textarea
                    rows={3}
                    value={pillar.description}
                    onChange={(e) => {
                      const next = [...localAbout.pillars];
                      next[idx] = { ...pillar, description: e.target.value };
                      setLocalAbout({ ...localAbout, pillars: next });
                    }}
                    className={adminInputClass}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end border-t border-white/10 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1a88ff] disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save About Section"}
          </button>
        </div>
      </section>
    </form>
  );
}
