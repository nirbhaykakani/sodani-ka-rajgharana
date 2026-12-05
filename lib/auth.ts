import "server-only";

import { JsonWebTokenError, sign, verify } from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDatabasePool } from "@/lib/db";

export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export const authCookieName = "rajgharana-user";
export const authSessionDurationSeconds = 7 * 24 * 60 * 60;
const authTokenIssuer = "sodani-ka-rajgharana";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters");
  }
  return secret;
}

export function assertJwtConfigured() {
  getJwtSecret();
}

export function createAuthResponse(user: AuthUser, status = 200) {
  const token = sign(
    { role: user.role },
    getJwtSecret(),
    {
      algorithm: "HS256",
      expiresIn: "7d",
      issuer: authTokenIssuer,
      subject: user.id,
    },
  );
  const response = NextResponse.json(
    { user },
    { status, headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(authCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: authSessionDurationSeconds,
  });
  return response;
}

function getTokenFromRequest(request: Request) {
  return request.headers.get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${authCookieName}=`))
    ?.slice(authCookieName.length + 1);
}

function getAuthTokenUser(token: string | undefined): Pick<AuthUser, "id" | "role"> | null {
  if (!token) return null;

  let payload: string | import("jsonwebtoken").JwtPayload;
  try {
    payload = verify(token, getJwtSecret(), {
      algorithms: ["HS256"],
      issuer: authTokenIssuer,
    });
  } catch (error) {
    if (error instanceof JsonWebTokenError) return null;
    throw error;
  }

  if (typeof payload === "string" || typeof payload.sub !== "string") return null;
  if (payload.role !== "USER" && payload.role !== "ADMIN") return null;
  return { id: payload.sub, role: payload.role };
}

async function getUserForToken(token: string | undefined): Promise<AuthUser | null> {
  const tokenUser = getAuthTokenUser(token);
  if (!tokenUser) return null;

  const { rows } = await getDatabasePool().query<AuthUser>(
    `SELECT id::text, name, email, role
     FROM users
     WHERE id = $1
     LIMIT 1`,
    [tokenUser.id],
  );
  return rows[0] ?? null;
}

export async function getAuthenticatedUser(request: Request) {
  return getUserForToken(getTokenFromRequest(request));
}

export async function getCurrentAuthUser() {
  const cookieStore = await cookies();
  return getUserForToken(cookieStore.get(authCookieName)?.value);
}

export async function requireAdmin(request: Request) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return Response.json({ error: "Sign in is required." }, {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      });
    }
    if (user.role !== "ADMIN") {
      return Response.json({ error: "Administrator access is required." }, {
        status: 403,
        headers: { "Cache-Control": "no-store" },
      });
    }
    return null;
  } catch (error) {
    console.error("Failed to verify administrator access", error);
    return Response.json({ error: "Administrator access is unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
