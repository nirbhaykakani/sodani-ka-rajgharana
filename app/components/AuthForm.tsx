"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import hindi from "@/messages/hi.json";

type AuthFormProps = {
  mode: "login" | "register";
};

const englishCopy = {
  login: {
    eyebrow: "Welcome back",
    title: "Sign in",
    description: "Sign in to continue to Sodani Ka Rajgharana.",
    email: "Email address",
    password: "Password",
    submit: "Sign in",
    submitting: "Signing in…",
    switchPrompt: "New to Sodani Ka Rajgharana?",
    switchLink: "Create an account",
  },
  register: {
    eyebrow: "Join our community",
    title: "Create your account",
    description: "Create an account to enjoy a more personal shopping experience.",
    name: "Full name",
    email: "Email address",
    password: "Password",
    passwordHint: "Use at least 8 characters.",
    submit: "Create account",
    submitting: "Creating account…",
    switchPrompt: "Already have an account?",
    switchLink: "Sign in",
  },
} as const;

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isRegister = mode === "register";
  const authCopy = language === "hi" ? hindi.auth[mode] : englishCopy[mode];
  const copy = {
    brand: language === "hi" ? hindi.auth.brand : "Sodani Ka Rajgharana",
    eyebrow: authCopy.eyebrow,
    title: authCopy.title,
    description: authCopy.description,
    name: language === "hi" ? hindi.auth.register.name : englishCopy.register.name,
    email: authCopy.email,
    password: authCopy.password,
    passwordHint: language === "hi"
      ? hindi.auth.register.passwordHint
      : englishCopy.register.passwordHint,
    submit: authCopy.submit,
    submitting: authCopy.submitting,
    switchPrompt: authCopy.switchPrompt,
    switchLink: authCopy.switchLink,
  };

  useEffect(() => {
    const saved = window.localStorage.getItem("rajgharana-language");
    if (saved === "hi" || saved === "en") {
      queueMicrotask(() => setLanguage(saved));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("rajgharana-language", language);
  }, [language]);

  function getErrorMessage(message?: string) {
    if (language === "en") {
      return message ?? "Please check your details and try again.";
    }

    const errors = hindi.auth.errors;
    switch (message) {
      case "A valid JSON request is required.":
        return errors.invalidRequest;
      case "Enter a valid email and password.":
        return errors.invalidCredentials;
      case "Email or password is incorrect.":
        return errors.incorrectLogin;
      case "Sign in is temporarily unavailable.":
        return errors.loginUnavailable;
      case "An account with this email already exists.":
        return errors.emailAlreadyExists;
      case "Registration is temporarily unavailable.":
        return errors.registrationUnavailable;
      default:
        return isRegister ? errors.invalidRegistration : errors.checkDetails;
    }
  }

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
        setError(getErrorMessage(result.error));
        return;
      }
      if (!result.user) throw new Error("The sign-in response is incomplete");
      router.replace("/shop");
    } catch {
      setError(language === "hi" ? hindi.auth.errors.connection : "We could not connect. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function changeLanguage(nextLanguage: "en" | "hi") {
    setLanguage(nextLanguage);
    window.localStorage.setItem("rajgharana-language", nextLanguage);
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <div
        className="language-switch auth-language-switch"
        aria-label={language === "hi" ? hindi.accessibility.chooseLanguage : "Choose language"}
      >
        <button
          type="button"
          className={language === "en" ? "active" : ""}
          onClick={() => changeLanguage("en")}
          aria-pressed={language === "en"}
        >
          EN
        </button>
        <button
          type="button"
          className={language === "hi" ? "active" : ""}
          onClick={() => changeLanguage("hi")}
          aria-pressed={language === "hi"}
        >
          हिं
        </button>
      </div>
      <Link className="auth-brand" href="/">{copy.brand}</Link>
      <p className="auth-eyebrow">{copy.eyebrow}</p>
      <h1 id="auth-title">{copy.title}</h1>
      <p className="auth-description">{copy.description}</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <label>
            {copy.name}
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
          {copy.email}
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
          {copy.password}
          <input
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={8}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
          {isRegister && <span className="auth-hint">{copy.passwordHint}</span>}
        </label>

        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="auth-submit" disabled={submitting} type="submit">
          {submitting ? copy.submitting : copy.submit}
        </button>
      </form>

      <p className="auth-switch">
        {copy.switchPrompt}{" "}
        <Link href={isRegister ? "/login" : "/register"}>{copy.switchLink}</Link>
      </p>
    </section>
  );
}
