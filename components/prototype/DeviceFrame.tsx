"use client";

import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { usePrototype } from "./PrototypeContext";

export function DeviceFrame({ children }: { children: ReactNode }) {
  const { state } = usePrototype();

  if (state.deviceMode !== "mobile") {
    return (
      <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--paper)] shadow-[var(--shadow)]">
        {children}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="rounded-[2.4rem] border-[10px] border-[#111] bg-[#111] shadow-[var(--shadow)]">
        <div className="relative overflow-hidden rounded-[1.85rem] bg-[var(--paper)]">
          <div className="phone-notch absolute left-1/2 top-0 z-20 -translate-x-1/2" />
          <div className="flex items-center justify-between px-4 pb-2 pt-6">
            <BrandMark size={22} withWordmark />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
              Live
            </span>
          </div>
          <div className="max-h-[640px] overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
