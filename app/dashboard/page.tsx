import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DashboardView } from "@/components/marketplace/DashboardView";
import { createMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "My Dual Workspace & Wallet",
    description:
      "Manage your unified FlexiWork account — hire services as a Taker, accept live customer requests as a Provider, and withdraw earnings via Raast, JazzCash, or EasyPaisa.",
    path: "/dashboard",
  });
}

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <DashboardView />
      </main>
      <SiteFooter />
    </>
  );
}
