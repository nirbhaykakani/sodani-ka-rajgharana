"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isRegister ? { name, email, password } : { email, password }),
        cache: "no-store",
      });
      const result = await response.json() as {
        error?: string;
        user?: { role: "USER" | "ADMIN" };
      };
      if (!response.ok) {
        setError(result.error ?? "Please check your details and try again.");
        return;
      }
      if (!result.user) throw new Error("The sign-in response is incomplete");
      router.replace("/shop");
    } catch {
      setError("We could not connect. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <Link className="auth-brand" href="/">Sodani Ka Rajgharana</Link>
      <p className="auth-eyebrow">{isRegister ? "Join our community" : "Welcome back"}</p>
      <h1 id="auth-title">{isRegister ? "Create your account" : "Sign in"}</h1>
      <p className="auth-description">
        {isRegister
          ? "Create an account to enjoy a more personal shopping experience."
          : "Sign in to continue to Sodani Ka Rajgharana."}
      </p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <label>
            Full name
            <input
              autoComplete="name"
              maxLength={100}
              minLength={2}
              name="name"
              onChange={(event) => setName(event.target.value)}
              required
              value={name}
            />
          </label>
        )}
        <label>
          Email address
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
        </label>
        <label>
          Password
          <input
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={8}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
          {isRegister && <span className="auth-hint">Use at least 8 characters.</span>}
        </label>

        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="auth-submit" disabled={submitting} type="submit">
          {submitting
            ? (isRegister ? "Creating account…" : "Signing in…")
            : (isRegister ? "Create account" : "Sign in")}
        </button>
      </form>

      <p className="auth-switch">
        {isRegister ? "Already have an account?" : "New to Sodani Ka Rajgharana?"}{" "}
        <Link href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </section>
  );
}
