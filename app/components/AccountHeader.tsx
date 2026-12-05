"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthUser } from "@/lib/auth";
import hindi from "@/messages/hi.json";

type AccountHeaderProps = {
  user: Pick<AuthUser, "name" | "email" | "role"> | null;
  language: "en" | "hi";
};

export default function AccountHeader({ user, language }: AccountHeaderProps) {
  const router = useRouter();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLogoutError("");
    setLoggingOut(true);
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error("User logout failed");
      router.replace("/shop");
      router.refresh();
    } catch {
      setLogoutError("Could not sign out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <div className="account-header">
      {user && (
        <div className="account-identity">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
          <span className="account-role">
            {language === "hi" ? hindi.account.roles[user.role] : user.role}
          </span>
        </div>
      )}
      <nav
        className="account-actions"
        aria-label={language === "hi" ? hindi.accessibility.accountNavigation : "Account navigation"}
      >
        {user ? (
          <>
            <Link href="/shop">{language === "hi" ? hindi.account.shop : "Shop"}</Link>
            {user.role === "ADMIN" && (
              <Link href="/shop#manage-products">
                {language === "hi" ? hindi.account.manageProducts : "Manage products"}
              </Link>
            )}
            <button type="button" disabled={loggingOut} onClick={handleLogout}>
              {language === "hi"
                ? loggingOut ? hindi.account.loggingOut : hindi.account.logout
                : loggingOut ? "Signing out…" : "Log out"}
            </button>
          </>
        ) : (
          <>
            <Link href="/login">{language === "hi" ? hindi.auth.login.title : "Log in"}</Link>
            <Link href="/register">{language === "hi" ? hindi.auth.register.title : "Create account"}</Link>
          </>
        )}
      </nav>
      {logoutError && (
        <p className="account-error" role="alert">
          {language === "hi" ? hindi.account.logoutError : logoutError}
        </p>
      )}
    </div>
  );
}
