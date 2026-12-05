import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Storefront from "@/app/components/Storefront";
import { getCurrentAuthUser } from "@/lib/auth";

export const instant = false;

async function ShopPageContent() {
  await connection();
  const user = await getCurrentAuthUser();
  if (!user) redirect("/login");
  return <Storefront user={user} />;
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopPageContent />
    </Suspense>
  );
}
