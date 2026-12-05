import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getCurrentAuthUser } from "@/lib/auth";

export const instant = false;

async function HomePageContent() {
  await connection();
  const user = await getCurrentAuthUser();
  if (!user) return redirect("/login");
  return redirect("/shop");
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomePageContent />
    </Suspense>
  );
}
