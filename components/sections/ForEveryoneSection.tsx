"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  PlusCircle,
  Search,
  Star,
  Store,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n, type BiText } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

type PersonaStory = {
  id: string;
  emoji: string;
  tint: string;
  accent: string;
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
    emoji: "🎓",
    tint: "#efeafe",
    accent: "#4c1d95",
    tabLabel: { en: "Students & Gen-Z", ur: "طلبہ اور نوجوان" },
    icon: GraduationCap,
    headline: {
      en: "Post your video editing, coding, or tutoring skill today — hire top-rated help whenever deadlines hit!",
      ur: "اپنی ویڈیو ایڈیٹنگ، کوڈنگ یا ٹیوشن کی سروس پوسٹ کریں — اور ضرورت پڑنے پر بہترین ریٹنگ والے ماہر بک کریں!",
    },
    story: {
      en: "Your service card goes live in the directory right away. As you collect 5★ reviews, more people pick you — and you can withdraw straight to JazzCash or Raast.",
      ur: "آپ کی سروس فوراً فہرست میں شامل ہو جاتی ہے۔ 5 اسٹار ریویوز کے ساتھ مزید گاہک آپ کو منتخب کرتے ہیں۔",
    },
    asTaker: {
      en: "Searches & picks the highest-rated laptop fixer, room cleaner, or exam tutor.",
      ur: "بہترین ریویوز دیکھ کر لیپ ٹاپ مرمت، صفائی یا ٹیوٹر کا انتخاب کرتے ہیں۔",
    },
    asProvider: {
      en: "Directly posts Reels editing, React/Python coding, or poster design services.",
      ur: "براہِ راست اپنی ویڈیو ایڈیٹنگ، کوڈنگ یا ڈیزائننگ سروس پوسٹ کر کے کماتے ہیں۔",
    },
    highlightBadge: { en: "Post Skill in 30 Seconds", ur: "30 سیکنڈ میں سروس پوسٹ کریں" },
  },
  {
    id: "elders",
    emoji: "💛",
    tint: "#fff2cc",
    accent: "#8a4b00",
    tabLabel: { en: "Seniors & Families", ur: "بزرگ اور فیملیز" },
    icon: HeartHandshake,
    headline: {
      en: "Large clear text, friendly Urdu, and real family reviews so you always pick someone trustworthy.",
      ur: "واضح بڑے حروف، آسان اردو اور فیملیز کے اصلی ریویوز — تاکہ آپ ہمیشہ قابلِ اعتماد فرد چنیں۔",
    },
    story: {
      en: "Just search 'Electrician', 'Plumber', or 'Cleaner', read genuine 5★ reviews from other families, and tap Continue. Every pro is CNIC-verified.",
      ur: "صرف الیکٹریشن، پلمبر یا صفائی تلاش کریں، دیگر فیملیز کے اصلی ریویوز پڑھیں اور آگے بڑھیں۔",
    },
    asTaker: {
      en: "Finds top-reviewed electricians, plumbers & verified female home-cleaning crews.",
      ur: "سب سے بہترین ریویوز والے الیکٹریشن، پلمبر اور خواتین صفائی اسٹاف بک کرتے ہیں۔",
    },
    asProvider: {
      en: "Retired teachers & mentors post spoken English, Urdu, or academic lessons.",
      ur: "ریٹائرڈ اساتذہ بچوں کی تعلیم کے لیے اپنی ٹیوشن سروس پوسٹ کرتے ہیں۔",
    },
    highlightBadge: { en: "A+ Easy View + Verified Reviews", ur: "بڑا خط + اصلی ریویوز" },
  },
  {
    id: "ustads",
    emoji: "🔧",
    tint: "#dff8ee",
    accent: "#0b6b46",
    tabLabel: { en: "Skilled Ustads & Pros", ur: "ہنرمند استاد اور کاریگر" },
    icon: Wrench,
    headline: {
      en: "Directly post your craft in اردو or English — let your 5-star reviews win customers for you!",
      ur: "اردو یا انگلش میں سیدھا اپنا ہنر پوسٹ کریں — آپ کے 5 اسٹار ریویوز خود گاہک لائیں گے!",
    },
    story: {
      en: "Electricians, plumbers, AC technicians, and cleaners list their service directly with zero middleman cuts and build a lasting reputation.",
      ur: "الیکٹریشن، پلمبر اور اے سی کاریگر بغیر کسی ٹھیکیدار کمیشن کے اپنی سروس خود فہرست میں لگاتے ہیں۔",
    },
    asTaker: {
      en: "Searches for a top-rated graphic designer for shop banners or a home tutor.",
      ur: "اپنی دکان کے ڈیزائن یا بچوں کے ٹیوٹر کے لیے بہترین ماہر تلاش کرتے ہیں۔",
    },
    asProvider: {
      en: "Posts electrical, plumbing, or AC repair service and gets booked directly.",
      ur: "اپنی بجلی، پلمبنگ یا اے سی سروس پوسٹ کر کے براہِ راست بکنگز حاصل کرتے ہیں۔",
    },
    highlightBadge: { en: "Direct Listing · Zero Middleman", ur: "براہِ راست سروس · بغیر کمیشن ایجنٹ" },
  },
  {
    id: "shops",
    emoji: "🏪",
    tint: "#ffede8",
    accent: "#b93815",
    tabLabel: { en: "Shops & Small Businesses", ur: "دکاندار اور کاروبار" },
    icon: Store,
    headline: {
      en: "Search, compare verified ratings, and book both urgent shop maintenance and digital pros.",
      ur: "دکان کی فوری مرمت ہو یا آن لائن کام — ریٹنگز کا موازنہ کریں اور بہترین ماہر بک کریں۔",
    },
    story: {
      en: "From fixing a shop inverter AC in 20 minutes to hiring a 4.99★ Shopify programmer or Reels editor — everything works through one clean flow.",
      ur: "اے سی مرمت سے لے کر ویب سائٹ اور سوشل میڈیا ویڈیوز تک، ہر سروس ایک ہی آسان طریقے سے۔",
    },
    asTaker: {
      en: "Picks top-rated AC technicians, electricians, developers & brand designers.",
      ur: "اعلیٰ ریٹنگ والے اے سی کاریگر، ویب ڈیولپر اور ڈیزائنر منتخب کرتے ہیں۔",
    },
    asProvider: {
      en: "Local studios & repair shops post their own specialized services to gain clients.",
      ur: "اپنے کاروبار کی خصوصی خدمات بھی ڈائریکٹری میں شامل کر کے نئے گاہک پاتے ہیں۔",
    },
    highlightBadge: { en: "Local + Digital in One Directory", ur: "مقامی اور آن لائن ایک ہی فہرست میں" },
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
      icon: Search,
      tint: "#e3f2ff",
      color: "#035388",
      num: "01",
      title: {
        en: "Search Any Service",
        ur: "کوئی بھی سروس تلاش کریں",
      },
      body: {
        en: "Type what you need or tap a cute category pill — from Electrician & Plumber to Programmer & Video Editor.",
        ur: "اپنی ضرورت لکھیں یا کیٹیگری منتخب کریں — الیکٹریشن اور پلمبر سے پروگرامر تک۔",
      },
    },
    {
      icon: Star,
      tint: "#fff2cc",
      color: "#8a4b00",
      num: "02",
      title: {
        en: "Compare ★ Reviews & Ratings",
        ur: "ریویوز اور ★ ریٹنگ دیکھیں",
      },
      body: {
        en: "Find the best selection based on real customer reviews, star scores, completed jobs, and CNIC verification.",
        ur: "اصلی گاہکوں کے ریویوز، اسٹار ریٹنگ اور تجربے کی بنیاد پر بہترین ماہر چنیں۔",
      },
    },
    {
      icon: CheckCircle2,
      tint: "#dff8ee",
      color: "#0b6b46",
      num: "03",
      title: {
        en: "Tap Continue & Relax",
        ur: "آگے بڑھیں اور بکنگ مکمل کریں",
      },
      body: {
        en: "Confirm your timing and payment method, chat directly, and enjoy 4-digit Safety PIN peace of mind.",
        ur: "وقت اور ادائیگی کا طریقہ چنیں، براہِ راست چیٹ کریں اور حفاظتی پن سے بے فکر رہیں۔",
      },
    },
    {
      icon: PlusCircle,
      tint: "#ffede8",
      color: "#c2410c",
      num: "04",
      title: {
        en: "Or Post Your Own Service!",
        ur: "یا اپنی سروس خود پوسٹ کریں!",
      },
      body: {
        en: "Switch to Provider Mode anytime, directly post what service you offer, and see it added live right away.",
        ur: "فراہم کنندہ موڈ میں جائیں، اپنی سروس پوسٹ کریں اور فوراً ڈائریکٹری میں شامل ہو جائیں۔",
      },
    },
  ];

  return (
    <section
      id="for-everyone"
      className="border-t border-[var(--line)] bg-gradient-to-b from-[#fff9f0] to-[#f6fbf6] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Simple 4-Card Flow Visual */}
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-coral-soft px-3.5 py-1 text-xs font-extrabold text-coral">
            ✨ {t("Super Simple Flow", "نہایت آسان طریقہ کار")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t(
              "Search, check ★ reviews, and continue — or post your skill!",
              "تلاش کریں، ★ ریویوز دیکھیں اور آگے بڑھیں — یا اپنا ہنر پوسٹ کریں!",
            )}
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.num}
                delay={idx * 0.05}
                className="card-cute rounded-[1.9rem] p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="grid size-12 place-items-center rounded-2xl"
                    style={{ backgroundColor: step.tint, color: step.color }}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-paper px-2.5 py-0.5 font-display text-xs font-extrabold text-muted">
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

        {/* Built for Every Generation Showcase */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {t(
                "Loved by everyone — from campus students to grandparents",
                "طلبہ، نوجوانوں، بزرگوں اور کاریگروں — سب کے لیے یکساں آسان",
              )}
            </h3>
          </Reveal>

          <LayoutGroup id="persona-tabs">
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="tablist"
              aria-label={t("Who uses FlexiWork", "فلیکسی ورک کن کے لیے ہے")}
            >
              {personas.map((p) => {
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
                    <span className="relative z-10">{p.emoji}</span>
                    <span className="relative z-10">{pick(p.tabLabel)}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="card-cute mt-5 grid gap-6 rounded-[2.1rem] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold"
                  style={{
                    backgroundColor: current.tint,
                    color: current.accent,
                  }}
                >
                  <BadgeCheck className="size-3.5" />
                  {pick(current.highlightBadge)}
                </span>
                <h4 className="mt-4 font-display text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
                  {pick(current.headline)}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {pick(current.story)}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <MagneticButton
                    href="/#marketplace"
                    variant="primary"
                    onClick={() => setRoleMode("taker")}
                  >
                    {t("Search Top-Rated Pros", "بہترین ماہرین تلاش کریں")}
                  </MagneticButton>
                  <MagneticButton
                    href="/#marketplace"
                    variant="coral"
                    onClick={() => setRoleMode("provider")}
                  >
                    {t("Post Your Service", "اپنی سروس پوسٹ کریں")}
                  </MagneticButton>
                </div>
              </div>

              <div className="grid gap-3.5 lg:col-span-5">
                <div className="rounded-2xl border border-[var(--line)] bg-[#fffdf9] p-4">
                  <span className="inline-block rounded-full bg-butter px-3 py-0.5 text-[11px] font-extrabold text-[#7c4200]">
                    🔍 {t("As a Service Taker", "بطور خدمت حاصل کرنے والے")}
                  </span>
                  <p className="mt-2 text-sm font-bold text-ink">
                    {pick(current.asTaker)}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald/25 bg-emerald-soft/75 p-4">
                  <span className="inline-block rounded-full bg-emerald px-3 py-0.5 text-[11px] font-extrabold text-white">
                    ✨ {t("As a Service Provider", "بطور خدمت فراہم کرنے والے")}
                  </span>
                  <p className="mt-2 text-sm font-bold text-ink">
                    {pick(current.asProvider)}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
