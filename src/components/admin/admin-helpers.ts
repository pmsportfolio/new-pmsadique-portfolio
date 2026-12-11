import type { CmsState } from "@/lib/cms-store";

export async function saveCmsPatch(
  patch: Partial<CmsState>,
): Promise<CmsState> {
  const response = await fetch("/api/admin/cms", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });

  const payload = (await response.json()) as {
    ok?: boolean;
    message?: string;
    data?: CmsState;
  };

  if (!response.ok || !payload.ok || !payload.data) {
    throw new Error(payload.message ?? "Failed to save changes.");
  }

  return payload.data;
}

export async function uploadAdminImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json()) as {
    ok?: boolean;
    message?: string;
    url?: string;
  };

  if (!response.ok || !payload.ok || !payload.url) {
    throw new Error(payload.message ?? "Image upload failed.");
  }

  return payload.url;
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function splitCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export const adminInputClass =
  "w-full rounded-xl border border-white/10 bg-[#05070a] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#007bff] focus:outline-none focus:ring-2 focus:ring-[#007bff]/20";

export const adminLabelClass =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#949ba5]";
