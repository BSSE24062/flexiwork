import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Waitlist } from "@/components/sections/Waitlist";
import { createMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Early Access Waitlist",
    description:
      "Request a FlexiWork SME pilot (first job free) or join as a verified worker / campus ambassador.",
    path: "/waitlist",
  });
}

export default function WaitlistPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Early access & contact
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Businesses can request a pilot. Workers and campus ambassadors can join the waitlist instantly.
        </p>
        <div className="mt-8">
          <Waitlist compact />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
