"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  Clock,
  Flame,
  Minus,
  Plus,
  Radar,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import {
  categories,
  citiesList,
  formatPkrAmount,
  quickUrgentPresets,
  type CategoryId,
  type QuickUrgentPreset,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";
import { fadeUp, stagger } from "@/lib/motion";

const selectableCategories = categories.filter(
  (c): c is (typeof categories)[number] & { id: Exclude<CategoryId, "all"> } =>
    c.id !== "all",
);

export function Hero() {
  const reduce = useReducedMotion();
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    profile,
    toggleProviderOnline,
    openRequests,
    respondToCustomerRequest,
    broadcast,
    launchBroadcast,
    updateBroadcastPrice,
    clearBroadcast,
    acceptIncomingBid,
  } = useMarketplace();

  const [cat, setCat] = useState<Exclude<CategoryId, "all">>("electrician");
  const [urgent, setUrgent] = useState(true);
  const [city, setCity] = useState("Lahore");
  const [taskTitle, setTaskTitle] = useState("");
  const [offerPkr, setOfferPkr] = useState(1200);
  const [paymentMethod, setPaymentMethod] = useState<
    "Cash" | "Raast" | "JazzCash" | "EasyPaisa"
  >("Cash");

  function handlePresetClick(preset: QuickUrgentPreset) {
    setRoleMode("taker");
    setCat(preset.category);
    setUrgent(preset.urgent);
    setOfferPkr(preset.suggestedPrice);
    const titleText = pick(preset.promptTitle);
    setTaskTitle(titleText);
    launchBroadcast({
      category: preset.category,
      urgent: preset.urgent,
      title: titleText,
      city: preset.urgent ? "Lahore" : "Remote",
      offerPkr: preset.suggestedPrice,
      paymentMethod: preset.urgent ? "Cash" : "Raast",
    });
  }

  function handleBroadcastSubmit(e: FormEvent) {
    e.preventDefault();
    const catObj = categories.find((c) => c.id === cat);
    const fallbackTitle =
      lang === "ur"
        ? `${catObj?.label.ur ?? "سروس"} درکار ہے`
        : `Need ${catObj?.label.en ?? "Service"} ${urgent ? "urgently" : "today"}`;

    launchBroadcast({
      category: cat,
      urgent,
      title: taskTitle.trim() || fallbackTitle,
      city,
      offerPkr,
      paymentMethod,
    });
  }

  return (
    <section className="topo-canvas relative overflow-hidden border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left Editorial Column */}
        <motion.div
          className="lg:col-span-7"
          variants={reduce ? undefined : stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {/* Dual-Identity Pill */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white px-3.5 py-1.5 text-xs font-bold text-teal shadow-2xs">
              <span className="size-2 rounded-full bg-emerald" />
              {t(
                "1 Account = Hire Pros & Earn Money",
                "ایک ہی اکاؤنٹ = ماہر بلائیں اور خود بھی کمائیں",
              )}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-volt px-3 py-1.5 text-xs font-bold text-volt-ink">
              <Sparkles className="size-3.5" />
              {t("Zero Agency Markup", "بغیر کسی ایجنسی کمیشن کے")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl xl:text-[3.65rem] xl:leading-[1.08]"
          >
            {t("Need an ", "فوری ")}
            <span className="relative inline-block text-teal">
              {t("urgent electrician", "الیکٹریشن")}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                className="mt-0.5 h-2.5 w-full text-volt"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C58 2 162 2 218 8"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            {t(
              " in 12 mins — or a video editor tonight?",
              " چاہیے یا آج رات بہترین ویڈیو ایڈیٹر؟",
            )}
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t(
              "Browse verified local ustads and digital talent, offer your own fair price in PKR, and watch real pros respond in seconds. Built simple enough for elders and powerful enough for students, freelancers, and busy homes.",
              "تصدیق شدہ مقامی کاریگروں اور آن لائن ماہرین کو دیکھیں، اپنی مرضی کا مناسب ریٹ دیں اور چند سیکنڈ میں آفرز حاصل کریں۔ بزرگوں، طلبہ، فیملیز اور ہنرمندوں سب کے لیے بے حد آسان۔",
            )}
          </motion.p>

          {/* 1-Tap Quick Urgent Presets */}
          <motion.div variants={fadeUp} className="mt-7">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              {t(
                "Tap a live need to see instant offers:",
                "فوری آفرز دیکھنے کے لیے کسی بھی ضرورت پر کلک کریں:",
              )}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {quickUrgentPresets.map((preset) => (
                <motion.button
                  key={preset.id}
                  type="button"
                  whileHover={reduce ? undefined : { y: -2 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  onClick={() => handlePresetClick(preset)}
                  className="group inline-flex items-center gap-2 rounded-2xl border border-[var(--line-strong)] bg-white px-3.5 py-2.5 text-left text-xs font-bold text-ink shadow-2xs transition-colors hover:border-teal hover:bg-teal-soft/35 cursor-pointer"
                >
                  <span
                    className={`grid size-7 place-items-center rounded-xl ${
                      preset.urgent
                        ? "bg-coral-soft text-coral"
                        : "bg-teal-soft text-teal"
                    }`}
                  >
                    <CategoryIcon category={preset.category} className="size-3.5" />
                  </span>
                  <span>
                    <span className="block">{pick(preset.label)}</span>
                    <span className="block text-[10px] font-medium text-muted">
                      {pick(preset.etaHint)} · {formatPkrAmount(preset.suggestedPrice, lang)}
                    </span>
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="/#marketplace" variant="primary">
              {t("Browse Verified Pros", "تمام ماہرین دیکھیں")}
              <ArrowRight className="size-4" />
            </MagneticButton>
            <MagneticButton
              variant={roleMode === "provider" ? "volt" : "ghost"}
              onClick={() =>
                setRoleMode(roleMode === "taker" ? "provider" : "taker")
              }
            >
              <BriefcaseBusiness className="size-4" />
              {roleMode === "taker"
                ? t("Switch to Provider & Earn", "فراہم کنندہ بنیں اور کمائیں")
                : t("Switch to Hire Mode", "کسٹمر موڈ میں جائیں")}
            </MagneticButton>
          </motion.div>

          {/* Key Proof Metrics */}
          <motion.dl
            variants={fadeUp}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              {
                k: t("Doorstep ETA", "مقامی آمد"),
                v: t("12–20 min", "12 تا 20 منٹ"),
              },
              {
                k: t("Price Control", "ریٹ کا اختیار"),
                v: t("You Decide", "آپ کی مرضی"),
              },
              {
                k: t("Safety", "مکمل تحفظ"),
                v: t("CNIC + PIN", "تصدیق شدہ"),
              },
              {
                k: t("Dual Account", "دوہری سہولت"),
                v: t("Hire & Earn", "کام لیں / دیں"),
              },
            ].map((stat) => (
              <div
                key={stat.k}
                className="rounded-2xl border border-[var(--line)] bg-white/85 px-4 py-3.5 shadow-2xs"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  {stat.k}
                </dt>
                <dd className="mt-1 font-display text-lg font-extrabold text-ink">
                  {stat.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right Interactive Command Card (#instant-request) */}
        <motion.div
          id="instant-request"
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--line-strong)] bg-white p-5 shadow-[var(--shadow-lg)] sm:p-6">
            {/* Top Mode Strip inside Command Card */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2.5">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald" />
                </span>
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal">
                  {roleMode === "provider"
                    ? t("Provider Live Radar", "فراہم کنندہ لائیو ریڈار")
                    : broadcast
                      ? t("Live Offers Arriving", "لائیو آفرز آ رہی ہیں")
                      : t("Name Your Price", "اپنی مرضی کا ریٹ دیں")}
                </span>
              </div>

              <div className="inline-flex rounded-full bg-paper p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setRoleMode("taker")}
                  className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                    roleMode === "taker"
                      ? "bg-teal text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {t("Taker", "کسٹمر")}
                </button>
                <button
                  type="button"
                  onClick={() => setRoleMode("provider")}
                  className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                    roleMode === "provider"
                      ? "bg-volt text-volt-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {t("Provider", "فراہم کنندہ")}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {roleMode === "provider" ? (
                /* PROVIDER EARNING COMMAND CARD */
                <motion.div
                  key="provider-card"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 grid gap-4"
                >
                  <div className="flex items-center justify-between rounded-2xl bg-teal p-4 text-white">
                    <div>
                      <p className="text-xs font-medium text-white/75">
                        {t("Available Provider Balance", "آپ کی موجودہ کمائی")}
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold text-volt">
                        {formatPkrAmount(profile.earnedPkr, lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={toggleProviderOnline}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        profile.providerOnline
                          ? "bg-volt text-volt-ink"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      {profile.providerOnline
                        ? t("● Online Now", "● آن لائن")
                        : t("○ Paused", "○ آف لائن")}
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted">
                        {t(
                          "Nearby & Remote Clients Waiting",
                          "قریبی اور آن لائن گاہک منتظر ہیں",
                        )}
                      </p>
                      <span className="rounded-full bg-coral-soft px-2.5 py-0.5 text-[11px] font-bold text-coral">
                        {openRequests.length} {t("live", "لائیو")}
                      </span>
                    </div>

                    <div className="mt-2.5 grid gap-2.5">
                      {openRequests.slice(0, 2).map((req) => (
                        <article
                          key={req.id}
                          className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-coral">
                                {req.urgent ? <Flame className="size-3" /> : null}
                                {pick(req.postedAgo)} · {req.paymentMethod}
                              </span>
                              <h3 className="mt-0.5 text-sm font-bold text-ink">
                                {pick(req.title)}
                              </h3>
                              <p className="mt-0.5 text-xs text-muted">
                                {pick(req.location)}
                              </p>
                            </div>
                            <span className="shrink-0 font-display text-base font-extrabold text-teal">
                              {formatPkrAmount(req.budgetPkr, lang)}
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                respondToCustomerRequest(req, req.budgetPkr)
                              }
                              className="flex-1 rounded-xl bg-teal px-3 py-2 text-xs font-bold text-white hover:bg-teal-2 cursor-pointer"
                            >
                              {t("Accept", "قبول کریں")}{" "}
                              {formatPkrAmount(req.budgetPkr, lang)}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                respondToCustomerRequest(req, req.budgetPkr + 300)
                              }
                              className="rounded-xl border border-[var(--line-strong)] bg-white px-3 py-2 text-xs font-bold text-ink hover:border-teal cursor-pointer"
                            >
                              {t("Counter", "کاؤنٹر")} +300
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href="/#marketplace"
                      className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-volt px-4 text-xs font-bold text-volt-ink hover:brightness-97"
                    >
                      {t(
                        "Open Full Provider Studio & List Skill",
                        "اپنی سروس شامل کریں اور تمام کام دیکھیں",
                      )}
                      <ArrowRight className="size-3.5" />
                    </Link>
                    <Link
                      href="/dashboard"
                      className="grid size-11 place-items-center rounded-full border border-[var(--line-strong)] bg-paper text-teal hover:bg-teal-soft"
                      aria-label="Wallet"
                    >
                      <Wallet className="size-4" />
                    </Link>
                  </div>
                </motion.div>
              ) : broadcast ? (
                /* LIVE INCOMING BIDS RADAR (inDrive Style) */
                <motion.div
                  key="live-broadcast"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="mt-4 grid gap-3.5"
                >
                  <div className="flex items-start justify-between gap-2 rounded-2xl bg-teal p-4 text-white">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-volt">
                        <Radar className="size-3.5 animate-spin" />
                        <span>
                          {t(
                            `Broadcasting in ${broadcast.city}`,
                            `${broadcast.city} میں ماہرین کو بھیجا جا رہا ہے`,
                          )}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold leading-snug">
                        {broadcast.title}
                      </p>
                      <p className="mt-1 text-xs text-white/75">
                        {t("Your offer:", "آپ کی آفر:")}{" "}
                        <strong className="text-volt">
                          {formatPkrAmount(broadcast.offerPkr, lang)}
                        </strong>{" "}
                        · {broadcast.paymentMethod}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearBroadcast}
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                      aria-label="Cancel request"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  {/* Raise / Adjust Live Fare Bar */}
                  <div className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-paper px-3.5 py-2.5">
                    <span className="text-xs font-bold text-muted">
                      {t("Adjust offer live:", "ریٹ کم یا زیادہ کریں:")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateBroadcastPrice(-100)}
                        className="rounded-lg border border-[var(--line-strong)] bg-white px-2.5 py-1 text-xs font-bold text-ink hover:border-teal cursor-pointer"
                      >
                        -100
                      </button>
                      <button
                        type="button"
                        onClick={() => updateBroadcastPrice(100)}
                        className="rounded-lg border border-[var(--line-strong)] bg-white px-2.5 py-1 text-xs font-bold text-teal hover:bg-teal-soft cursor-pointer"
                      >
                        +100
                      </button>
                      <button
                        type="button"
                        onClick={() => updateBroadcastPrice(250)}
                        className="rounded-lg bg-volt px-2.5 py-1 text-xs font-bold text-volt-ink cursor-pointer"
                      >
                        +250
                      </button>
                    </div>
                  </div>

                  {/* Incoming Provider Bids */}
                  <div className="grid gap-2.5">
                    {broadcast.bids.length === 0 ? (
                      <div className="grid place-items-center gap-2 rounded-2xl border border-dashed border-[var(--line-strong)] py-8 text-center">
                        <span className="relative flex size-10 items-center justify-center">
                          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-teal/25" />
                          <Radar className="size-6 text-teal" />
                        </span>
                        <p className="text-xs font-bold text-ink">
                          {t(
                            "Notifying verified nearby & online pros…",
                            "قریبی تصدیق شدہ ماہرین کو اطلاع دی جا رہی ہے…",
                          )}
                        </p>
                      </div>
                    ) : (
                      <AnimatePresence>
                        {broadcast.bids.map((bid) => (
                          <motion.article
                            key={bid.id}
                            initial={{ opacity: 0, y: 16, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                            className="rounded-2xl border border-[var(--line-strong)] bg-[#faf8f3] p-3.5 shadow-2xs"
                          >
                            <div className="flex items-start justify-between gap-2.5">
                              <div className="flex items-start gap-2.5">
                                <div
                                  className="grid size-10 shrink-0 place-items-center rounded-xl font-display text-xs font-bold"
                                  style={{
                                    backgroundColor: bid.avatarBg,
                                    color: bid.avatarText,
                                  }}
                                >
                                  {bid.initials}
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <p className="text-sm font-bold text-ink">
                                      {lang === "ur"
                                        ? bid.providerNameUr
                                        : bid.providerName}
                                    </p>
                                    <BadgeCheck className="size-3.5 text-emerald" />
                                  </div>
                                  <p className="flex items-center gap-2 text-[11px] text-muted">
                                    <span className="inline-flex items-center gap-0.5 font-bold text-ink">
                                      <Star className="size-3 fill-amber text-amber" />
                                      {bid.rating}
                                    </span>
                                    <span>· {bid.completedJobs} jobs</span>
                                    <span className="inline-flex items-center gap-0.5 text-teal font-semibold">
                                      <Clock className="size-3" />
                                      {pick(bid.etaText)}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <div className="text-right">
                                <p className="font-display text-base font-extrabold text-teal">
                                  {formatPkrAmount(bid.offerPkr, lang)}
                                </p>
                                <span
                                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                    bid.isExactMatch
                                      ? "bg-emerald-soft text-emerald"
                                      : "bg-amber-soft text-amber"
                                  }`}
                                >
                                  {bid.isExactMatch
                                    ? t("Matched Price", "آپ کے ریٹ پر تیار")
                                    : t("Counter-Offer", "کاؤنٹر آفر")}
                                </span>
                              </div>
                            </div>

                            <p className="mt-2 text-xs text-muted">
                              {pick(bid.note)}
                            </p>

                            <div className="mt-2.5 flex gap-2">
                              <button
                                type="button"
                                onClick={() => acceptIncomingBid(bid)}
                                className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal px-3 text-xs font-bold text-white hover:bg-teal-2 cursor-pointer"
                              >
                                <Check className="size-3.5" />
                                {t("Accept & Hire Now", "منظور کریں اور بک کریں")}
                              </button>
                            </div>
                          </motion.article>
                        ))}
                      </AnimatePresence>
                    )}
                  </div>
                </motion.div>
              ) : (
                /* TAKER REQUEST & PRICE STUDIO FORM */
                <motion.form
                  key="taker-form"
                  onSubmit={handleBroadcastSubmit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="mt-4 grid gap-3.5"
                >
                  {/* Category Quick Selector */}
                  <div>
                    <label className="text-xs font-bold text-ink">
                      {t("1. What service do you need?", "1. آپ کو کون سی سروس چاہیے؟")}
                    </label>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {selectableCategories.map((c) => {
                        const active = cat === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setCat(c.id);
                              setOfferPkr(c.suggestedPrice);
                              setUrgent(c.kind === "urgent");
                              if (c.kind === "digital") setCity("Remote");
                              else if (city === "Remote") setCity("Lahore");
                            }}
                            className={`flex flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-center text-[11px] font-bold transition-all cursor-pointer ${
                              active
                                ? "border-teal bg-teal text-white shadow-2xs"
                                : "border-[var(--line)] bg-[#faf8f3] text-ink hover:border-teal"
                            }`}
                          >
                            <CategoryIcon category={c.id} className="size-4" />
                            <span className="line-clamp-1">{pick(c.short)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Urgency & City */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <span className="block text-xs font-bold text-ink">
                        {t("Urgency", "وقت")}
                      </span>
                      <div className="mt-1.5 flex rounded-xl border border-[var(--line)] bg-paper p-0.5">
                        <button
                          type="button"
                          onClick={() => setUrgent(true)}
                          className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            urgent
                              ? "bg-coral text-white"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          {t("⚡ Urgent", "⚡ فوری")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setUrgent(false)}
                          className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            !urgent
                              ? "bg-teal text-white"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          {t("Flexible", "معمول")}
                        </button>
                      </div>
                    </div>

                    <label className="block text-xs font-bold text-ink">
                      {t("City / Mode", "شہر / موڈ")}
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 min-h-9 w-full rounded-xl border border-[var(--line-strong)] bg-white px-2.5 text-xs font-semibold text-ink outline-none focus:border-teal"
                      >
                        {citiesList
                          .filter((c) => c.id !== "All")
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {lang === "ur" ? c.ur : c.en}
                            </option>
                          ))}
                      </select>
                    </label>
                  </div>

                  {/* Plain-language task */}
                  <label className="block text-xs font-bold text-ink">
                    {t(
                      "2. Briefly describe the task",
                      "2. مختصر تفصیل لکھیں",
                    )}
                    <input
                      type="text"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      placeholder={t(
                        "e.g. UPS wiring check, kitchen tap leak, or edit 2 Reels…",
                        "مثلاً بریکر خراب ہے، نل لیک ہے، یا ویڈیو ایڈٹ کرنی ہے…",
                      )}
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3.5 text-sm font-normal text-ink outline-none focus:border-teal focus:bg-white"
                    />
                  </label>

                  {/* Your Price Offer Stepper */}
                  <div className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-ink">
                        {t("3. Offer your fair price", "3. اپنی مرضی کا ریٹ مقرر کریں")}
                      </span>
                      <div className="flex gap-1">
                        {(["Cash", "Raast", "JazzCash"] as const).map((pm) => (
                          <button
                            key={pm}
                            type="button"
                            onClick={() => setPaymentMethod(pm)}
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                              paymentMethod === pm
                                ? "bg-teal text-white"
                                : "bg-white text-muted"
                            }`}
                          >
                            {pm === "Cash" ? t("Cash", "نقد") : pm}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setOfferPkr((p) =>
                            Math.max(400, p - (p >= 2500 ? 250 : 100)),
                          )
                        }
                        className="grid size-10 place-items-center rounded-xl border border-[var(--line-strong)] bg-white text-ink hover:border-teal cursor-pointer"
                        aria-label="Lower offer"
                      >
                        <Minus className="size-4" />
                      </button>

                      <motion.span
                        key={offerPkr}
                        initial={{ scale: 0.94 }}
                        animate={{ scale: 1 }}
                        className="font-display text-2xl font-extrabold text-teal"
                      >
                        {formatPkrAmount(offerPkr, lang)}
                      </motion.span>

                      <button
                        type="button"
                        onClick={() =>
                          setOfferPkr((p) => p + (p >= 2500 ? 250 : 100))
                        }
                        className="grid size-10 place-items-center rounded-xl border border-[var(--line-strong)] bg-white text-ink hover:border-teal cursor-pointer"
                        aria-label="Raise offer"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>

                  <MagneticButton type="submit" variant="primary" className="w-full">
                    {t(
                      "See Live Offers from Verified Pros",
                      "تصدیق شدہ ماہرین سے لائیو آفرز لیں",
                    )}
                    <ArrowRight className="size-4" />
                  </MagneticButton>

                  <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
                    <ShieldCheck className="size-3.5 text-emerald" />
                    {t(
                      "Free to post · Compare ratings & ETA before accepting",
                      "مفت پوسٹ کریں · ریٹنگ اور وقت دیکھ کر انتخاب کریں",
                    )}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
