"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { heroStats } from "@/lib/mock-data";
import { site } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="paper-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <motion.div
          variants={reduce ? undefined : stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--glass)] px-3 py-1 text-xs font-semibold text-teal"
          >
            <Sparkles className="size-3.5" /> {site.punchline}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl"
          >
            {site.tagline}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Connect businesses with verified, skilled workers for 4–8 hour shifts in under 30 minutes — one
            unified app for matching, AI-KYC, QR check-in, and Raast payouts.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/prototype">
              Launch Interactive Prototype <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton href="/#waitlist" variant="ghost">
              Post a Shift / Join as Worker
            </MagneticButton>
          </motion.div>
          <motion.dl
            variants={fadeUp}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {heroStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-[var(--line)] bg-[var(--glass)] p-4">
                <dt className="text-xs uppercase tracking-widest text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
        <motion.aside
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass relative overflow-hidden rounded-3xl p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-teal">Live matching</p>
          <p className="mt-2 font-display text-2xl font-semibold">2 baristas · Gulberg tonight</p>
          <p className="mt-1 text-sm text-muted">5 PM–10 PM · PKR 700/hr · fair lock in 18s</p>
          <ul className="mt-6 grid gap-3">
            {["Ayesha Khan · 1.4 km · 4.9", "Hamza Ali · 2.1 km · 4.8", "Zainab Noor · 2.7 km · 4.9"].map(
              (row, i) => (
                <li
                  key={row}
                  className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--background)] px-3 py-3 text-sm"
                >
                  <span>{row}</span>
                  <span className="text-xs font-semibold text-teal">{i === 0 ? "Locked" : "Nearby"}</span>
                </li>
              ),
            )}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
