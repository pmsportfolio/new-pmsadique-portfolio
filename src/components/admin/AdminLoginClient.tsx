"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, Phone, ShieldCheck } from "lucide-react";

interface AdminLoginClientProps {
  isConfigured: boolean;
}

export function AdminLoginClient({ isConfigured }: AdminLoginClientProps) {
  const router = useRouter();
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!contact.trim() || !password) {
      setError("Please enter both your admin contact number and password.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: contact.trim(),
          password,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.message ?? "Invalid contact number or password.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to verify credentials right now. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05070a] px-4 py-12">
      {/* Subtle obsidian + electric blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,123,255,0.14),transparent_55%)]"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#949ba5] transition-colors hover:text-[#38bdf8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Site
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/25 bg-[#0b1017] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#38bdf8]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected
          </span>
        </div>

        <section className="rounded-2xl border border-white/10 bg-[#0b1017]/95 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
              PMSADIQUE.IN CMS
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
              Admin Sign In
            </h1>
            <p className="mt-1.5 text-sm text-[#949ba5]">
              Manage portfolio works, SEO blog articles, services, and inquiries.
            </p>
          </div>

          {!isConfigured && (
            <div className="mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              Admin credentials are not configured on the server yet. Set{" "}
              <code className="text-amber-100">ADMIN_CONTACT</code> and{" "}
              <code className="text-amber-100">ADMIN_PASSWORD</code> in{" "}
              <code className="text-amber-100">.env.local</code> locally or in{" "}
              <strong className="font-semibold text-amber-100">
                Vercel Project Settings → Environment Variables
              </strong>{" "}
              and redeploy.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-200"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-contact"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#949ba5]"
              >
                Contact Number
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#949ba5]" />
                <input
                  id="admin-contact"
                  name="contact"
                  type="tel"
                  autoComplete="username"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Enter registered contact number"
                  className="w-full rounded-xl border border-white/10 bg-[#05070a] py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:border-[#007bff] focus:outline-none focus:ring-2 focus:ring-[#007bff]/25"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-[#949ba5]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#949ba5]" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-white/10 bg-[#05070a] py-3 pl-10 pr-11 text-sm text-white placeholder:text-zinc-600 focus:border-[#007bff] focus:outline-none focus:ring-2 focus:ring-[#007bff]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#949ba5] transition-colors hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !isConfigured}
              className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[#007bff] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,123,255,0.3)] transition-all hover:bg-[#1a88ff] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Signing In..." : "Access Admin Dashboard"}
            </button>
          </form>

          <p className="mt-6 border-t border-white/10 pt-4 text-center text-[11px] text-[#949ba5]">
            Authenticated via HTTP-only signed session cookie. Search indexing
            is disabled on all admin routes.
          </p>
        </section>
      </div>
    </main>
  );
}
