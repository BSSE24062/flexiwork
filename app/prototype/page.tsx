import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PrototypeApp } from "@/components/prototype/PrototypeApp";
import { createMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Interactive Prototype",
    description:
      "Launch the FlexiWork live prototype: AI shift builder, fair matching, QR check-in, AI-KYC, and Raast payouts.",
    path: "/prototype",
  });
}

export default function PrototypePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Interactive product prototype
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Fullscreen sandbox with Business/Worker modes and a toggleable mobile-app frame.
        </p>
        <div className="mt-8">
          <PrototypeApp fullscreen />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
