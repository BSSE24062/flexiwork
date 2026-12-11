"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Briefcase, Smartphone, Monitor, UserRound } from "lucide-react";
import { usePrototype } from "./PrototypeContext";
import type { DeviceMode, RoleMode } from "./prototype-types";

function Pill({
  active,
  layoutId,
  onClick,
  children,
}: {
  active: boolean;
  layoutId: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative min-h-10 rounded-full px-3 py-2 text-xs font-semibold sm:text-sm ${active ? "text-white" : "text-muted"}`}
    >
      {active ? (
        <motion.span
          layoutId={reduce ? undefined : layoutId}
          className="absolute inset-0 rounded-full bg-teal"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      ) : null}
      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
    </button>
  );
}

export function ModeSwitcher() {
  const { state, dispatch } = usePrototype();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <LayoutGroup id="role">
        <div
          className="inline-flex rounded-full border border-[var(--line)] bg-[var(--paper)] p-1"
          role="tablist"
          aria-label="Account type"
        >
          <Pill
            active={state.roleMode === "business"}
            layoutId="role-pill"
            onClick={() => dispatch({ type: "setRole", role: "business" as RoleMode })}
          >
            <Briefcase className="size-3.5" /> Business
          </Pill>
          <Pill
            active={state.roleMode === "worker"}
            layoutId="role-pill"
            onClick={() => dispatch({ type: "setRole", role: "worker" as RoleMode })}
          >
            <UserRound className="size-3.5" /> Worker
          </Pill>
        </div>
      </LayoutGroup>
      <LayoutGroup id="device">
        <div
          className="inline-flex rounded-full border border-[var(--line)] bg-[var(--paper)] p-1"
          role="tablist"
          aria-label="Device view"
        >
          <Pill
            active={state.deviceMode === "web"}
            layoutId="device-pill"
            onClick={() => dispatch({ type: "setDevice", device: "web" as DeviceMode })}
          >
            <Monitor className="size-3.5" /> Web
          </Pill>
          <Pill
            active={state.deviceMode === "mobile"}
            layoutId="device-pill"
            onClick={() => dispatch({ type: "setDevice", device: "mobile" as DeviceMode })}
          >
            <Smartphone className="size-3.5" /> Mobile app
          </Pill>
        </div>
      </LayoutGroup>
    </div>
  );
}
