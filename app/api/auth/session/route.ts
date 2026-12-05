import { NextResponse } from "next/server";
import { authCookieName, getAuthenticatedUser } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser(request);
    const response = NextResponse.json({ user }, { headers: { "Cache-Control": "no-store" } });
    if (!user) response.cookies.delete(authCookieName);
    return response;
  } catch (error) {
    console.error("Failed to check the user session", error);
    return Response.json({ error: "The user session is unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}

export async function DELETE() {
  const response = NextResponse.json(
    { user: null },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.delete(authCookieName);
  return response;
}
