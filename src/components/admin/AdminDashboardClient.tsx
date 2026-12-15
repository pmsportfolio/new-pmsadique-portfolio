"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  UploadCloud,
  UserSquare2,
  X,
} from "lucide-react";
import type { CmsState } from "@/lib/cms-store";
import { AboutSectionManagerPanel } from "./AboutSectionManagerPanel";
import { PortfolioManagerPanel } from "./PortfolioManagerPanel";
import { BlogSeoManagerPanel } from "./BlogSeoManagerPanel";
import { ServicesSiteManagerPanel } from "./ServicesSiteManagerPanel";
import { AgenciesSkillsManagerPanel } from "./AgenciesSkillsManagerPanel";
import { InboxManagerPanel } from "./InboxManagerPanel";

interface AdminDashboardClientProps {
  initialData: CmsState;
  firebaseConfigured?: boolean;
}

type AdminTab =
  | "overview"
  | "about"
  | "portfolio"
  | "blog"
  | "services"
  | "experience"
  | "inbox";

export function AdminDashboardClient({
  initialData,
  firebaseConfigured = false,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [cms, setCms] = useState<CmsState>(initialData);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const totalWorks = cms.boards.reduce(
    (sum, board) => sum + board.items.length,
    0,
  );
  const publishedPosts = cms.blogPosts.filter(
    (post) => post.status === "published",
  ).length;
  const draftPosts = cms.blogPosts.length - publishedPosts;
  const unreadMessages = cms.messages.filter(
    (msg) => msg.status === "unread",
  ).length;

  function notify(type: "success" | "error", text: string) {
    setNotice({ type, text });
    window.setTimeout(() => {
      setNotice((current) => (current?.text === text ? null : current));
    }, 4500);
  }

  async function handleLogout() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      setSigningOut(false);
      notify("error", "Failed to sign out.");
    }
  }

  async function handleSeedFirestore() {
    setSeeding(true);
    try {
      const response = await fetch("/api/admin/seed", { method: "POST" });
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        data?: CmsState;
      };
      if (!response.ok || !payload.ok) {
        notify(
          "error",
          payload.message ?? "Unable to seed Firestore right now.",
        );
        return;
      }
      if (payload.data) {
        setCms(payload.data);
      }
      notify(
        "success",
        payload.message ?? "Default data seeded to Cloud Firestore.",
      );
      router.refresh();
    } catch {
      notify("error", "Failed to connect to /api/admin/seed.");
    } finally {
      setSeeding(false);
    }
  }

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "about",
      label: "About Section",
      icon: UserSquare2,
      badge: cms.aboutSection.pillars.length,
    },
    {
      id: "portfolio",
      label: "Portfolio Works",
      icon: FolderKanban,
      badge: totalWorks,
    },
    {
      id: "blog",
      label: "Blog & SEO",
      icon: FileText,
      badge: publishedPosts,
    },
    {
      id: "services",
      label: "Services & Site Info",
      icon: Settings,
      badge: cms.services.length,
    },
    {
      id: "experience",
      label: "Agencies & Skills",
      icon: Building2,
      badge: cms.agencyExperience.length + cms.skillsAndTools.length,
    },
    {
      id: "inbox",
      label: "Contact Inbox",
      icon: Inbox,
      badge: unreadMessages > 0 ? unreadMessages : undefined,
    },
  ];

  function selectTab(tab: AdminTab) {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#05070a] text-white lg:flex">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0b1017]/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-bold tracking-tight text-white">
            {cms.siteInfo.brandName}
          </span>
          <span className="rounded-full border border-[#38bdf8]/30 bg-[#007bff]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8]">
            Admin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle admin sidebar"
          className="rounded-lg border border-white/10 p-2 text-[#949ba5] hover:text-white"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"
        } w-72 shrink-0 flex-col border-r border-white/10 bg-[#0b1017] p-5 lg:sticky lg:top-0 lg:flex lg:h-screen`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
              {cms.siteInfo.domain}
            </p>
            <h1 className="mt-1 text-lg font-bold tracking-tight text-white">
              Admin Console
            </h1>
          </div>
          {mobileMenuOpen && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg border border-white/10 p-1.5 text-[#949ba5] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav aria-label="Admin sections" className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#007bff] text-white shadow-[0_6px_20px_rgba(0,123,255,0.3)]"
                    : "text-[#949ba5] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {typeof item.badge === "number" && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "border border-white/10 bg-[#05070a] text-[#38bdf8]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#05070a] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#38bdf8]/40 hover:text-white"
          >
            <span>View Live Portfolio</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#38bdf8]" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-200 transition-colors hover:bg-red-500/20 disabled:opacity-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            {signingOut ? "Signing Out..." : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Top Toast Notice */}
          {notice && (
            <div
              role="status"
              className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                notice.type === "success"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                  : "border-red-500/30 bg-red-500/10 text-red-200"
              }`}
            >
              {notice.text}
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#0b1017] p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#38bdf8]">
                      Welcome Back
                    </p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                      {cms.siteInfo.fullName} — Portfolio Control Center
                    </h2>
                    <p className="mt-1 text-xs text-[#949ba5]">
                      Changes saved here update{" "}
                      <code className="text-zinc-300">/</code>,{" "}
                      <code className="text-zinc-300">/services</code>,{" "}
                      <code className="text-zinc-300">/blog</code>,{" "}
                      <code className="text-zinc-300">/contact</code>, and{" "}
                      <code className="text-zinc-300">/sitemap.xml</code>{" "}
                      immediately.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                        firebaseConfigured
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-amber-500/30 bg-amber-500/10 text-amber-200"
                      }`}
                    >
                      <Database className="h-3.5 w-3.5" />
                      {firebaseConfigured
                        ? "Cloud Firestore Connected"
                        : "Fallback Mode (Add Firebase Keys)"}
                    </span>

                    <button
                      type="button"
                      onClick={handleSeedFirestore}
                      disabled={seeding}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-4 py-2 text-xs font-semibold text-[#38bdf8] transition-colors hover:bg-[#007bff]/25 disabled:opacity-50"
                    >
                      <UploadCloud className="h-4 w-4" />
                      {seeding
                        ? "Seeding Firestore..."
                        : "Seed Default Data to Firestore"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Stat Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => selectTab("portfolio")}
                  className="rounded-2xl border border-white/10 bg-[#0b1017] p-5 text-left transition-colors hover:border-[#38bdf8]/40"
                >
                  <div className="flex items-center justify-between text-[#38bdf8]">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Portfolio Works
                    </span>
                    <FolderKanban className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-3xl font-bold text-white">
                    {totalWorks}
                  </p>
                  <p className="mt-1 text-xs text-[#949ba5]">
                    Across {cms.boards.length} category boards
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("blog")}
                  className="rounded-2xl border border-white/10 bg-[#0b1017] p-5 text-left transition-colors hover:border-[#38bdf8]/40"
                >
                  <div className="flex items-center justify-between text-[#38bdf8]">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Blog Posts
                    </span>
                    <FileText className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-3xl font-bold text-white">
                    {publishedPosts}
                  </p>
                  <p className="mt-1 text-xs text-[#949ba5]">
                    Published ({draftPosts} drafts)
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("services")}
                  className="rounded-2xl border border-white/10 bg-[#0b1017] p-5 text-left transition-colors hover:border-[#38bdf8]/40"
                >
                  <div className="flex items-center justify-between text-[#38bdf8]">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Services
                    </span>
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-3xl font-bold text-white">
                    {cms.services.length}
                  </p>
                  <p className="mt-1 text-xs text-[#949ba5]">
                    Live on Home & /services
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => selectTab("inbox")}
                  className="rounded-2xl border border-white/10 bg-[#0b1017] p-5 text-left transition-colors hover:border-[#38bdf8]/40"
                >
                  <div className="flex items-center justify-between text-[#38bdf8]">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Unread Inquiries
                    </span>
                    <Inbox className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-3xl font-bold text-white">
                    {unreadMessages}
                  </p>
                  <p className="mt-1 text-xs text-[#949ba5]">
                    {cms.messages.length} total submissions
                  </p>
                </button>
              </div>

              {/* Quick Actions */}
              <div className="rounded-2xl border border-white/10 bg-[#0b1017] p-6">
                <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                  Quick Actions
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => selectTab("portfolio")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1a88ff]"
                  >
                    <Plus className="h-4 w-4" />
                    Manage Portfolio Works
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab("blog")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#007bff]/15 px-4 py-2.5 text-xs font-semibold text-[#38bdf8] hover:bg-[#007bff]/25"
                  >
                    <FileText className="h-4 w-4" />
                    Write SEO Blog Post
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab("about")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white"
                  >
                    <UserSquare2 className="h-4 w-4" />
                    Edit About Section
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab("services")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white"
                  >
                    <Settings className="h-4 w-4" />
                    Update Services & Info
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab("experience")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white"
                  >
                    <Building2 className="h-4 w-4" />
                    Edit Agencies & Skills
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab("inbox")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:text-white"
                  >
                    <Inbox className="h-4 w-4" />
                    Check Contact Inbox ({unreadMessages} unread)
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <AboutSectionManagerPanel
              aboutSection={cms.aboutSection}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}

          {activeTab === "portfolio" && (
            <PortfolioManagerPanel
              boards={cms.boards}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}

          {activeTab === "blog" && (
            <BlogSeoManagerPanel
              posts={cms.blogPosts}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}

          {activeTab === "services" && (
            <ServicesSiteManagerPanel
              services={cms.services}
              siteInfo={cms.siteInfo}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}

          {activeTab === "experience" && (
            <AgenciesSkillsManagerPanel
              agencies={cms.agencyExperience}
              skills={cms.skillsAndTools}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}

          {activeTab === "inbox" && (
            <InboxManagerPanel
              messages={cms.messages}
              onStateSaved={setCms}
              onNotify={notify}
            />
          )}
        </div>
      </main>
    </div>
  );
}
