"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  PlusCircle,
  Search,
  ShieldCheck,
  Star,
  Store,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { PopBox, Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n, type BiText } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";
import { springPop } from "@/lib/motion";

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
      en: "Work café Barista shifts or offer Freelance Editing & Programming — and hire verified help anytime!",
      ur: "کیفے بارسٹا شفٹس کریں یا فری لانس ویڈیو ایڈیٹنگ اور پروگرامنگ دیں — اور جب چاہیں تصدیق شدہ مدد لیں!",
    },
    story: {
      en: "This is the one verified platform to get any kind of job — evening barista/cashier shifts or remote freelance gigs — and get any service you need.",
      ur: "یہ وہ تصدیق شدہ پلیٹ فارم ہے جہاں آپ پارٹ ٹائم بارسٹا/کیشیئر جابز بھی کر سکتے ہیں اور فری لانس سروسز بھی دے سکتے ہیں۔",
    },
    asTaker: {
      en: "Searches & hires top-rated tutors, laptop programmers, or room cleaners.",
      ur: "بہترین ریویوز دیکھ کر ٹیوٹر، پروگرامر یا صفائی سروس بک کرتے ہیں۔",
    },
    asProvider: {
      en: "Posts café Barista, POS Cashier, Freelance Video Editing, or Programming skills.",
      ur: "بارسٹا، کیشیئر، فری لانس ویڈیو ایڈیٹنگ یا پروگرامنگ سروس پوسٹ کر کے کماتے ہیں۔",
    },
    highlightBadge: { en: "All Users Verified · Shifts + Freelance", ur: "تمام صارفین تصدیق شدہ · شفٹ + فری لانس" },
  },
  {
    id: "elders",
    emoji: "💛",
    tint: "#fff2cc",
    accent: "#8a4b00",
    tabLabel: { en: "Seniors & Families", ur: "بزرگ اور فیملیز" },
    icon: HeartHandshake,
    headline: {
      en: "Every single user is verified — welcome electricians, plumbers, and cleaners home with total peace of mind.",
      ur: "ہر صارف مکمل تصدیق شدہ ہے — بے فکر ہو کر الیکٹریشن، پلمبر اور صفائی اسٹاف گھر بلائیں۔",
    },
    story: {
      en: "Big clear text, Urdu support, and honest 5★ reviews from real families make choosing the safest verified helper effortless.",
      ur: "واضح بڑے حروف، آسان اردو اور فیملیز کے اصلی ریویوز کے ساتھ قابلِ اعتماد ماہر چننا بے حد آسان۔",
    },
    asTaker: {
      en: "Finds top-reviewed verified electricians, plumbers & female home-cleaning crews.",
      ur: "سب سے بہترین ریویوز والے تصدیق شدہ الیکٹریشن، پلمبر اور خواتین صفائی اسٹاف بک کرتے ہیں۔",
    },
    asProvider: {
      en: "Retired teachers & mentors post spoken English, Urdu, or academic tutoring.",
      ur: "ریٹائرڈ اساتذہ بچوں کی تعلیم کے لیے اپنی ٹیوشن سروس پوسٹ کرتے ہیں۔",
    },
    highlightBadge: { en: "100% Verified Users + Easy View", ur: "100% تصدیق شدہ صارفین + بڑا خط" },
  },
  {
    id: "ustads",
    emoji: "🔧",
    tint: "#dff8ee",
    accent: "#0b6b46",
    tabLabel: { en: "Skilled Ustads & Staff", ur: "ہنرمند استاد اور اسٹاف" },
    icon: Wrench,
    headline: {
      en: "Electricians, Baristas, Cashiers, Plumbers & Technicians — post your skill directly and get hired!",
      ur: "الیکٹریشن، بارسٹا، کیشیئر، پلمبر اور کاریگر — سیدھا اپنا ہنر پوسٹ کریں اور کام حاصل کریں!",
    },
    story: {
      en: "No middleman cuts and no complicated forms. Post your service in Urdu or English and let your verified badge and 5★ reviews bring steady bookings.",
      ur: "بغیر کسی ایجنٹ کمیشن کے اردو یا انگلش میں اپنی سروس پوسٹ کریں اور ریویوز سے مستقل کام پائیں۔",
    },
    asTaker: {
      en: "Hires freelance graphic designers for shop banners or tutors for family.",
      ur: "اپنی دکان کے ڈیزائن یا بچوں کے ٹیوٹر کے لیے ماہر تلاش کرتے ہیں۔",
    },
    asProvider: {
      en: "Directly posts electrical, plumbing, AC, barista, or cashier services.",
      ur: "بجلی، پلمبنگ، اے سی، بارسٹا یا کیشیئر کی سروس پوسٹ کر کے کماتے ہیں۔",
    },
    highlightBadge: { en: "Get Any Job · Zero Middleman", ur: "ہر قسم کا کام · بغیر کمیشن ایجنٹ" },
  },
  {
    id: "shops",
    emoji: "🏪",
    tint: "#ffede8",
    accent: "#b93815",
    tabLabel: { en: "Cafés, Stores & Founders", ur: "کیفے، اسٹورز اور کاروبار" },
    icon: Store,
    headline: {
      en: "Book a verified Barista, Cashier, or Electrician today — then hire Freelance Editing & Programming!",
      ur: "آج ہی تصدیق شدہ بارسٹا، کیشیئر یا الیکٹریشن بک کریں — اور ساتھ ہی فری لانس ایڈیٹر و پروگرامر!",
    },
    story: {
      en: "Run your physical store and grow your online brand from one verified marketplace: shift staff, repair pros, and digital freelancers side by side.",
      ur: "اپنے کیفے یا اسٹور کے اسٹاف اور مرمت سے لے کر ویب سائٹ اور ویڈیو ایڈیٹنگ تک — ہر خدمت ایک ہی جگہ۔",
    },
    asTaker: {
      en: "Hires verified baristas, POS cashiers, AC electricians, video editors & programmers.",
      ur: "تصدیق شدہ بارسٹا، کیشیئر، الیکٹریشن، ویڈیو ایڈیٹر اور پروگرامر بک کرتے ہیں۔",
    },
    asProvider: {
      en: "Local agencies & studios list their specialized repair or creative services.",
      ur: "اپنے کاروبار کی خصوصی خدمات بھی ڈائریکٹری میں شامل کر کے نئے گاہک پاتے ہیں۔",
    },
    highlightBadge: { en: "On-Site Staff + Freelance Pros", ur: "مقامی اسٹاف + فری لانس ماہرین" },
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
        en: "Search Any Job or Service",
        ur: "کوئی بھی جاب یا سروس تلاش کریں",
      },
      body: {
        en: "From Electrician, Barista & Cashier to Freelance Video Editing & Programming — everything is one search away.",
        ur: "الیکٹریشن، بارسٹا اور کیشیئر سے لے کر فری لانس ویڈیو ایڈیٹنگ اور پروگرامنگ تک سب تلاش کریں۔",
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
        en: "All users are verified. Pick the best selection based on real customer reviews and star ratings.",
        ur: "تمام صارفین تصدیق شدہ ہیں۔ اصلی گاہکوں کے ریویوز اور اسٹار ریٹنگ کی بنیاد پر بہترین چنیں۔",
      },
    },
    {
      icon: CheckCircle2,
      tint: "#dff8ee",
      color: "#0b6b46",
      num: "03",
      title: {
        en: "Tap Continue & Book",
        ur: "آگے بڑھیں اور بکنگ مکمل کریں",
      },
      body: {
        en: "Confirm your timing and payment method, chat directly, and stay protected with a 4-digit Safety PIN.",
        ur: "وقت اور ادائیگی کا طریقہ چنیں، براہِ راست چیٹ کریں اور حفاظتی پن سے محفوظ رہیں۔",
      },
    },
    {
      icon: PlusCircle,
      tint: "#ffede8",
      color: "#c2410c",
      num: "04",
      title: {
        en: "Get Any Job — Post Your Skill!",
        ur: "ہر قسم کی جاب پائیں — ہنر پوسٹ کریں!",
      },
      body: {
        en: "Switch to Provider Mode anytime, directly post what service you offer, and see it live in the directory.",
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
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-coral-soft px-3.5 py-1 text-xs font-extrabold text-coral">
              ✨ {t("Get Any Job · Get Any Service", "ہر قسم کی جاب · ہر قسم کی سروس")}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-3 py-1 text-xs font-extrabold text-emerald">
              <ShieldCheck className="size-3.5" />
              {t("100% Verified Users", "تمام صارفین تصدیق شدہ")}
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {t(
              "One verified platform for local services, café/store jobs & freelance talent",
              "مقامی خدمات، کیفے/اسٹور جابز اور فری لانس ماہرین کا واحد تصدیق شدہ پلیٹ فارم",
            )}
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <PopBox
                key={step.num}
                delay={idx * 0.06}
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
              </PopBox>
            );
          })}
        </div>

        {/* Built for Every Generation Showcase */}
        <div className="mt-16">
          <Reveal>
            <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {t(
                "Built for everyone — students, Gen-Z, elders, cafés, shops & skilled pros",
                "طلبہ، نوجوانوں، بزرگوں، کیفے، دکانداروں اور ہنرمندوں — سب کے لیے",
              )}
            </h3>
          </Reveal>

          <LayoutGroup id="persona-tabs">
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="tablist"
              aria-label={t("Who uses FlexiWork", "فلیکسی ورک کن کے لیے ہے")}
            >
              {personas.map((p, idx) => {
                const active = p.id === activeId;
                return (
                  <motion.button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    initial={reduce ? false : { opacity: 0, scale: 0.85, y: 14 }}
                    whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ...springPop, delay: idx * 0.04 }}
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
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduce ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={springPop}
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
                    {t("Search Verified Services", "تصدیق شدہ خدمات تلاش کریں")}
                  </MagneticButton>
                  <MagneticButton
                    href="/#marketplace"
                    variant="coral"
                    onClick={() => setRoleMode("provider")}
                  >
                    {t("Post Your Service / Get Job", "سروس لگائیں / جاب پائیں")}
                  </MagneticButton>
                </div>
              </div>

              <div className="grid gap-3.5 lg:col-span-5">
                <PopBox delay={0.04} className="rounded-2xl border border-[var(--line)] bg-[#fffdf9] p-4">
                  <span className="inline-block rounded-full bg-butter px-3 py-0.5 text-[11px] font-extrabold text-[#7c4200]">
                    🔍 {t("Get Any Service (Taker)", "کوئی بھی سروس لیں")}
                  </span>
                  <p className="mt-2 text-sm font-bold text-ink">
                    {pick(current.asTaker)}
                  </p>
                </PopBox>

                <PopBox delay={0.1} className="rounded-2xl border border-emerald/25 bg-emerald-soft/75 p-4">
                  <span className="inline-block rounded-full bg-emerald px-3 py-0.5 text-[11px] font-extrabold text-white">
                    ✨ {t("Get Any Job (Provider)", "کوئی بھی جاب / کام حاصل کریں")}
                  </span>
                  <p className="mt-2 text-sm font-bold text-ink">
                    {pick(current.asProvider)}
                  </p>
                </PopBox>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
