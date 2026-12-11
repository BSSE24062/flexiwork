"use client";

import type { ReactNode } from "react";
import { ActiveOrderDrawer } from "@/components/marketplace/ActiveOrderDrawer";
import { GlobalToast } from "@/components/marketplace/GlobalToast";
import { OfferBookingModal } from "@/components/marketplace/OfferBookingModal";
import { I18nProvider } from "@/lib/i18n";
import { MarketplaceProvider } from "@/lib/marketplace-store";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <MarketplaceProvider>
        {children}
        <OfferBookingModal />
        <ActiveOrderDrawer />
        <GlobalToast />
      </MarketplaceProvider>
    </I18nProvider>
  );
}
