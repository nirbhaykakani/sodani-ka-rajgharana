import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentAuthUser } from "@/lib/auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Create account | Sodani Ka Rajgharana",
};

async function RegisterPageContent() {
  await connection();
  const user = await getCurrentAuthUser();
  if (user) redirect("/shop");

  return (
    <main className="auth-page">
      <AuthForm mode="register" />
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterPageContent />
    </Suspense>
  );
}
