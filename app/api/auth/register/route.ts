import { randomUUID } from "node:crypto";
import bcrypt from "bcrypt";
import { createAuthResponse, assertJwtConfigured, type AuthUser } from "@/lib/auth";
import { registerSchema } from "@/lib/auth-validation";
import { getDatabasePool } from "@/lib/db";

function isUniqueViolation(error: unknown) {
  return !!error
    && typeof error === "object"
    && "code" in error
    && error.code === "23505";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "A valid JSON request is required." }, { status: 400 });
  }

  const { error, value } = registerSchema.validate(body, { abortEarly: true });
  if (error) {
    return Response.json({ error: error.details[0]?.message ?? "Registration details are invalid." }, {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  try {
    assertJwtConfigured();
    const passwordHash = await bcrypt.hash(value.password, 12);
    const { rows } = await getDatabasePool().query<AuthUser>(
      `INSERT INTO users (id, name, email, password_hash, role)
       VALUES ($1, $2, $3, $4, 'USER')
       RETURNING id::text, name, email, role`,
      [randomUUID(), value.name, value.email, passwordHash],
    );
    return createAuthResponse(rows[0], 201);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return Response.json({ error: "An account with this email already exists." }, {
        status: 409,
        headers: { "Cache-Control": "no-store" },
      });
    }
    console.error("Failed to register a user", error);
    return Response.json({ error: "Registration is temporarily unavailable." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
