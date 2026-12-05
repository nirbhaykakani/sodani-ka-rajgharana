import bcrypt from "bcrypt";
import { assertJwtConfigured, createAuthResponse, type AuthUser } from "@/lib/auth";
import { loginSchema } from "@/lib/auth-validation";
import { getDatabasePool } from "@/lib/db";

type UserWithPassword = AuthUser & { password_hash: string };

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request is required." }, { status: 400 });
  }

  const { error, value } = loginSchema.validate(body, { abortEarly: true });
  if (error) {
    return Response.json({ error: "Enter a valid email and password." }, {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  try {
    assertJwtConfigured();
    const { rows } = await getDatabasePool().query<UserWithPassword>(
      `SELECT id::text, name, email, password_hash, role
       FROM users
       WHERE email = $1
       LIMIT 1`,
      [value.email],
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(value.password, user.password_hash))) {
      return Response.json({ error: "Email or password is incorrect." }, {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      });
    }

    return createAuthResponse({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Failed to sign in a user", error);
    return Response.json({ error: "Sign in is temporarily unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
