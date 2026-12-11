import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LiveTicker } from "@/components/sections/LiveTicker";
import { MarketplaceHub } from "@/components/sections/MarketplaceHub";
import { createMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Explore Verified Pros & Digital Services",
    description:
      "Browse CNIC-verified electricians, plumbers, AC technicians, cleaners, programmers, video editors, designers, and tutors — or switch to Provider Mode to earn.",
    path: "/explore",
  });
}

export default function ExplorePage() {
  return (
    <>
      <SiteHeader />
      <LiveTicker />
      <main className="flex-1">
        <MarketplaceHub standalone />
      </main>
      <SiteFooter />
    </>
  );
}
