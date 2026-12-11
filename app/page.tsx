import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Comparison } from "@/components/sections/Comparison";
import { Hero } from "@/components/sections/Hero";
import { MarketExplorer } from "@/components/sections/MarketExplorer";
import { PrototypeSection } from "@/components/sections/PrototypeSection";
import { Waitlist } from "@/components/sections/Waitlist";
import { createMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = createMetadata({
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PrototypeSection />
        <Comparison />
        <MarketExplorer />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  );
}
