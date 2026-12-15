import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getCmsState, saveCmsState, type CmsState } from "@/lib/cms-store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const state = await getCmsState();
  return NextResponse.json({ ok: true, data: state }, { status: 200 });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const incoming = (await request.json()) as Partial<CmsState>;
    const current = await getCmsState();

    const updated = await saveCmsState({
      siteInfo: incoming.siteInfo ?? current.siteInfo,
      aboutSection: incoming.aboutSection ?? current.aboutSection,
      boards: Array.isArray(incoming.boards) ? incoming.boards : current.boards,
      blogPosts: Array.isArray(incoming.blogPosts)
        ? incoming.blogPosts
        : current.blogPosts,
      services: Array.isArray(incoming.services)
        ? incoming.services
        : current.services,
      agencyExperience: Array.isArray(incoming.agencyExperience)
        ? incoming.agencyExperience
        : current.agencyExperience,
      skillsAndTools: Array.isArray(incoming.skillsAndTools)
        ? incoming.skillsAndTools
        : current.skillsAndTools,
      messages: Array.isArray(incoming.messages)
        ? incoming.messages
        : current.messages,
      updatedAt: new Date().toISOString(),
    });

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath("/blog");
    revalidatePath("/contact");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, data: updated }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid CMS payload." },
      { status: 400 }
    );
  }
}
