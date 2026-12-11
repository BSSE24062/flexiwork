"use client";

import {
  BriefcaseBusiness,
  Coffee,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const sliderHighlights = [
  {
    icon: ShieldCheck,
    pillBg: "#dff8ee",
    pillColor: "#0d7a53",
    en: "The platform to get any kind of job & get any service — 100% Verified Users",
    ur: "ہر قسم کی جاب اور ہر قسم کی سروس کا پلیٹ فارم — تمام صارفین 100% تصدیق شدہ ہیں",
  },
  {
    icon: Zap,
    pillBg: "#ffede8",
    pillColor: "#e04f2e",
    en: "Need an Electrician, Plumber, Cleaner, or AC Tech? Search & book in minutes",
    ur: "الیکٹریشن، پلمبر، صفائی یا اے سی کاریگر چاہیے؟ چند منٹ میں تلاش اور بک کریں",
  },
  {
    icon: Coffee,
    pillBg: "#f9e8dc",
    pillColor: "#7c3a16",
    en: "Baristas, Cashiers & Café/Store Jobs alongside home pros — all in one place",
    ur: "بارسٹا، کیشیئر اور کیفے/اسٹور جابز کے ساتھ گھریلو خدمات — سب ایک ہی جگہ",
  },
  {
    icon: Sparkles,
    pillBg: "#efeafe",
    pillColor: "#5b21b6",
    en: "Freelance Services too — Video Editing, Programming, Graphic Design & Tutoring",
    ur: "فری لانس خدمات بھی — ویڈیو ایڈیٹنگ، پروگرامنگ، گرافک ڈیزائن اور ٹیوشن",
  },
  {
    icon: Star,
    pillBg: "#fff3c4",
    pillColor: "#b45309",
    en: "Find the best selection by real ★ reviews & ratings, then tap Continue!",
    ur: "اصلی ریویوز اور ★ ریٹنگز کی بنیاد پر بہترین انتخاب کریں اور آگے بڑھیں!",
  },
  {
    icon: BriefcaseBusiness,
    pillBg: "#effbd0",
    pillColor: "#2d5a18",
    en: "Want any kind of job? Post the service you offer & start earning right away",
    ur: "کوئی بھی جاب یا کام چاہتے ہیں؟ اپنی سروس پوسٹ کریں اور فوراً کمانا شروع کریں",
  },
  {
    icon: HeartHandshake,
    pillBg: "#e3f2ff",
    pillColor: "#1d4ed8",
    en: "Made for Everyone — Students, Gen-Z, Seniors & Skilled Pros · English + اردو",
    ur: "طلبہ، نوجوانوں، بزرگوں اور ہنرمندوں سب کے لیے آسان · انگلش + اردو",
  },
];

export function LiveTicker() {
  const { lang, pick, t } = useI18n();

  return (
    <div
      dir="ltr"
      className="overflow-hidden border-b border-[var(--line)] bg-gradient-to-r from-[#fff6ec] via-[#f4fbe1] to-[#edf6ff] py-2.5"
      aria-label={t("Why everyone loves FlexiWork", "فلیکسی ورک کی خصوصیات")}
    >
      <div className="animate-marquee flex items-center gap-4 px-2">
        {[...sliderHighlights, ...sliderHighlights].map((item, idx) => {
          const Icon = item.icon;
          return (
            <span
              key={idx}
              dir={lang === "ur" ? "rtl" : "ltr"}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-white/95 px-3.5 py-1 text-xs font-bold text-ink shadow-2xs"
            >
              <span
                className="grid size-5 place-items-center rounded-full"
                style={{ backgroundColor: item.pillBg, color: item.pillColor }}
              >
                <Icon className="size-3" />
              </span>
              <span>{pick(item)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
