"use client";

import { useState } from "react";
import { Plus, Save, Trash2, Upload } from "lucide-react";
import type { ServiceItem } from "@/data/portfolio";
import type { CmsState, SiteInfoConfig } from "@/lib/cms-store";
import {
  adminInputClass,
  adminLabelClass,
  saveCmsPatch,
  splitCommaList,
  uploadAdminImage,
} from "./admin-helpers";

interface ServicesSiteManagerPanelProps {
  services: ServiceItem[];
  siteInfo: SiteInfoConfig;
  onStateSaved: (nextState: CmsState) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const SERVICE_ICONS: ServiceItem["iconName"][] = [
  "Palette",
  "Film",
  "Megaphone",
  "Code2",
  "SearchCheck",
  "Share2",
];

export function ServicesSiteManagerPanel({
  services,
  siteInfo,
  onStateSaved,
  onNotify,
}: ServicesSiteManagerPanelProps) {
  const [localServices, setLocalServices] = useState<ServiceItem[]>(services);
  const [localSiteInfo, setLocalSiteInfo] = useState<SiteInfoConfig>(siteInfo);
  const [savingServices, setSavingServices] = useState(false);
  const [savingSiteInfo, setSavingSiteInfo] = useState(false);
  const [uploadingPortrait, setUploadingPortrait] = useState(false);

  async function handlePortraitUpload(file: File | undefined) {
    if (!file) return;
    setUploadingPortrait(true);
    try {
      const url = await uploadAdminImage(file);
      setLocalSiteInfo((prev) => ({ ...prev, heroImage: url }));
      onNotify(
        "success",
        "Portrait uploaded. Click Save Site Info to publish.",
      );
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Portrait upload failed.",
      );
    } finally {
      setUploadingPortrait(false);
    }
  }

  function addService() {
    const nextIndex = String(localServices.length + 1).padStart(2, "0");
    setLocalServices((prev) => [
      ...prev,
      {
        id: `service-${Date.now()}`,
        index: nextIndex,
        title: "New Service",
        description: "Describe the service scope and business outcome.",
        deliverables: ["Strategy", "Execution"],
        iconName: "Megaphone",
      },
    ]);
  }

  function updateService(index: number, patch: Partial<ServiceItem>) {
    setLocalServices((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  }

  function removeService(id: string) {
    setLocalServices((prev) =>
      prev
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, index: String(idx + 1).padStart(2, "0") })),
    );
  }

  async function saveServicesList(e: React.FormEvent) {
    e.preventDefault();
    setSavingServices(true);
    try {
      const updated = await saveCmsPatch({ services: localServices });
      onStateSaved(updated);
      onNotify("success", "Services updated and published.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to save services.",
      );
    } finally {
      setSavingServices(false);
    }
  }

  async function saveSiteDetails(e: React.FormEvent) {
    e.preventDefault();
    setSavingSiteInfo(true);
    try {
      const updated = await saveCmsPatch({ siteInfo: localSiteInfo });
      onStateSaved(updated);
      onNotify("success", "Site & Hero details updated.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to save site details.",
      );
    } finally {
      setSavingSiteInfo(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Services Editor */}
      <form
        onSubmit={saveServicesList}
        className="rounded-2xl border border-white/10 bg-[#0b1017] p-6"
      >
        <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Services Manager</h2>
            <p className="mt-1 text-xs text-[#949ba5]">
              Synced live to both the Home preview and{" "}
              <code className="text-[#38bdf8]">/services</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addService}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#38bdf8] hover:border-[#38bdf8]/40"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Service
            </button>
            <button
              type="submit"
              disabled={savingServices}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1a88ff] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {savingServices ? "Saving..." : "Save Services"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {localServices.map((service, idx) => (
            <div
              key={service.id}
              className="space-y-3 rounded-xl border border-white/10 bg-[#05070a] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
                  Service {service.index}
                </span>
                <button
                  type="button"
                  onClick={() => removeService(service.id)}
                  aria-label={`Remove ${service.title}`}
                  className="rounded-lg border border-red-500/20 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className={adminLabelClass}>Title</label>
                  <input
                    type="text"
                    required
                    value={service.title}
                    onChange={(e) =>
                      updateService(idx, { title: e.target.value })
                    }
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className={adminLabelClass}>Icon</label>
                  <select
                    value={service.iconName}
                    onChange={(e) =>
                      updateService(idx, {
                        iconName: e.target.value as ServiceItem["iconName"],
                      })
                    }
                    className={adminInputClass}
                  >
                    {SERVICE_ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={adminLabelClass}>Description</label>
                <textarea
                  rows={2}
                  value={service.description}
                  onChange={(e) =>
                    updateService(idx, { description: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>

              <div>
                <label className={adminLabelClass}>
                  Deliverables (comma separated)
                </label>
                <input
                  type="text"
                  value={service.deliverables.join(", ")}
                  onChange={(e) =>
                    updateService(idx, {
                      deliverables: splitCommaList(e.target.value),
                    })
                  }
                  className={adminInputClass}
                />
              </div>
            </div>
          ))}
        </div>
      </form>

      {/* Site Info & Contact Config */}
      <form
        onSubmit={saveSiteDetails}
        className="rounded-2xl border border-white/10 bg-[#0b1017] p-6"
      >
        <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">
              Site Identity, Hero & Contact Details
            </h2>
            <p className="mt-1 text-xs text-[#949ba5]">
              Update hero copy, About Me text, WhatsApp number, email, and
              social URLs without touching code.
            </p>
          </div>
          <button
            type="submit"
            disabled={savingSiteInfo}
            className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1a88ff] disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {savingSiteInfo ? "Saving..." : "Save Site Info"}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={adminLabelClass}>Brand Mark</label>
            <input
              type="text"
              value={localSiteInfo.brandName}
              onChange={(e) =>
                setLocalSiteInfo({ ...localSiteInfo, brandName: e.target.value })
              }
              className={adminInputClass}
            />
          </div>
          <div>
            <label className={adminLabelClass}>Full Name / Hero Display</label>
            <input
              type="text"
              value={localSiteInfo.heroDisplayTitle}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  heroDisplayTitle: e.target.value,
                  fullName: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>

          <div>
            <label className={adminLabelClass}>Hero Top Badge</label>
            <input
              type="text"
              value={localSiteInfo.heroBadgeTop}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  heroBadgeTop: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>
          <div>
            <label className={adminLabelClass}>Role Title</label>
            <input
              type="text"
              value={localSiteInfo.roleTitle}
              onChange={(e) =>
                setLocalSiteInfo({ ...localSiteInfo, roleTitle: e.target.value })
              }
              className={adminInputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className={adminLabelClass}>
              Home SEO H1 Highlight Phrase
            </label>
            <input
              type="text"
              value={localSiteInfo.heroSeoHighlight}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  heroSeoHighlight: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className={adminLabelClass}>
              About Portrait Photo URL or Upload
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={localSiteInfo.heroImage}
                onChange={(e) =>
                  setLocalSiteInfo({
                    ...localSiteInfo,
                    heroImage: e.target.value,
                  })
                }
                placeholder="/images/profile-placeholder.svg or https://..."
                className={adminInputClass}
              />
              <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-4 py-2.5 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#007bff]/25">
                <Upload className="h-4 w-4" />
                {uploadingPortrait ? "Uploading..." : "Upload Portrait"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                  disabled={uploadingPortrait}
                  onChange={(e) =>
                    void handlePortraitUpload(e.target.files?.[0])
                  }
                />
              </label>
            </div>
            {localSiteInfo.heroImage && (
              <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-white/10 bg-[#05070a] p-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={localSiteInfo.heroImage}
                  alt={localSiteInfo.heroImageAlt || "Portrait preview"}
                  className="h-16 w-14 rounded-lg object-cover object-top"
                />
                <input
                  type="text"
                  value={localSiteInfo.heroImageAlt}
                  aria-label="Portrait SEO Alt Text"
                  onChange={(e) =>
                    setLocalSiteInfo({
                      ...localSiteInfo,
                      heroImageAlt: e.target.value,
                    })
                  }
                  placeholder="Portrait SEO Alt Text"
                  className={adminInputClass}
                />
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <label className={adminLabelClass}>About Section Heading</label>
            <input
              type="text"
              value={localSiteInfo.aboutHeading}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  aboutHeading: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className={adminLabelClass}>
              About Paragraphs (separate paragraphs with a blank line)
            </label>
            <textarea
              rows={5}
              value={localSiteInfo.aboutParagraphs.join("\n\n")}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  aboutParagraphs: e.target.value
                    .split(/\n{2,}/)
                    .map((p) => p.trim())
                    .filter(Boolean),
                })
              }
              className={adminInputClass}
            />
          </div>

          <div>
            <label className={adminLabelClass}>Contact Email</label>
            <input
              type="email"
              value={localSiteInfo.email}
              onChange={(e) =>
                setLocalSiteInfo({ ...localSiteInfo, email: e.target.value })
              }
              className={adminInputClass}
            />
          </div>
          <div>
            <label className={adminLabelClass}>
              WhatsApp Number (digits with country code)
            </label>
            <input
              type="text"
              value={localSiteInfo.whatsappNumber}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  whatsappNumber: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>

          <div>
            <label className={adminLabelClass}>WhatsApp Display Format</label>
            <input
              type="text"
              value={localSiteInfo.whatsappDisplay}
              onChange={(e) =>
                setLocalSiteInfo({
                  ...localSiteInfo,
                  whatsappDisplay: e.target.value,
                })
              }
              className={adminInputClass}
            />
          </div>
          <div>
            <label className={adminLabelClass}>Location</label>
            <input
              type="text"
              value={localSiteInfo.location}
              onChange={(e) =>
                setLocalSiteInfo({ ...localSiteInfo, location: e.target.value })
              }
              className={adminInputClass}
            />
          </div>

          <div className="md:col-span-2 space-y-3 pt-2">
            <p className={adminLabelClass}>Social Links</p>
            <div className="grid gap-3 md:grid-cols-2">
              {localSiteInfo.socialLinks.map((social, idx) => (
                <div
                  key={social.label}
                  className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#05070a] p-3"
                >
                  <input
                    type="text"
                    value={social.label}
                    aria-label="Social platform"
                    onChange={(e) => {
                      const nextLinks = [...localSiteInfo.socialLinks];
                      nextLinks[idx] = { ...social, label: e.target.value };
                      setLocalSiteInfo({
                        ...localSiteInfo,
                        socialLinks: nextLinks,
                      });
                    }}
                    className={adminInputClass}
                  />
                  <input
                    type="text"
                    value={social.href}
                    aria-label="Social URL"
                    onChange={(e) => {
                      const nextLinks = [...localSiteInfo.socialLinks];
                      nextLinks[idx] = { ...social, href: e.target.value };
                      setLocalSiteInfo({
                        ...localSiteInfo,
                        socialLinks: nextLinks,
                      });
                    }}
                    className={adminInputClass}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
