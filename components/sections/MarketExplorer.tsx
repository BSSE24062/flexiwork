"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cityMix, marketSlices, subscriptionTiers } from "@/lib/mock-data";
import { formatPkr } from "@/lib/pricing";

export function MarketExplorer() {
  const [jobs, setJobs] = useState(1611);
  const reduce = useReducedMotion();
  const breakEven = 1611;
  const takeRate = 0.13;
  const avgGmv = 4500;
  const monthlyTake = Math.round(jobs * avgGmv * takeRate);

  return (
    <section id="market" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal">
          Market & unit economics
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          From PKR 420B TAM to a Month-7 break-even.
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {marketSlices.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05} className="rounded-3xl border border-[var(--line)] p-5">
            <p className="text-xs uppercase tracking-widest text-muted">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold">{s.valueLabel}</p>
            <p className="mt-2 text-sm text-muted">{s.detail}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-teal-soft">
              <motion.div
                className="h-full bg-teal"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${Math.min(100, s.value / 4.2)}%` }}
                viewport={{ once: true, amount: "some" }}
              />
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="rounded-3xl border border-[var(--line)] p-5">
          <h3 className="font-display text-lg font-semibold">Top-5 city mix (SAM PKR 54B)</h3>
          <ul className="mt-4 grid gap-3">
            {cityMix.map((c) => (
              <li key={c.city}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{c.city}</span>
                  <span className="text-muted">{c.share}%</span>
                </div>
                <div className="h-2 rounded-full bg-teal-soft">
                  <motion.div
                    className="h-full rounded-full bg-teal"
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${c.share * 3}%` }}
                    viewport={{ once: true, amount: "some" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-[var(--line)] p-5">
          <h3 className="font-display text-lg font-semibold">Break-even explorer</h3>
          <p className="mt-1 text-sm text-muted">
            Month 7 target: ~{breakEven.toLocaleString()} jobs/month. Drag to see take.
          </p>
          <label className="mt-4 grid gap-2 text-sm">
            Jobs per month: {jobs.toLocaleString()}
            <input
              type="range"
              min={200}
              max={4000}
              value={jobs}
              onChange={(e) => setJobs(Number(e.target.value))}
            />
          </label>
          <p className="mt-4 font-display text-3xl font-semibold">{formatPkr(monthlyTake)}</p>
          <p className="text-sm text-muted">
            Approx platform take at 13% blended (10% client + 3% worker) on {formatPkr(avgGmv)} avg GMV.
            {jobs >= breakEven ? " At or above break-even." : " Below Month-7 break-even."}
          </p>
        </article>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {subscriptionTiers.map((t) => (
          <article key={t.name} className="rounded-3xl border border-[var(--line)] p-5">
            <p className="text-sm text-muted">{t.seats}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{t.name}</h3>
            <p className="mt-2 text-2xl font-semibold">{formatPkr(t.price)}<span className="text-sm text-muted">/mo</span></p>
            <ul className="mt-3 grid gap-1 text-sm text-muted">
              {t.perks.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
