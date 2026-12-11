"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DeviceFrame } from "./DeviceFrame";
import { KycSimulator } from "./KycSimulator";
import { MatchingBoard } from "./MatchingBoard";
import { ModeSwitcher } from "./ModeSwitcher";
import { PrototypeProvider, usePrototype } from "./PrototypeContext";
import { ShiftChat } from "./ShiftChat";
import { WorkerFeed } from "./WorkerFeed";

type Tab = "build" | "match" | "kyc";

export function PrototypeApp({ fullscreen = false }: { fullscreen?: boolean }) {
  return (
    <PrototypeProvider fullscreen={fullscreen}>
      <PrototypeInner fullscreen={fullscreen} />
    </PrototypeProvider>
  );
}

function PrototypeInner({ fullscreen }: { fullscreen: boolean }) {
  const { state } = usePrototype();
  const [tab, setTab] = useState<Tab>("build");
  const reduce = useReducedMotion();

  const tabs: { id: Tab; label: string }[] =
    state.roleMode === "business"
      ? [
          { id: "build", label: "Shift builder" },
          { id: "match", label: "Matching" },
          { id: "kyc", label: "AI-KYC" },
        ]
      : [
          { id: "build", label: "Open shifts" },
          { id: "match", label: "My booking" },
          { id: "kyc", label: "AI-KYC" },
        ];

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ModeSwitcher />
        {!fullscreen ? (
          <Link
            href="/prototype"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-sm font-semibold"
          >
            <Maximize2 className="size-4" /> Fullscreen
          </Link>
        ) : null}
      </div>
      <DeviceFrame>
        <LayoutGroup>
          <div className="flex gap-1 border-b border-[var(--line)] px-2 pt-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="relative min-h-11 flex-1 px-2 text-xs font-semibold sm:text-sm"
              >
                {tab === t.id ? (
                  <motion.span
                    layoutId={reduce ? undefined : "proto-tab"}
                    className="absolute inset-x-1 inset-y-1 rounded-xl bg-teal-soft"
                  />
                ) : null}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        {tab === "build" && state.roleMode === "business" ? <ShiftChat /> : null}
        {tab === "build" && state.roleMode === "worker" ? <WorkerFeed /> : null}
        {tab === "match" ? <MatchingBoard /> : null}
        {tab === "kyc" ? <KycSimulator /> : null}
      </DeviceFrame>
    </div>
  );
}
