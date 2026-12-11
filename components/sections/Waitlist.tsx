"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Kind = "business" | "worker";

export function Waitlist({ compact = false }: { compact?: boolean }) {
  const [kind, setKind] = useState<Kind>("business");
  const [status, setStatus] = useState<"idle" | "error" | "ok">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    if (name.length < 2) {
      setStatus("error");
      setError("Please add your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Enter a valid email.");
      return;
    }
    if (kind === "business" && org.length < 2) {
      setStatus("error");
      setError("Add your business name.");
      return;
    }
    setStatus("ok");
    setError("");
  }

  return (
    <section id="waitlist" className={compact ? "" : "mx-auto max-w-6xl px-4 py-20 sm:px-6"}>
      {!compact ? (
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal">Early access</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            First job free for pilots. Campus ambassadors welcome.
          </h2>
        </Reveal>
      ) : null}
      <div className={`grid gap-6 ${compact ? "" : "mt-8 lg:grid-cols-2"}`}>
        <form
          onSubmit={onSubmit}
          className="grid gap-4 rounded-3xl border border-[var(--line)] bg-[var(--paper)] p-6"
          noValidate
        >
          <div className="flex gap-2">
            {(["business", "worker"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setKind(k);
                  setStatus("idle");
                }}
                className={`min-h-11 flex-1 rounded-full text-sm font-semibold ${kind === k ? "bg-teal text-white" : "border border-[var(--line)]"}`}
              >
                {k === "business" ? "Business / Pilot" : "Worker / Ambassador"}
              </button>
            ))}
          </div>
          <label className="grid gap-1 text-sm">
            Name
            <input
              name="name"
              required
              className="min-h-12 rounded-2xl border border-[var(--line)] bg-transparent px-4"
              autoComplete="name"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Email
            <input
              name="email"
              type="email"
              required
              className="min-h-12 rounded-2xl border border-[var(--line)] bg-transparent px-4"
              autoComplete="email"
            />
          </label>
          {kind === "business" ? (
            <>
              <label className="grid gap-1 text-sm">
                Business name
                <input
                  name="org"
                  className="min-h-12 rounded-2xl border border-[var(--line)] bg-transparent px-4"
                />
              </label>
              <label className="grid gap-1 text-sm">
                City
                <input
                  name="city"
                  defaultValue="Lahore"
                  className="min-h-12 rounded-2xl border border-[var(--line)] bg-transparent px-4"
                />
              </label>
            </>
          ) : (
            <label className="grid gap-1 text-sm">
              Campus / city
              <input
                name="campus"
                placeholder="LUMS, IBA, NUST…"
                className="min-h-12 rounded-2xl border border-[var(--line)] bg-transparent px-4"
              />
            </label>
          )}
          <label className="grid gap-1 text-sm">
            Message
            <textarea
              name="message"
              rows={3}
              className="rounded-2xl border border-[var(--line)] bg-transparent px-4 py-3"
              placeholder={
                kind === "business"
                  ? "Request a pilot. First job free."
                  : "Join as a flexible earner or campus ambassador."
              }
            />
          </label>
          {status === "error" ? (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          ) : null}
          {status === "ok" ? (
            <p role="status" className="rounded-2xl bg-teal-soft p-3 text-sm text-teal">
              You’re on the list. We’ll reach out with {kind === "business" ? "pilot onboarding" : "worker KYC"}.
            </p>
          ) : (
            <MagneticButton type="submit" className="w-full">
              {kind === "business" ? "Request pilot" : "Join as worker"}
            </MagneticButton>
          )}
        </form>
        {!compact ? (
          <aside className="rounded-3xl bg-teal p-8 text-white">
            <h3 className="font-display text-2xl font-semibold">What you get</h3>
            <ul className="mt-4 grid gap-3 text-sm text-white/85">
              <li>First job free trial for SME pilots.</li>
              <li>Priority matching in Gulberg, DHA, Blue Area, and Clifton.</li>
              <li>Campus ambassador toolkit + referral wallet.</li>
              <li>Direct line to the founding team in Lahore.</li>
            </ul>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
