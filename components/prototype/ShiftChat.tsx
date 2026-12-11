"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { cities, quickPrompts, roles } from "@/lib/mock-data";
import { formatPkr } from "@/lib/pricing";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrototype } from "./PrototypeContext";

export function ShiftChat() {
  const { state, dispatch, applyPrompt } = usePrototype();
  const [input, setInput] = useState("");
  const zones = cities.find((c) => c.city === state.draft.city)?.zones ?? [];

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    applyPrompt(input.trim());
    setInput("");
  }

  return (
    <div className="grid gap-4 p-4 sm:p-5">
      <div className="grid max-h-48 gap-2 overflow-y-auto">
        {state.messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-6 ${
              m.from === "user"
                ? "ml-auto bg-teal text-white"
                : "bg-teal-soft text-ink"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {quickPrompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => applyPrompt(p)}
            className="rounded-full border border-[var(--line)] px-3 py-2 text-left text-xs text-muted hover:text-ink"
          >
            {p}
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="flex gap-2">
        <label className="sr-only" htmlFor="shift-prompt">
          Shift prompt
        </label>
        <input
          id="shift-prompt"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Need 2 baristas in Gulberg tonight…"
          className="min-h-12 flex-1 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-sm outline-none ring-teal focus:ring-2"
        />
        <button
          type="submit"
          className="grid size-12 place-items-center rounded-full bg-teal text-white"
          aria-label="Send prompt"
        >
          <Send className="size-4" />
        </button>
      </form>

      <div className="grid gap-3 rounded-2xl border border-[var(--line)] p-3 sm:grid-cols-2">
        <Field label="Role">
          <select
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.role}
            onChange={(e) => dispatch({ type: "patchDraft", patch: { role: e.target.value } })}
          >
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="City">
          <select
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.city}
            onChange={(e) => {
              const city = e.target.value;
              const zone = cities.find((c) => c.city === city)?.zones[0] ?? "Gulberg";
              dispatch({ type: "patchDraft", patch: { city, zone } });
            }}
          >
            {cities.map((c) => (
              <option key={c.city}>{c.city}</option>
            ))}
          </select>
        </Field>
        <Field label="Zone">
          <select
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.zone}
            onChange={(e) => dispatch({ type: "patchDraft", patch: { zone: e.target.value } })}
          >
            {zones.map((z) => (
              <option key={z}>{z}</option>
            ))}
          </select>
        </Field>
        <Field label="Headcount">
          <input
            type="number"
            min={1}
            max={12}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.headcount}
            onChange={(e) =>
              dispatch({ type: "patchDraft", patch: { headcount: Number(e.target.value) || 1 } })
            }
          />
        </Field>
        <Field label="Start">
          <input
            type="time"
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.start}
            onChange={(e) => dispatch({ type: "patchDraft", patch: { start: e.target.value } })}
          />
        </Field>
        <Field label="End">
          <input
            type="time"
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.end}
            onChange={(e) => dispatch({ type: "patchDraft", patch: { end: e.target.value } })}
          />
        </Field>
        <Field label="Hourly rate (PKR)">
          <input
            type="number"
            min={300}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm"
            value={state.draft.rate}
            onChange={(e) =>
              dispatch({ type: "patchDraft", patch: { rate: Number(e.target.value) || 0 } })
            }
          />
        </Field>
      </div>

      <PricingCard />

      <MagneticButton
        onClick={() => dispatch({ type: "startMatch" })}
        className="w-full"
      >
        Match workers
      </MagneticButton>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1 text-xs font-medium text-muted">
      {label}
      {children}
    </label>
  );
}

function PricingCard() {
  const { state } = usePrototype();
  const p = state.pricing;
  return (
    <article className="grid gap-2 rounded-2xl bg-teal p-4 text-white">
      <p className="text-xs uppercase tracking-widest text-white/70">Live checkout</p>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-white/70">Worker gross</dt>
          <dd className="font-semibold">{formatPkr(p.workerGrossTotal)}</dd>
        </div>
        <div>
          <dt className="text-white/70">Worker fee (3%)</dt>
          <dd className="font-semibold">{formatPkr(p.workerFeeTotal)}</dd>
        </div>
        <div>
          <dt className="text-white/70">Client fee (10%)</dt>
          <dd className="font-semibold">{formatPkr(p.clientFee)}</dd>
        </div>
        <div>
          <dt className="text-white/70">Service ({p.serviceTier})</dt>
          <dd className="font-semibold">{formatPkr(p.serviceFee)}</dd>
        </div>
      </dl>
      <p className="border-t border-white/15 pt-2 text-lg font-semibold">
        Client total {formatPkr(p.clientTotal)}
      </p>
      <p className="text-xs text-white/70">
        Each worker nets {formatPkr(p.workerNetEach)} after the 3% fee · {p.hours}h shift
      </p>
    </article>
  );
}
