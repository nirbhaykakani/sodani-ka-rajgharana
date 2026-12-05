import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentAuthUser } from "@/lib/auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Sign in | Sodani Ka Rajgharana",
};

async function LoginPageContent() {
  await connection();
  const user = await getCurrentAuthUser();
  if (user) redirect("/shop");

  return (
    <main className="auth-page">
      <AuthForm mode="login" />
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageContent />
    </Suspense>
  );
}
