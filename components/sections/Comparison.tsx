"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { alternatives, comparisonRows } from "@/lib/mock-data";

type AltId = (typeof alternatives)[number]["id"];

export function Comparison() {
  const [filter, setFilter] = useState<AltId>("flexiwork");
  const reduce = useReducedMotion();
  const rows = comparisonRows;
  const visibleCols = useMemo(
    () => alternatives.filter((a) => a.id === "flexiwork" || a.id === filter || filter === "flexiwork"),
    [filter],
  );

  return (
    <section id="compare" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal">Why FlexiWork</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Built for shifts. Not leftover from jobs, rides, or WhatsApp.
        </h2>
      </Reveal>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Compare alternatives">
        <LayoutGroup id="cmp">
          {alternatives.map((a) => {
            const active = filter === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setFilter(a.id)}
                className={`relative min-h-11 rounded-full px-4 text-sm font-semibold ${active ? "text-white" : "text-muted"}`}
              >
                {active ? (
                  <motion.span
                    layoutId={reduce ? undefined : "cmp-pill"}
                    className="absolute inset-0 rounded-full bg-teal"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-[var(--line)]" />
                )}
                <span className="relative z-10">{a.label}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>
      <div className="mt-8 overflow-x-auto rounded-3xl border border-[var(--line)]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-teal-soft">
            <tr>
              <th className="px-4 py-3 font-semibold">Capability</th>
              {visibleCols.map((c) => (
                <th key={c.id} className="px-4 py-3 font-semibold">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[var(--line)]">
                <th className="px-4 py-3 font-medium">{row.label}</th>
                {visibleCols.map((c) => (
                  <td
                    key={c.id}
                    className={`px-4 py-3 ${c.id === "flexiwork" ? "font-semibold text-teal" : "text-muted"}`}
                  >
                    {row[c.id as Exclude<AltId, never>]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
