"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Inbox,
  Mail,
  MailOpen,
  Trash2,
} from "lucide-react";
import type { CmsState, ContactInquiry } from "@/lib/cms-store";
import { saveCmsPatch } from "./admin-helpers";

interface InboxManagerPanelProps {
  messages: ContactInquiry[];
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

type InboxFilter = "all" | "unread" | "read" | "resolved";

export function InboxManagerPanel({
  messages,
  onStateSaved,
  onNotify,
}: InboxManagerPanelProps) {
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [saving, setSaving] = useState(false);

  const visibleMessages =
    filter === "all"
      ? messages
      : messages.filter((msg) => msg.status === filter);

  async function persistMessages(
    nextMessages: ContactInquiry[],
    toastText: string,
  ) {
    setSaving(true);
    try {
      const updated = await saveCmsPatch({ messages: nextMessages });
      onStateSaved(updated);
      onNotify("success", toastText);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to update inbox.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(
    id: string,
    status: ContactInquiry["status"],
  ) {
    const nextMessages = messages.map((msg) =>
      msg.id === id ? { ...msg, status } : msg,
    );
    await persistMessages(nextMessages, `Inquiry marked as ${status}.`);
  }

  async function deleteMessage(id: string) {
    const nextMessages = messages.filter((msg) => msg.id !== id);
    await persistMessages(nextMessages, "Inquiry deleted.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b1017] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">
            Contact Messages Inbox
          </h2>
          <p className="mt-1 text-xs text-[#949ba5]">
            Inquiries submitted through the public{" "}
            <code className="text-[#38bdf8]">/contact</code> form appear here.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "unread", "read", "resolved"] as InboxFilter[]).map(
            (tab) => {
              const count =
                tab === "all"
                  ? messages.length
                  : messages.filter((m) => m.status === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    filter === tab
                      ? "bg-[#007bff] text-white"
                      : "border border-white/10 bg-[#05070a] text-[#949ba5] hover:text-white"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            },
          )}
        </div>
      </div>

      {visibleMessages.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0b1017] px-6 py-16 text-center">
          <Inbox className="h-9 w-9 text-[#38bdf8]/60" />
          <p className="mt-3 text-sm font-semibold text-white">
            No {filter === "all" ? "" : filter} inquiries found
          </p>
          <p className="mt-1 text-xs text-[#949ba5]">
            Submissions from visitors on /contact will show up automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMessages.map((msg) => (
            <article
              key={msg.id}
              className="rounded-2xl border border-white/10 bg-[#0b1017] p-5"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                        msg.status === "unread"
                          ? "border border-[#38bdf8]/40 bg-[#007bff]/20 text-[#38bdf8]"
                          : msg.status === "resolved"
                            ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border border-white/15 bg-white/5 text-[#949ba5]"
                      }`}
                    >
                      {msg.status}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#05070a] px-2.5 py-0.5 text-[11px] text-zinc-300">
                      {msg.service}
                    </span>
                    <span className="text-[11px] text-[#949ba5]">
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="pt-1 text-base font-bold text-white">
                    {msg.name}
                  </h3>
                  <a
                    href={`mailto:${msg.email}`}
                    className="inline-block text-xs text-[#38bdf8] hover:underline"
                  >
                    {msg.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.service} Inquiry — pmsadique.in`)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-white hover:border-[#38bdf8]/40"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply
                  </a>

                  {msg.status !== "read" && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => updateStatus(msg.id, "read")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#949ba5] hover:text-white"
                    >
                      <MailOpen className="h-3.5 w-3.5" />
                      Mark Read
                    </button>
                  )}

                  {msg.status !== "resolved" && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => updateStatus(msg.id, "resolved")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Resolve
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => deleteMessage(msg.id)}
                    aria-label={`Delete message from ${msg.name}`}
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-[#05070a] p-4 text-sm leading-relaxed text-zinc-200">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
