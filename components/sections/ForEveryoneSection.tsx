"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeftRight,
  BadgeCheck,
  GraduationCap,
  HeartHandshake,
  KeyRound,
  Languages,
  ShieldCheck,
  Store,
  Wallet,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n, type BiText } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

type PersonaStory = {
  id: string;
  tabLabel: BiText;
  icon: typeof GraduationCap;
  headline: BiText;
  story: BiText;
  asTaker: BiText;
  asProvider: BiText;
  highlightBadge: BiText;
};

const personas: PersonaStory[] = [
  {
    id: "students",
    tabLabel: { en: "Students & Gen-Z", ur: "طلبہ اور نوجوان" },
    icon: GraduationCap,
    headline: {
      en: "Turn night-owl coding or video editing into tuition money — hire help when deadlines hit.",
      ur: "رات کو ویڈیو ایڈیٹنگ یا کوڈنگ سے اپنی فیس کمائیں — اور ضرورت پڑنے پر ماہر کی مدد لیں۔",
    },
    story: {
      en: "No waiting months for international freelance rankings. Sell Reels editing, React fixes, graphic design, or exam tutoring locally & remotely with same-day Raast/JazzCash payouts.",
      ur: "ریلز ایڈیٹنگ، گرافک ڈیزائن، کوڈنگ یا ٹیوشن کی خدمات دیں اور اسی دن راست یا جاز کیش میں کمائی حاصل کریں۔",
    },
    asTaker: {
      en: "Hires laptop repair tech, room cleaner, or calculus crash-prep tutor.",
      ur: "لیپ ٹاپ مرمت، کمرے کی صفائی یا امتحانی تیاری کے لیے ٹیوٹر بک کرتے ہیں۔",
    },
    asProvider: {
      en: "Earns PKR 25k–80k/mo editing Reels, building websites, or designing posters.",
      ur: "ویڈیو ایڈیٹنگ، ویب ڈیولپمنٹ اور ڈیزائننگ سے ماہانہ بہترین آمدن کماتے ہیں۔",
    },
    highlightBadge: { en: "Instant Raast & JazzCash", ur: "فوری جاز کیش اور راست" },
  },
  {
    id: "elders",
    tabLabel: { en: "Seniors & Families", ur: "بزرگ اور فیملیز" },
    icon: HeartHandshake,
    headline: {
      en: "Big clear text, Urdu support, and CNIC-verified helpers you can welcome home with peace of mind.",
      ur: "بڑے واضح حروف، اردو زبان، اور شناختی کارڈ سے تصدیق شدہ قابلِ اعتماد کاریگر۔",
    },
    story: {
      en: "No complicated menus or hidden call-center charges. Tap A+ Easy View, switch to اردو, pick Electrician, Plumber, or Female Cleaning Crew, and verify arrival with a simple 4-digit Safety PIN.",
      ur: "کسی پیچیدہ فارم کے بغیر، اردو اور بڑے حروف والے موڈ میں الیکٹریشن، پلمبر یا خواتین صفائی اسٹاف کو مناسب ریٹ پر بلائیں۔",
    },
    asTaker: {
      en: "Books urgent plumber, AC technician, or verified female house-cleaning team.",
      ur: "فوری پلمبر، اے سی کاریگر یا تصدیق شدہ خواتین صفائی ٹیم گھر بلاتے ہیں۔",
    },
    asProvider: {
      en: "Retired teachers & elders mentor neighbourhood kids in spoken English, Urdu, or Maths.",
      ur: "ریٹائرڈ اساتذہ اور بزرگ بچوں کو آن لائن یا گھر پر تعلیم دے کر باعزت روزگار کماتے ہیں۔",
    },
    highlightBadge: { en: "A+ Easy View + 4-Digit Safety PIN", ur: "بڑا خط + حفاظتی پن کوڈ" },
  },
  {
    id: "ustads",
    tabLabel: { en: "Skilled Ustads & Pros", ur: "ہنرمند استاد اور کاریگر" },
    icon: Wrench,
    headline: {
      en: "No English resume needed. Switch to اردو, see nearby jobs with clear PKR rates, and counter in one tap.",
      ur: "انگریزی سی وی کی ضرورت نہیں — اردو میں قریبی کام دیکھیں اور ایک کلک میں اپنا ریٹ دیں۔",
    },
    story: {
      en: "Stop giving 35% cuts to middleman contractors. Electricians, plumbers, AC mechanics, carpenters, and cleaners keep their hard-earned money and build a permanent 5-star reputation.",
      ur: "ٹھیکیداروں کو بھاری کمیشن دینے کے بجائے براہِ راست گاہک سے مناسب ریٹ طے کریں اور اپنی 5 اسٹار پہچان بنائیں۔",
    },
    asTaker: {
      en: "Hires a graphic designer for shop signboard or tutor for their children.",
      ur: "اپنی دکان کے بورڈ ڈیزائن یا بچوں کی پڑھائی کے لیے ٹیوٹر حاصل کرتے ہیں۔",
    },
    asProvider: {
      en: "Accepts 3–6 nearby urgent calls daily with zero phone-tag and direct Cash/Raast pay.",
      ur: "روزانہ قریبی علاقوں سے 3 تا 6 فوری آرڈرز قبول کر کے نقد یا راست ادائیگی لیتے ہیں۔",
    },
    highlightBadge: { en: "100% Urdu Interface + Cash/Raast", ur: "مکمل اردو + نقد یا راست" },
  },
  {
    id: "shops",
    tabLabel: { en: "Shops & Small Businesses", ur: "دکاندار اور کاروبار" },
    icon: Store,
    headline: {
      en: "Fix your shop's tripped AC at noon — hire a Shopify fixer and Reel editor by evening.",
      ur: "دوپہر کو دکان کا اے سی ٹھیک کروائیں — شام کو آن لائن اسٹور اور ریل ایڈیٹر بک کریں۔",
    },
    story: {
      en: "One workspace for both physical maintenance and digital growth. Compare real ratings, negotiate fair budgets in real time, and re-hire your favorite pros in seconds.",
      ur: "دکان کی مرمت سے لے کر سوشل میڈیا اور ویب سائٹ تک، ہر کام کے لیے تصدیق شدہ ماہرین ایک ہی جگہ۔",
    },
    asTaker: {
      en: "Hires emergency electricians, deep cleaners, Shopify developers & brand designers.",
      ur: "ایمرجنسی الیکٹریشن، صفائی عملہ، ویب ڈیولپر اور ڈیزائنر فوری ہائر کرتے ہیں۔",
    },
    asProvider: {
      en: "Local studios & technicians list specialized B2B repair or creative packages.",
      ur: "اپنے کاروبار کی خصوصی مرمت یا ڈیزائن سروسز بھی مارکیٹ میں پیش کرتے ہیں۔",
    },
    highlightBadge: { en: "Doorstep + Digital in One App", ur: "مقامی اور آن لائن ایک ہی جگہ" },
  },
];

export function ForEveryoneSection() {
  const [activeId, setActiveId] = useState("students");
  const { t, pick } = useI18n();
  const { setRoleMode } = useMarketplace();
  const reduce = useReducedMotion();

  const current = personas.find((p) => p.id === activeId) ?? personas[0];

  const steps = [
    {
      icon: Languages,
      num: "01",
      title: {
        en: "Pick or Post in English / اردو",
        ur: "انگلش یا اردو میں سروس منتخب کریں",
      },
      body: {
        en: "Browse verified Fiverr-style service cards or broadcast an urgent need in plain words.",
        ur: "ماہرین کے کارڈز دیکھیں یا اپنی فوری ضرورت سادہ الفاظ میں پوسٹ کریں۔",
      },
    },
    {
      icon: ArrowLeftRight,
      num: "02",
      title: {
        en: "Agree on a Fair PKR Price",
        ur: "باہمی رضامندی سے مناسب ریٹ طے کریں",
      },
      body: {
        en: "Like inDrive, offer your budget and compare real-time acceptances or counter-offers with ETA.",
        ur: "اپنی مرضی کا ریٹ دیں اور ماہرین کی لائیو آفرز، ریٹنگ اور آمد کا وقت دیکھ کر انتخاب کریں۔",
      },
    },
    {
      icon: KeyRound,
      num: "03",
      title: {
        en: "CNIC Trust & 4-Digit Safety PIN",
        ur: "شناختی کارڈ تصدیق اور 4 ہندسوں کا پن",
      },
      body: {
        en: "Every member is verified. Share your 4-digit PIN when the pro arrives at your door or starts.",
        ur: "ہر ممبر تصدیق شدہ ہے۔ کاریگر کے پہنچنے پر 4 ہندسوں کا حفاظتی پن کوڈ شیئر کریں۔",
      },
    },
    {
      icon: Wallet,
      num: "04",
      title: {
        en: "Instant Pay & Dual-Role Flip",
        ur: "فوری ادائیگی اور دوہرا اکاؤنٹ",
      },
      body: {
        en: "Settle via Cash, Raast, JazzCash, or EasyPaisa — and flip into Provider Mode anytime to earn.",
        ur: "نقد، راست یا جاز کیش سے ادائیگی کریں — اور جب چاہیں خود فراہم کنندہ بن کر کمائیں۔",
      },
    },
  ];

  return (
    <section
      id="for-everyone"
      className="border-t border-[var(--line)] bg-paper/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-teal">
            <ShieldCheck className="size-3.5 text-emerald" />
            {t("Designed for Everyone", "ہر عمر اور ہر طبقے کے لیے")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t(
              "One account. Two roles. Built for every generation.",
              "ایک اکاؤنٹ۔ دو کردار۔ ہر انسان کے لیے آسان۔",
            )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t(
              "Every registered FlexiWork user is both a Service Taker and a Service Provider — switch anytime without creating a second account.",
              "فلیکسی ورک پر ہر رجسٹرڈ صارف بیک وقت خدمت حاصل کرنے والا بھی ہے اور خدمت فراہم کر کے کمانے والا بھی۔",
            )}
          </p>
        </Reveal>

        {/* Persona Switcher Tabs */}
        <LayoutGroup id="persona-tabs">
          <div
            className="mt-7 flex flex-wrap gap-2"
            role="tablist"
            aria-label={t("Who uses FlexiWork", "فلیکسی ورک کن کے لیے ہے")}
          >
            {personas.map((p) => {
              const Icon = p.icon;
              const active = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(p.id)}
                  className={`relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors sm:text-sm cursor-pointer ${
                    active ? "text-white" : "text-ink hover:text-teal"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId={reduce ? undefined : "persona-active-pill"}
                      className="absolute inset-0 rounded-full bg-teal shadow-xs"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full border border-[var(--line-strong)] bg-white" />
                  )}
                  <Icon className="relative z-10 size-4" />
                  <span className="relative z-10">{pick(p.tabLabel)}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Active Persona Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-6 grid gap-6 rounded-[2rem] border border-[var(--line-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-volt px-3 py-1 text-xs font-extrabold text-volt-ink">
                <BadgeCheck className="size-3.5" />
                {pick(current.highlightBadge)}
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
                {pick(current.headline)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {pick(current.story)}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <MagneticButton
                  href="/#marketplace"
                  variant="primary"
                  onClick={() => setRoleMode("taker")}
                >
                  {t("Try as Service Taker", "بطور کسٹمر آزمائیں")}
                </MagneticButton>
                <MagneticButton
                  href="/#marketplace"
                  variant="ghost"
                  onClick={() => setRoleMode("provider")}
                >
                  {t("Try as Service Provider", "بطور فراہم کنندہ آزمائیں")}
                </MagneticButton>
              </div>
            </div>

            {/* Dual Role Split Box */}
            <div className="grid gap-3.5 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--line)] bg-[#faf8f3] p-4">
                <span className="inline-block rounded-full bg-teal-soft px-2.5 py-0.5 text-[11px] font-extrabold text-teal">
                  {t("Role 1 · Service Taker", "کردار 1 · خدمت حاصل کریں")}
                </span>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {pick(current.asTaker)}
                </p>
              </div>

              <div className="rounded-2xl border border-teal/20 bg-teal p-4 text-white">
                <span className="inline-block rounded-full bg-volt px-2.5 py-0.5 text-[11px] font-extrabold text-volt-ink">
                  {t("Role 2 · Service Provider", "کردار 2 · ہنر سے کمائیں")}
                </span>
                <p className="mt-2 text-sm font-semibold text-white/95">
                  {pick(current.asProvider)}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4-Step How It Works Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.num}
                delay={idx * 0.06}
                className="rounded-3xl border border-[var(--line)] bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl bg-teal-soft text-teal">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-teal/20">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-extrabold text-ink">
                  {pick(step.title)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {pick(step.body)}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
