import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "odispatch_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export function isHttpsRequest(request: NextRequest): boolean {
  const forwarded = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) return forwarded === "https";
  return request.nextUrl.protocol === "https:";
}

type SessionPayload = {
  u: string;
  exp: number;
};

function getAuthEnv(): {
  username: string;
  password: string;
  secret: string;
} | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!password || !secret) return null;

  const username = process.env.ADMIN_USERNAME?.trim() || "admin";
  return { username, password, secret };
}

export function isAdminAuthConfigured(): boolean {
  return getAuthEnv() !== null;
}

function sha256Equal(a: string, b: string): boolean {
  const digestA = createHash("sha256").update(a, "utf8").digest();
  const digestB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(digestA, digestB);
}

export function verifyAdminCredentials(
  usernameInput: string,
  passwordInput: string
): { valid: boolean; username?: string } {
  const cfg = getAuthEnv();
  if (!cfg) return { valid: false };

  const userOk = sha256Equal(
    usernameInput.trim().toLowerCase(),
    cfg.username.trim().toLowerCase()
  );
  const passOk = sha256Equal(passwordInput, cfg.password);

  if (!userOk || !passOk) return { valid: false };
  return { valid: true, username: cfg.username };
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createAdminSessionToken(username: string): string | null {
  const cfg = getAuthEnv();
  if (!cfg) return null;

  const payload: SessionPayload = {
    u: username,
    exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(encoded, cfg.secret);
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): {
  authenticated: boolean;
  username?: string;
} {
  if (!token) return { authenticated: false };
  const cfg = getAuthEnv();
  if (!cfg) return { authenticated: false };

  const parts = token.split(".");
  if (parts.length !== 2) return { authenticated: false };

  const [encoded, sig] = parts;
  if (!encoded || !sig) return { authenticated: false };

  const expectedSig = signPayload(encoded, cfg.secret);
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return { authenticated: false };
  if (!timingSafeEqual(sigBuf, expectedBuf)) return { authenticated: false };

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;

    if (
      typeof decoded.u !== "string" ||
      typeof decoded.exp !== "number" ||
      decoded.exp <= Math.floor(Date.now() / 1000)
    ) {
      return { authenticated: false };
    }

    return { authenticated: true, username: decoded.u };
  } catch {
    return { authenticated: false };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  username?: string;
}> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(raw);
}
