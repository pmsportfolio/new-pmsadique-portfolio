import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

interface LoginPayload {
  contact?: string;
  password?: string;
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Admin credentials are not configured on the server. Set ADMIN_CONTACT and ADMIN_PASSWORD in .env.local or Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as LoginPayload;
    const contact = body.contact?.trim() ?? "";
    const password = body.password ?? "";

    if (!contact || !password) {
      return NextResponse.json(
        { ok: false, message: "Contact number and password are required." },
        { status: 400 }
      );
    }

    if (!verifyAdminCredentials(contact, password)) {
      return NextResponse.json(
        { ok: false, message: "Invalid contact number or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(contact);
    if (!token) {
      return NextResponse.json(
        { ok: false, message: "Unable to create session token." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({ ok: true }, { status: 200 });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed login request." },
      { status: 400 }
    );
  }
}
