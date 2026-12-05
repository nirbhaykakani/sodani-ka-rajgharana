"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AuthUser } from "@/lib/auth";

type AccountHeaderProps = {
  user: Pick<AuthUser, "name" | "email" | "role">;
};

export default function AccountHeader({ user }: AccountHeaderProps) {
  const router = useRouter();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLogoutError("");
    setLoggingOut(true);
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error("User logout failed");
      router.replace("/login");
      router.refresh();
    } catch {
      setLogoutError("Could not sign out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <div className="account-header">
      <div className="account-identity">
        <strong>{user.name}</strong>
        <span>{user.email}</span>
        <span className="account-role">{user.role}</span>
      </div>
      <nav className="account-actions" aria-label="Account navigation">
        <Link href="/shop">Shop</Link>
        {user.role === "ADMIN" && <Link href="/shop#manage-products">Manage products</Link>}
        <button type="button" disabled={loggingOut} onClick={handleLogout}>
          {loggingOut ? "Signing out…" : "Log out"}
        </button>
      </nav>
      {logoutError && <p className="account-error" role="alert">{logoutError}</p>}
    </div>
  );
}
