"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import type { AgencyExperience, SkillTool } from "@/data/portfolio";
import type { CmsState } from "@/lib/cms-store";
import {
  adminInputClass,
  adminLabelClass,
  saveCmsPatch,
  splitCommaList,
} from "./admin-helpers";

interface AgenciesSkillsManagerPanelProps {
  agencies: AgencyExperience[];
  skills: SkillTool[];
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const SKILL_CATEGORIES: SkillTool["category"][] = [
  "Design",
  "Motion",
  "Development",
  "Growth",
];

function reorderItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= list.length) return list;
  const next = [...list];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function AgenciesSkillsManagerPanel({
  agencies,
  skills,
  onStateSaved,
  onNotify,
}: AgenciesSkillsManagerPanelProps) {
  const [localAgencies, setLocalAgencies] =
    useState<AgencyExperience[]>(agencies);
  const [localSkills, setLocalSkills] = useState<SkillTool[]>(skills);
  const [savingAgencies, setSavingAgencies] = useState(false);
  const [savingSkills, setSavingSkills] = useState(false);

  function addAgency() {
    setLocalAgencies((prev) => [
      ...prev,
      {
        name: "New Agency Collaboration",
        focus: "Performance Marketing & Creative Strategy",
        summary: "Describe your role, deliverables, and campaign impact.",
        highlights: ["Creative Direction", "Campaign Delivery"],
      },
    ]);
  }

  function updateAgency(index: number, patch: Partial<AgencyExperience>) {
    setLocalAgencies((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  }

  function removeAgency(index: number) {
    setLocalAgencies((prev) => prev.filter((_, idx) => idx !== index));
  }

  async function handleSaveAgencies(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = localAgencies.map((a) => ({
      ...a,
      name: a.name.trim(),
      focus: a.focus.trim(),
      summary: a.summary.trim(),
    }));
    if (cleaned.some((a) => !a.name || !a.focus)) {
      onNotify("error", "Each agency needs a name and focus tagline.");
      return;
    }

    setSavingAgencies(true);
    try {
      const updated = await saveCmsPatch({ agencyExperience: cleaned });
      onStateSaved(updated);
      onNotify("success", "Agency Collaborations updated on Home page.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error
          ? error.message
          : "Failed to save agency collaborations.",
      );
    } finally {
      setSavingAgencies(false);
    }
  }

  function addSkill() {
    setLocalSkills((prev) => [
      ...prev,
      {
        name: "New Tool",
        category: "Design",
        summary: "How you use this tool across projects.",
        shortCode: "NT",
      },
    ]);
  }

  function updateSkill(index: number, patch: Partial<SkillTool>) {
    setLocalSkills((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  }

  function removeSkill(index: number) {
    setLocalSkills((prev) => prev.filter((_, idx) => idx !== index));
  }

  async function handleSaveSkills(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = localSkills.map((tool) => ({
      ...tool,
      name: tool.name.trim(),
      shortCode: (tool.shortCode.trim() || tool.name.slice(0, 2)).slice(0, 4),
      summary: tool.summary.trim(),
    }));
    if (cleaned.some((t) => !t.name)) {
      onNotify("error", "Each skill/tool requires a name.");
      return;
    }

    setSavingSkills(true);
    try {
      const updated = await saveCmsPatch({ skillsAndTools: cleaned });
      onStateSaved(updated);
      onNotify("success", "Skills & Tools stack updated on Home & /services.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to save skills stack.",
      );
    } finally {
      setSavingSkills(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Agency Collaborations Editor */}
      <form
        onSubmit={handleSaveAgencies}
        className="rounded-2xl border border-white/10 bg-[#0b1017] p-6"
      >
        <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              Agency Collaborations
            </h2>
            <p className="mt-1 text-xs text-[#949ba5]">
              Synced live to the Agency Collaborations section on{" "}
              <code className="text-[#38bdf8]">/</code> and structured JSON-LD.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addAgency}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Agency
            </button>
            <button
              type="submit"
              disabled={savingAgencies}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1a88ff] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {savingAgencies ? "Saving..." : "Save Agencies"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {localAgencies.map((agency, idx) => (
            <div
              key={`agency-${idx}`}
              className="space-y-3 rounded-xl border border-white/10 bg-[#05070a] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
                  Agency #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setLocalAgencies((prev) => reorderItem(prev, idx, -1))
                    }
                    aria-label={`Move ${agency.name} up`}
                    className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === localAgencies.length - 1}
                    onClick={() =>
                      setLocalAgencies((prev) => reorderItem(prev, idx, 1))
                    }
                    aria-label={`Move ${agency.name} down`}
                    className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeAgency(idx)}
                    aria-label={`Remove ${agency.name}`}
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className={adminLabelClass}>Agency Name *</label>
                <input
                  type="text"
                  required
                  value={agency.name}
                  onChange={(e) => updateAgency(idx, { name: e.target.value })}
                  className={adminInputClass}
                />
              </div>

              <div>
                <label className={adminLabelClass}>Focus / Role Tagline *</label>
                <input
                  type="text"
                  required
                  value={agency.focus}
                  onChange={(e) => updateAgency(idx, { focus: e.target.value })}
                  className={adminInputClass}
                />
              </div>

              <div>
                <label className={adminLabelClass}>Summary</label>
                <textarea
                  rows={2}
                  value={agency.summary}
                  onChange={(e) =>
                    updateAgency(idx, { summary: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>

              <div>
                <label className={adminLabelClass}>
                  Highlight Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={agency.highlights.join(", ")}
                  onChange={(e) =>
                    updateAgency(idx, {
                      highlights: splitCommaList(e.target.value),
                    })
                  }
                  placeholder="Performance Ads, SEO Execution, Social Campaigns"
                  className={adminInputClass}
                />
              </div>
            </div>
          ))}
        </div>
      </form>

      {/* Skills & Tools Stack Editor */}
      <form
        onSubmit={handleSaveSkills}
        className="rounded-2xl border border-white/10 bg-[#0b1017] p-6"
      >
        <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Skills & Tools</h2>
            <p className="mt-1 text-xs text-[#949ba5]">
              Synced live to the Skills &amp; Tools grid on{" "}
              <code className="text-[#38bdf8]">/</code> and{" "}
              <code className="text-[#38bdf8]">/services</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addSkill}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Skill / Tool
            </button>
            <button
              type="submit"
              disabled={savingSkills}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1a88ff] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {savingSkills ? "Saving..." : "Save Skills Stack"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {localSkills.map((tool, idx) => (
            <div
              key={`skill-${idx}`}
              className="space-y-3 rounded-xl border border-white/10 bg-[#05070a] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
                  Tool #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setLocalSkills((prev) => reorderItem(prev, idx, -1))
                    }
                    aria-label={`Move ${tool.name} up`}
                    className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === localSkills.length - 1}
                    onClick={() =>
                      setLocalSkills((prev) => reorderItem(prev, idx, 1))
                    }
                    aria-label={`Move ${tool.name} down`}
                    className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSkill(idx)}
                    aria-label={`Remove ${tool.name}`}
                    className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className={adminLabelClass}>Tool / Skill Name *</label>
                  <input
                    type="text"
                    required
                    value={tool.name}
                    onChange={(e) => updateSkill(idx, { name: e.target.value })}
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className={adminLabelClass}>Badge Code</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={tool.shortCode}
                    onChange={(e) =>
                      updateSkill(idx, { shortCode: e.target.value })
                    }
                    placeholder="Ps"
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className={adminLabelClass}>Category</label>
                  <select
                    value={tool.category}
                    onChange={(e) =>
                      updateSkill(idx, {
                        category: e.target.value as SkillTool["category"],
                      })
                    }
                    className={adminInputClass}
                  >
                    {SKILL_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={adminLabelClass}>Summary</label>
                <textarea
                  rows={2}
                  value={tool.summary}
                  onChange={(e) =>
                    updateSkill(idx, { summary: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
}
