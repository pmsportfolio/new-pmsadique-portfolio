import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { seedCmsToFirestore } from "@/lib/cms-store";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const result = await seedCmsToFirestore();
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: result.message },
      { status: 400 },
    );
  }

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/blog");
  revalidatePath("/contact");
  revalidatePath("/sitemap.xml");

  return NextResponse.json(result, { status: 200 });
}
