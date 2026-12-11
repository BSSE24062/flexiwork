"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wallet,
} from "lucide-react";
import { PopBox, Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { formatPkrAmount } from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";
import { springPop } from "@/lib/motion";

export function DashboardView() {
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    profile,
    toggleProviderOnline,
    verifyUserCnic,
    myPostedListings,
    removeMyService,
    activeOrder,
    setOrderDrawerOpen,
    withdrawEarnings,
  } = useMarketplace();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Unified Member Identity Card */}
      <Reveal className="card-cute rounded-[2.2rem] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <div className="grid size-16 place-items-center rounded-2xl bg-butter font-display text-xl font-extrabold text-[#7c4200]">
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
                    {t("100% Verified Member", "تصدیق شدہ ممبر")}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={verifyUserCnic}
                    className="rounded-full bg-butter px-3 py-1 text-xs font-extrabold text-[#7c4200] cursor-pointer"
                  >
                    {t("Verify CNIC", "شناختی کارڈ تصدیق کریں")}
                  </button>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">
                {t(
                  `${profile.city} · Get any kind of job & get any service in one verified account`,
                  `${profile.city} · ایک ہی تصدیق شدہ اکاؤنٹ سے ہر قسم کی جاب اور سروس حاصل کریں`,
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <MagneticButton
              href="/#marketplace"
              variant={roleMode === "taker" ? "primary" : "ghost"}
              onClick={() => setRoleMode("taker")}
            >
              <Search className="size-4" />
              {t("Get Any Service", "سروس تلاش کریں")}
            </MagneticButton>
            <MagneticButton
              href="/#marketplace"
              variant="coral"
              onClick={() => setRoleMode("provider")}
            >
              <PlusCircle className="size-4" />
              {t("Post Service / Get Job", "نئی سروس لگائیں")}
            </MagneticButton>
          </div>
        </div>

        {/* 4 Cute Pastel Metric Tiles with Scroll Pop */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <PopBox delay={0.02} className="rounded-3xl border border-emerald/25 bg-emerald-soft/75 p-4">
            <p className="text-xs font-bold text-emerald">
              {t("Provider Wallet Balance", "فراہم کنندہ والٹ بیلنس")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {formatPkrAmount(profile.earnedPkr, lang)}
            </p>
            <div className="mt-3 flex gap-1.5">
              {(["Raast", "JazzCash", "EasyPaisa"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={profile.earnedPkr <= 0}
                  onClick={() => withdrawEarnings(m)}
                  className="rounded-xl bg-white px-2.5 py-1 text-[11px] font-extrabold text-emerald shadow-2xs hover:bg-emerald hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  {m}
                </button>
              ))}
            </div>
          </PopBox>

          <PopBox delay={0.07} className="rounded-3xl border border-amber/25 bg-butter/65 p-4">
            <p className="text-xs font-bold text-[#7c4200]">
              {t("My Posted Services", "میری پوسٹ کردہ خدمات")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {myPostedListings.length}
            </p>
            <button
              type="button"
              onClick={toggleProviderOnline}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7c4200] cursor-pointer"
            >
              <span
                className={`size-2 rounded-full ${
                  profile.providerOnline ? "bg-emerald" : "bg-muted"
                }`}
              />
              {profile.providerOnline
                ? t("Visible & Online", "آن لائن اور دستیاب")
                : t("Paused — tap to enable", "آف لائن — فعال کریں")}
            </button>
          </PopBox>

          <PopBox delay={0.12} className="rounded-3xl border border-[var(--line)] bg-sky/75 p-4">
            <p className="text-xs font-bold text-[#035388]">
              {t("Services Booked", "بک کی گئی خدمات")}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {profile.bookedAsTaker}
            </p>
            <p className="mt-3 text-xs font-semibold text-muted">
              {t("Total spent:", "کل خرچ:")}{" "}
              <strong className="text-ink">
                {formatPkrAmount(profile.spentPkr, lang)}
              </strong>
            </p>
          </PopBox>

          <PopBox delay={0.17} className="rounded-3xl border border-[var(--line)] bg-lavender/75 p-4">
            <p className="text-xs font-bold text-[#4c1d95]">
              {t("Verified Trust Score", "تصدیق شدہ ریٹنگ")}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-display text-xl font-extrabold text-ink">
              <ShieldCheck className="size-5 text-emerald" />
              4.98 ★
            </p>
            <p className="mt-3 text-xs font-semibold text-muted">
              {t("All users verified · Safety PIN active", "تمام صارفین تصدیق شدہ")}
            </p>
          </PopBox>
        </div>
      </Reveal>

      {/* Active Booking Banner */}
      {activeOrder ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={springPop}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-coral/30 bg-coral-soft p-5"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-coral text-white">
              <Activity className="size-5" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-coral">
                {t("Active Booking", "جاری بکنگ")} · {activeOrder.id}
              </p>
              <p className="font-display text-base font-extrabold text-ink">
                {pick(activeOrder.title)} —{" "}
                {formatPkrAmount(activeOrder.agreedPkr, lang)}
              </p>
            </div>
          </div>

          <MagneticButton
            variant="coral"
            onClick={() => setOrderDrawerOpen(true)}
          >
            {t("Open Booking & Chat", "بکنگ اور چیٹ کھولیں")}
            <ArrowUpRight className="size-4" />
          </MagneticButton>
        </motion.div>
      ) : null}

      {/* My Posted Services & Quick Discovery */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <PopBox delay={0.04} className="card-cute rounded-[2rem] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-ink">
              {t("Services You Added to FlexiWork", "آپ کی شامل کردہ خدمات")}
            </h2>
            <Wallet className="size-4 text-coral" />
          </div>

          {myPostedListings.length > 0 ? (
            <div className="mt-4 grid gap-3">
              {myPostedListings.map((srv) => (
                <div
                  key={srv.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald/30 bg-emerald-soft/50 p-4"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald">
                      <CheckCircle2 className="size-3.5" />
                      {t("Live in Verified Directory", "تصدیق شدہ فہرست میں لائیو")}
                    </span>
                    <p className="mt-0.5 text-sm font-extrabold text-ink">
                      {pick(srv.title)}
                    </p>
                    <p className="text-xs font-bold text-teal">
                      {formatPkrAmount(srv.startingPrice, lang)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeMyService(srv.id)}
                    className="grid size-9 place-items-center rounded-full bg-white text-muted hover:text-coral cursor-pointer"
                    title={t("Remove", "ہٹائیں")}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[#fffdf9] p-6 text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-coral">
                <Sparkles className="size-4" />
                {t("Get any kind of job — share your skill!", "اپنا ہنر پوسٹ کریں اور ہر قسم کا کام پائیں!")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t(
                  "Post any service you offer — Electrician, Barista, Cashier, Plumber, Cleaner, or Freelance Video Editing & Programming — and appear live immediately.",
                  "کوئی بھی سروس پوسٹ کریں — الیکٹریشن، بارسٹا، کیشیئر، پلمبر یا فری لانس ویڈیو ایڈیٹنگ و پروگرامنگ — اور فوراً فہرست میں شامل ہوں۔",
                )}
              </p>
              <MagneticButton
                href="/#marketplace"
                variant="coral"
                className="mt-4 min-h-10 text-xs"
                onClick={() => setRoleMode("provider")}
              >
                <PlusCircle className="size-4" />
                {t("Post My First Service", "میری پہلی سروس پوسٹ کریں")}
              </MagneticButton>
            </div>
          )}
        </PopBox>

        <PopBox delay={0.1} className="card-cute rounded-[2rem] p-6">
          <h2 className="font-display text-lg font-extrabold text-ink">
            {t("Need Any Service Right Now?", "ابھی کسی بھی خدمت کی ضرورت ہے؟")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {t(
              "All users are verified. Search local pros, café/store staff, or freelance talent, compare ★ reviews & ratings, and tap Continue.",
              "تمام صارفین تصدیق شدہ ہیں۔ مقامی کاریگر، کیفے/اسٹور اسٹاف یا فری لانس ماہرین تلاش کریں اور ریویوز دیکھ کر بک کریں۔",
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <MagneticButton
              href="/explore"
              variant="primary"
              onClick={() => setRoleMode("taker")}
            >
              <Search className="size-4" />
              {t("Search Verified Pros", "تصدیق شدہ ماہرین تلاش کریں")}
            </MagneticButton>
          </div>
        </PopBox>
      </div>
    </div>
  );
}
