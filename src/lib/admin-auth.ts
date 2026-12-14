import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "pms_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
  contact: string;
  exp: number;
}

const DEFAULT_ADMIN_CONTACT = "9744905093";

function getExpectedContact(): string {
  return process.env.ADMIN_CONTACT?.trim() || DEFAULT_ADMIN_CONTACT;
}

function getExpectedPassword(): string | null {
  return process.env.ADMIN_PASSWORD?.trim() || null;
}

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 16) {
    return secret;
  }
  const password = getExpectedPassword();
  if (password) {
    return crypto.createHash("sha256").update(`pms-fallback:${password}`).digest("hex");
  }
  return null;
}

function normalizeContact(value: string): string {
  const digits = value.replace(/[^\d]/g, "");
  return digits.length >= 10 ? digits.slice(-10) : value.trim().toLowerCase();
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function isAdminConfigured(): boolean {
  return Boolean(getExpectedContact() && getExpectedPassword());
}

export function verifyAdminCredentials(
  contactInput: string,
  passwordInput: string
): boolean {
  const expectedContact = getExpectedContact();
  const expectedPassword = getExpectedPassword();
  if (!expectedContact || !expectedPassword) {
    return false;
  }

  const contactMatches =
    safeEqualString(contactInput.trim(), expectedContact) ||
    safeEqualString(
      normalizeContact(contactInput),
      normalizeContact(expectedContact)
    );
  const passwordMatches = safeEqualString(passwordInput, expectedPassword);

  return contactMatches && passwordMatches;
}

export function createSessionToken(contact: string): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const payload: SessionPayload = {
    contact: normalizeContact(contact),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return false;

  const encodedPayload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!encodedPayload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");

  if (!safeEqualString(providedSig, expectedSig)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return Boolean(parsed.contact);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
