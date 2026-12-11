"use client";

import { MapPin } from "lucide-react";
import { formatPkr } from "@/lib/pricing";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrototype } from "./PrototypeContext";

export function WorkerFeed() {
  const { state, dispatch } = usePrototype();
  const p = state.pricing;
  const taken = Boolean(state.lockedWorkerId);

  return (
    <div className="grid gap-4 p-4 sm:p-5">
      <div>
        <h3 className="font-display text-base font-semibold">Open shifts near you</h3>
        <p className="text-xs text-muted">Fair booking: first clean lock wins. No double-booking.</p>
      </div>
      <article className="rounded-2xl border border-[var(--line)] p-4">
        <p className="text-xs uppercase tracking-widest text-muted">
          {state.draft.city} · {state.draft.zone}
        </p>
        <h4 className="mt-1 font-display text-lg font-semibold">
          {state.draft.headcount}× {state.draft.role}
        </h4>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin className="size-4" /> {state.draft.start}–{state.draft.end} · {p.hours}h
        </p>
        <p className="mt-3 text-2xl font-semibold text-teal">{formatPkr(p.workerNetEach)}</p>
        <p className="text-xs text-muted">
          Gross {formatPkr(p.workerGrossEach)} minus 3% FlexiWork fee ({formatPkr(p.workerFeeEach)})
        </p>
        {state.stage === "racing" ? (
          <p className="mt-4 text-sm font-semibold text-teal">Fair-booking lock in progress…</p>
        ) : null}
        {taken ? (
          <p className="mt-4 text-sm font-semibold text-teal">
            You locked this shift. Complete QR check-in on arrival.
          </p>
        ) : state.stage !== "racing" ? (
          <MagneticButton
            className="mt-4 w-full"
            onClick={() => {
              dispatch({ type: "startMatch" });
              dispatch({ type: "race", workerId: "w1" });
            }}
          >
            Accept shift
          </MagneticButton>
        ) : null}
      </article>
    </div>
  );
}
