import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  adminCookieName,
  adminSessionDurationSeconds,
  createAdminSessionToken,
  hasAdminSession,
} from "@/lib/admin-session";

function passwordsMatch(supplied: string, expected: string) {
  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);
  return suppliedBuffer.length === expectedBuffer.length
    && timingSafeEqual(suppliedBuffer, expectedBuffer);
}

export async function GET(request: Request) {
  try {
    return Response.json({ authenticated: hasAdminSession(request) });
  } catch (error) {
    console.error("Failed to check the owner session", error);
    return Response.json({ error: "Owner access is not configured." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedPassword || expectedPassword.length < 12) {
    return Response.json({ error: "Owner sign-in is not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "A password is required." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !("password" in body) || typeof body.password !== "string") {
    return Response.json({ error: "A password is required." }, { status: 400 });
  }
  if (!passwordsMatch(body.password, expectedPassword)) {
    return Response.json({ error: "Password is incorrect." }, { status: 401 });
  }

  try {
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(adminCookieName, createAdminSessionToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: adminSessionDurationSeconds,
    });
    return response;
  } catch (error) {
    console.error("Failed to create the owner session", error);
    return Response.json({ error: "Owner access is not configured." }, { status: 503 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(adminCookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
