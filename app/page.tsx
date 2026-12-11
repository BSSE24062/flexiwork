import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ForEveryoneSection } from "@/components/sections/ForEveryoneSection";
import { Hero } from "@/components/sections/Hero";
import { JoinCommunitySection } from "@/components/sections/JoinCommunitySection";
import { LiveTicker } from "@/components/sections/LiveTicker";
import { MarketplaceHub } from "@/components/sections/MarketplaceHub";
import { createMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = createMetadata({
  title: `${site.name} — ${site.punchline}`,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <LiveTicker />
      <main className="flex-1">
        <Hero />
        <MarketplaceHub />
        <ForEveryoneSection />
        <JoinCommunitySection />
      </main>
      <SiteFooter />
    </>
  );
}
