import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

export const adminCookieName = "rajgharana-admin";
export const adminSessionDurationSeconds = 8 * 60 * 60;

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters");
  }
  return secret;
}

export function createAdminSessionToken() {
  const payload = Buffer.from(
    JSON.stringify({ expiresAt: Date.now() + adminSessionDurationSeconds * 1000 }),
  ).toString("base64url");
  const signature = createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function hasAdminSession(request: Request) {
  const cookie = request.headers.get("cookie");
  const token = cookie
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${adminCookieName}=`))
    ?.slice(adminCookieName.length + 1);
  if (!token) return false;

  const [payload, signature, ...rest] = token.split(".");
  if (!payload || !signature || rest.length || !/^[A-Za-z0-9_-]{43}$/.test(signature)) {
    return false;
  }

  const expectedSignature = createHmac("sha256", getSessionSecret()).update(payload).digest();
  const suppliedSignature = Buffer.from(signature, "base64url");
  if (
    suppliedSignature.length !== expectedSignature.length
    || !timingSafeEqual(suppliedSignature, expectedSignature)
  ) {
    return false;
  }

  try {
    const session: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return !!session
      && typeof session === "object"
      && "expiresAt" in session
      && typeof session.expiresAt === "number"
      && session.expiresAt > Date.now();
  } catch {
    return false;
  }
}
