import path from "node:path";
import { NextResponse } from "next/server";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getFirebaseStorage } from "@/lib/firebase";

const ALLOWED_TYPES = new Map<string, string>([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/webp", "webp"],
  ["image/svg+xml", "svg"],
]);
const MAX_INPUT_BYTES = 5 * 1024 * 1024;
const MAX_INLINE_FIRESTORE_BYTES = 550 * 1024;

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, message: "Please select an image file to upload." },
        { status: 400 },
      );
    }

    const ext = ALLOWED_TYPES.get(file.type);
    if (!ext) {
      return NextResponse.json(
        {
          ok: false,
          message: "Only PNG, JPG, WEBP, and SVG images are supported.",
        },
        { status: 400 },
      );
    }

    if (file.size > MAX_INPUT_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Image size must be 5 MB or smaller." },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const baseName =
      path
        .basename(file.name, path.extname(file.name))
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 40) || "upload";
    const fileName = `${Date.now()}-${baseName}.${ext}`;

    // Optional Firebase Storage (only attempted when explicitly enabled)
    const storage = getFirebaseStorage();
    if (storage) {
      try {
        const storageRef = ref(storage, `portfolio-uploads/${fileName}`);
        await uploadBytes(storageRef, new Uint8Array(buffer), {
          contentType: file.type,
          cacheControl: "public, max-age=31536000",
        });
        const downloadUrl = await getDownloadURL(storageRef);
        return NextResponse.json(
          { ok: true, url: downloadUrl, storage: "firebase" },
          { status: 200 },
        );
      } catch {
        // Fall through to inline Firestore-safe data URL
      }
    }

    if (buffer.byteLength > MAX_INLINE_FIRESTORE_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Compressed image is still over 550 KB for Cloud Firestore. Please use a smaller image or paste an external /images/... URL.",
        },
        { status: 413 },
      );
    }

    const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
    return NextResponse.json(
      { ok: true, url: dataUrl, storage: "inline" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Failed to process image upload." },
      { status: 400 },
    );
  }
}
