"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { formatPkrAmount } from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";

export function DashboardView() {
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    profile,
    toggleProviderOnline,
    verifyUserCnic,
    listings,
    openRequests,
    respondToCustomerRequest,
    activeOrder,
    setOrderDrawerOpen,
    withdrawEarnings,
  } = useMarketplace();

  const myPublishedListings = listings.filter((l) => l.id.startsWith("my-srv-"));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Unified Member Identity Card */}
      <div className="rounded-[2rem] border border-[var(--line-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-2xl bg-teal font-display text-xl font-extrabold text-volt">
              {profile.initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {lang === "ur" ? profile.nameUr : profile.name}
                </h1>
                {profile.cnicVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-3 py-1 text-xs font-extrabold text-emerald">
                    <BadgeCheck className="size-4" />
                    {t("CNIC Verified Dual Account", "تصدیق شدہ دوہرا اکاؤنٹ")}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={verifyUserCnic}
                    className="rounded-full bg-amber-soft px-3 py-1 text-xs font-bold text-amber cursor-pointer"
                  >
                    {t("Complete CNIC Check", "شناختی کارڈ تصدیق کریں")}
                  </button>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">
                {t(
                  `${profile.city} · Active as both Service Taker & Service Provider`,
                  `${profile.city} · کسٹمر اور فراہم کنندہ دونوں سہولیات فعال ہیں`,
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setRoleMode("taker")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors cursor-pointer ${
                roleMode === "taker"
                  ? "bg-teal text-white"
                  : "border border-[var(--line-strong)] bg-paper text-ink"
              }`}
            >
              <Search className="size-4" />
              {t("Service Taker Mode", "خدمت لیں (کسٹمر)")}
            </button>
            <button
              type="button"
              onClick={() => setRoleMode("provider")}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors cursor-pointer ${
                roleMode === "provider"
                  ? "bg-volt text-volt-ink"
                  : "border border-[var(--line-strong)] bg-paper text-ink"
              }`}
            >
              <BriefcaseBusiness className="size-4" />
              {t("Service Provider Mode", "کمائیں (فراہم کنندہ)")}
            </button>
          </div>
        </div>

        {/* 4 Metric Tiles */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-teal p-4 text-white">
            <p className="text-xs text-white/75">
              {t("Provider Wallet Balance", "فراہم کنندہ والٹ بیلنس")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-volt">
              {formatPkrAmount(profile.earnedPkr, lang)}
            </p>
            <div className="mt-3 flex gap-1.5">
              {(["Raast", "JazzCash", "EasyPaisa"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={profile.earnedPkr <= 0}
                  onClick={() => withdrawEarnings(m)}
                  className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-volt hover:text-volt-ink disabled:opacity-40 cursor-pointer"
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-4">
            <p className="text-xs font-semibold text-muted">
              {t("Jobs Completed (Provider)", "مکمل کردہ آرڈرز (فراہم کنندہ)")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {profile.completedAsProvider}
            </p>
            <button
              type="button"
              onClick={toggleProviderOnline}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-teal cursor-pointer"
            >
              <span
                className={`size-2 rounded-full ${
                  profile.providerOnline ? "bg-emerald" : "bg-muted"
                }`}
              />
              {profile.providerOnline
                ? t("Online for urgent requests", "فوری کام کے لیے آن لائن")
                : t("Offline — tap to go online", "آف لائن — آن لائن ہوں")}
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-4">
            <p className="text-xs font-semibold text-muted">
              {t("Services Hired (Taker)", "حاصل کردہ خدمات (کسٹمر)")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {profile.bookedAsTaker}
            </p>
            <p className="mt-3 text-xs text-muted">
              {t("Total spent:", "کل خرچ:")}{" "}
              <strong className="text-ink">
                {formatPkrAmount(profile.spentPkr, lang)}
              </strong>
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-4">
            <p className="text-xs font-semibold text-muted">
              {t("Trust & Protection", "اکاؤنٹ سیکیورٹی")}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-display text-lg font-extrabold text-emerald">
              <ShieldCheck className="size-5" />
              {t("4.98★ Member", "4.98★ ممبر")}
            </p>
            <p className="mt-3 text-xs text-muted">
              {t("4-digit Safety PIN enabled", "حفاظتی پن کوڈ فعال ہے")}
            </p>
          </div>
        </div>
      </div>

      {/* Active Live Order Banner if any */}
      {activeOrder ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-coral/30 bg-coral-soft p-5"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-coral text-white">
              <Activity className="size-5" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                {t("Order In Progress", "جاری آرڈر")} · {activeOrder.id}
              </p>
              <p className="font-display text-base font-bold text-ink">
                {pick(activeOrder.title)} —{" "}
                {formatPkrAmount(activeOrder.agreedPkr, lang)}
              </p>
            </div>
          </div>

          <MagneticButton
            variant="coral"
            onClick={() => setOrderDrawerOpen(true)}
          >
            {t("Open Live Order Tracker", "لائیو آرڈر ٹریکر کھولیں")}
            <ArrowUpRight className="size-4" />
          </MagneticButton>
        </motion.div>
      ) : null}

      {/* Two-Column Action Workspace */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Left: Incoming Provider Jobs */}
        <section className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-ink">
              {t("Open Customer Requests", "گاہکوں کی تازہ درخواستیں")}
            </h2>
            <Link
              href="/#marketplace"
              onClick={() => setRoleMode("provider")}
              className="text-xs font-bold text-teal hover:underline"
            >
              {t("+ List New Skill", "+ نئی سروس شامل کریں")}
            </Link>
          </div>

          <div className="mt-4 grid gap-3">
            {openRequests.slice(0, 3).map((req) => (
              <article
                key={req.id}
                className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-ink">
                      {pick(req.title)}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {req.customerName} · {pick(req.location)}
                    </p>
                  </div>
                  <span className="font-display text-base font-extrabold text-teal">
                    {formatPkrAmount(req.budgetPkr, lang)}
                  </span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => respondToCustomerRequest(req, req.budgetPkr)}
                    className="rounded-xl bg-teal px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-2 cursor-pointer"
                  >
                    {t("Accept Offer", "آفر قبول کریں")}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      respondToCustomerRequest(req, req.budgetPkr + 250)
                    }
                    className="rounded-xl border border-[var(--line-strong)] bg-white px-3.5 py-2 text-xs font-bold text-ink hover:border-teal cursor-pointer"
                  >
                    {t("Counter +250", "کاؤنٹر +250")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Right: My Published Services + Quick Taker Shortcut */}
        <section className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-ink">
              {t("Your Listed Services & Shortcuts", "آپ کی پبلش کردہ خدمات")}
            </h2>
            <Wallet className="size-4 text-teal" />
          </div>

          {myPublishedListings.length > 0 ? (
            <div className="mt-4 grid gap-3">
              {myPublishedListings.map((srv) => (
                <div
                  key={srv.id}
                  className="flex items-center justify-between rounded-2xl border border-emerald/30 bg-emerald-soft/50 p-4"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald">
                      <CheckCircle2 className="size-3.5" />
                      {t("Live in Marketplace", "مارکیٹ میں لائیو")}
                    </span>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      {pick(srv.title)}
                    </p>
                  </div>
                  <span className="font-display text-base font-extrabold text-teal">
                    {formatPkrAmount(srv.startingPrice, lang)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-[var(--line-strong)] bg-[#faf8f3] p-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-teal">
                <Sparkles className="size-4" />
                {t("Turn your skills into income", "اپنے ہنر کو آمدنی میں بدلیں")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t(
                  "You haven't published a custom service card yet. List electrical repair, tutoring, programming, video editing, or cleaning in 20 seconds.",
                  "آپ نے ابھی تک اپنی کوئی سروس لسٹ نہیں کی۔ صرف 20 سیکنڈ میں اپنی مہارت شامل کریں۔",
                )}
              </p>
              <MagneticButton
                href="/#marketplace"
                variant="soft"
                className="mt-3 min-h-10 text-xs"
                onClick={() => setRoleMode("provider")}
              >
                {t("Create My First Service Card", "پہلا سروس کارڈ بنائیں")}
              </MagneticButton>
            </div>
          )}

          <div className="mt-4 rounded-2xl bg-paper p-5">
            <h3 className="font-display text-base font-bold text-ink">
              {t("Need help at home or online right now?", "گھر یا آن لائن کسی ماہر کی ضرورت ہے؟")}
            </h3>
            <p className="mt-1 text-xs text-muted">
              {t(
                "Browse verified electricians, plumbers, cleaners, programmers, and editors or broadcast your own PKR budget.",
                "تصدیق شدہ الیکٹریشن، پلمبر، پروگرامر یا ویڈیو ایڈیٹر بلائیں۔",
              )}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <MagneticButton
                href="/explore"
                variant="primary"
                className="min-h-10 text-xs"
                onClick={() => setRoleMode("taker")}
              >
                {t("Browse All Services", "تمام خدمات دیکھیں")}
              </MagneticButton>
              <MagneticButton
                href="/#instant-request"
                variant="ghost"
                className="min-h-10 text-xs"
                onClick={() => setRoleMode("taker")}
              >
                {t("Post Custom Price", "اپنا ریٹ پوسٹ کریں")}
              </MagneticButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
