import { NextResponse } from "next/server";
import { appendContactMessage } from "@/lib/cms-store";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "General Inquiry";
    const message = body.message?.trim() ?? "";

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      errors.message =
        "Please share a few details about your project (at least 10 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Validation failed.", errors },
        { status: 400 }
      );
    }

    const saved = await appendContactMessage({ name, email, service, message });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you for reaching out. Your inquiry has been received and Muhammed Sadique will respond shortly.",
        submission: {
          id: saved.id,
          name: saved.name,
          email: saved.email,
          service: saved.service,
          receivedAt: saved.createdAt,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process your request right now." },
      { status: 400 }
    );
  }
}
