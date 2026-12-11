"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, MapPin, QrCode, Star, Wallet } from "lucide-react";
import { formatPkr } from "@/lib/pricing";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrototype } from "./PrototypeContext";

export function MatchingBoard() {
  const { state, dispatch } = usePrototype();
  const reduce = useReducedMotion();

  const locked = state.matches.find((w) => w.id === state.lockedWorkerId);

  return (
    <div className="grid gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-semibold">Smart matching</h3>
          <p className="text-xs text-muted">
            {state.stage === "idle"
              ? "Post a shift to see nearby AI-KYC talent."
              : state.stage === "matching"
                ? `Live candidates near ${state.draft.zone}`
                : state.stage === "racing"
                  ? "Fair-booking lock in progress…"
                  : "Shift locked — zero double-booking."}
          </p>
        </div>
        {state.stage !== "idle" ? (
          <button
            type="button"
            className="text-xs font-semibold text-teal"
            onClick={() => dispatch({ type: "resetFlow" })}
          >
            Reset
          </button>
        ) : null}
      </div>

      <AnimatePresence mode="popLayout">
        {state.stage === "idle" ? (
          <motion.p
            key="idle"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed border-[var(--line)] p-6 text-sm text-muted"
          >
            Matching status: waiting for a live shift.
          </motion.p>
        ) : (
          state.matches.map((w, i) => {
            const taken =
              Boolean(state.lockedWorkerId) && state.lockedWorkerId !== w.id;
            const winner = state.lockedWorkerId === w.id;
            const racing = state.racingIds.includes(w.id);
            return (
              <motion.article
                layout
                key={w.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: taken ? 0.45 : 1, y: 0 }}
                transition={{ delay: reduce ? 0 : i * 0.05 }}
                className={`rounded-2xl border p-4 ${winner ? "border-teal bg-teal-soft" : "border-[var(--line)]"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="grid size-11 place-items-center rounded-2xl bg-teal text-sm font-semibold text-white">
                      {w.initials}
                    </div>
                    <div>
                      <p className="font-semibold">{w.name}</p>
                      <p className="flex items-center gap-2 text-xs text-muted">
                        <Star className="size-3 fill-current text-teal" /> {w.rating} · {w.jobs} jobs
                        <MapPin className="size-3" /> {w.distanceKm} km · {w.etaMin} min
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {w.kycVerified ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal px-2 py-0.5 text-[10px] font-semibold text-white">
                            <BadgeCheck className="size-3" /> AI-KYC Verified
                          </span>
                        ) : null}
                        {w.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-[var(--background)] px-2 py-0.5 text-[10px] text-muted"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {taken ? (
                    <span className="text-xs font-semibold text-muted">Shift taken</span>
                  ) : winner ? (
                    <span className="text-xs font-semibold text-teal">Locked</span>
                  ) : (
                    <MagneticButton
                      variant="soft"
                      className="min-h-10 px-3 text-xs"
                      onClick={() => dispatch({ type: "race", workerId: w.id })}
                    >
                      Accept shift
                    </MagneticButton>
                  )}
                </div>
                {racing && state.stage === "racing" ? (
                  <p className="mt-2 text-xs text-teal">Racing fair-booking lock…</p>
                ) : null}
              </motion.article>
            );
          })
        )}
      </AnimatePresence>

      {locked && (state.stage === "locked" || state.stage === "checkin" || state.stage === "paid") ? (
        <div className="grid gap-3 rounded-2xl border border-[var(--line)] p-4">
          <p className="text-sm font-semibold">Location-stamped QR check-in</p>
          <div className="flex items-center gap-4">
            <div className="grid size-24 place-items-center rounded-xl bg-white text-teal shadow-inner">
              <QrCode className="size-16" />
            </div>
            <div className="text-sm text-muted">
              <p>
                {state.draft.zone}, {state.draft.city}
              </p>
              <p>Worker: {locked.name}</p>
              <p>{state.checkInStamp ?? "Awaiting scan on site"}</p>
            </div>
          </div>
          {state.stage === "locked" ? (
            <MagneticButton onClick={() => dispatch({ type: "checkin" })}>
              Simulate QR check-in
            </MagneticButton>
          ) : null}
          {state.stage === "checkin" ? (
            <MagneticButton onClick={() => dispatch({ type: "payout" })}>
              <Wallet className="size-4" /> Release Raast payout
            </MagneticButton>
          ) : null}
          {state.stage === "paid" ? (
            <article className="rounded-xl bg-teal p-4 text-white">
              <p className="text-xs uppercase tracking-widest text-white/70">
                Digital wallet receipt
              </p>
              <p className="mt-1 font-display text-xl font-semibold">
                {formatPkr(state.pricing.workerNetEach)}
              </p>
              <p className="text-sm text-white/80">
                Raast ID {state.payoutId} · {locked.name} paid instantly after check-in.
              </p>
            </article>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
